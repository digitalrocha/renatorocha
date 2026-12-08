import { and, count, desc, eq, sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import { InsertLead, InsertUser, Lead, leads, users } from "../drizzle/schema";
import { ENV } from "./_core/env";

// The managed database closes a connection after about 340 seconds without
// traffic, and TCP keep-alive does not prevent it. Keep this pool when changing
// the file: it closes idle connections first, so a request after a quiet period
// does not pick up a connection the server already dropped.
const IDLE_TIMEOUT_MS = 240_000;
const CONNECTION_LOST_CODES = new Set([
  "PROTOCOL_CONNECTION_LOST",
  "ECONNRESET",
  "EPIPE",
]);

function isConnectionLost(error: unknown): boolean {
  const code = (error as { code?: unknown } | null)?.code;
  return typeof code === "string" && CONNECTION_LOST_CODES.has(code);
}

function isReadStatement(query: unknown): boolean {
  const sql =
    typeof query === "string"
      ? query
      : (query as { sql?: unknown } | null)?.sql;
  return typeof sql === "string" && /^\s*(select|show)\b/i.test(sql);
}

function createDb(uri: string) {
  const pool = mysql.createPool({
    uri,
    connectionLimit: 10,
    // mysql2 closes idle connections only when maxIdle is below connectionLimit.
    maxIdle: 5,
    idleTimeout: IDLE_TIMEOUT_MS,
  });

  // Retry a read once on another connection when its connection was lost.
  // Writes are not retried: a lost connection cannot tell whether they applied.
  for (const method of ["query", "execute"] as const) {
    const run = pool[method].bind(pool) as (
      ...args: unknown[]
    ) => Promise<unknown>;
    const runWithRetry = async (...args: unknown[]) => {
      try {
        return await run(...args);
      } catch (error) {
        if (!isReadStatement(args[0]) || !isConnectionLost(error)) throw error;
        return run(...args);
      }
    };
    Object.assign(pool, { [method]: runWithRetry });
  }

  return drizzle(pool);
}

let _db: ReturnType<typeof createDb> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = createDb(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    throw new Error("Database is not available");
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = "admin";
      updateSet.role = "admin";
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db
    .select()
    .from(users)
    .where(eq(users.openId, openId))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function getUserById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

/* -------------------------------------------------------------------------- */
/*                                   Leads                                    */
/* -------------------------------------------------------------------------- */

export async function createLead(lead: InsertLead): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  await db.insert(leads).values(lead);
}

/** Quantidade de envios do mesmo IP na última hora (proteção simples anti-spam). */
export async function countRecentLeadsByPhone(phone: string): Promise<number> {
  const db = await getDb();
  if (!db) return 0;
  const rows = await db
    .select({ total: count() })
    .from(leads)
    .where(
      and(
        eq(leads.phone, phone),
        sql`${leads.createdAt} > (NOW() - INTERVAL 1 HOUR)`
      )
    );
  return Number(rows[0]?.total ?? 0);
}

export async function listLeads(
  options: {
    search?: string;
    status?: Lead["status"];
    limit?: number;
  } = {}
): Promise<Lead[]> {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");

  const filters = [];
  if (options.search) {
    const term = `%${options.search.trim()}%`;
    filters.push(
      sql`(${leads.name} LIKE ${term} OR ${leads.email} LIKE ${term} OR ${leads.phone} LIKE ${term} OR ${leads.segment} LIKE ${term})`
    );
  }
  if (options.status) {
    filters.push(eq(leads.status, options.status));
  }

  return db
    .select()
    .from(leads)
    .where(filters.length ? and(...filters) : undefined)
    .orderBy(desc(leads.createdAt))
    .limit(options.limit ?? 200);
}

export async function leadStats(): Promise<{
  total: number;
  novos: number;
  ultimos7Dias: number;
}> {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");

  const [totals] = await db
    .select({
      total: count(),
      novos: sql<number>`SUM(CASE WHEN ${leads.status} = 'novo' THEN 1 ELSE 0 END)`,
      ultimos7Dias: sql<number>`SUM(CASE WHEN ${leads.createdAt} > (NOW() - INTERVAL 7 DAY) THEN 1 ELSE 0 END)`,
    })
    .from(leads);

  return {
    total: Number(totals?.total ?? 0),
    novos: Number(totals?.novos ?? 0),
    ultimos7Dias: Number(totals?.ultimos7Dias ?? 0),
  };
}

export async function setLeadStatus(
  id: number,
  status: Lead["status"]
): Promise<void> {
  const db = await getDb();
  if (!db) throw new Error("Database is not available");
  await db.update(leads).set({ status }).where(eq(leads.id, id));
}

/**
 * Bootstrap do painel: se ainda não existe nenhum administrador, o primeiro
 * usuário autenticado assume esse papel. Depois disso, novos logins continuam
 * como visitantes comuns.
 */
export async function claimAdminIfNone(userId: number): Promise<void> {
  const db = await getDb();
  if (!db) return;
  const admins = await db
    .select({ total: count() })
    .from(users)
    .where(eq(users.role, "admin"));
  if (Number(admins[0]?.total ?? 0) > 0) return;
  await db.update(users).set({ role: "admin" }).where(eq(users.id, userId));
}
