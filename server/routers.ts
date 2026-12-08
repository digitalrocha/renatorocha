import { COOKIE_NAME } from "@shared/const";
import { TRPCError } from "@trpc/server";
import { z } from "zod";
import * as db from "./db";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { adminProcedure, publicProcedure, router } from "./_core/trpc";

/**
 * Limite simples em memória: no máximo 5 envios por IP a cada 10 minutos.
 * Suficiente para um formulário de contato público de baixo volume.
 */
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const recentSubmissions = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const timestamps = (recentSubmissions.get(key) ?? []).filter(
    t => now - t < RATE_WINDOW_MS
  );
  timestamps.push(now);
  recentSubmissions.set(key, timestamps);

  // limpeza ocasional para não crescer sem limite
  if (recentSubmissions.size > 500) {
    for (const [ip, list] of recentSubmissions) {
      if (list.every(t => now - t > RATE_WINDOW_MS))
        recentSubmissions.delete(ip);
    }
  }

  return timestamps.length > RATE_MAX;
}

function clientIp(req: {
  headers: Record<string, unknown>;
  ip?: string;
}): string {
  const forwarded = req.headers["x-forwarded-for"];
  const first = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  if (typeof first === "string" && first.length > 0) {
    return first.split(",")[0]!.trim();
  }
  return req.ip ?? "unknown";
}

const leadInput = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Informe seu nome.")
    .max(120, "Nome muito longo."),
  email: z.email("Informe um e-mail válido.").max(320),
  phone: z
    .string()
    .trim()
    .min(8, "Informe um WhatsApp válido com DDD.")
    .max(40, "Telefone muito longo."),
  segment: z
    .string()
    .trim()
    .min(2, "Conte qual é o segmento do seu negócio.")
    .max(80, "Segmento muito longo."),
  message: z.string().trim().max(2000, "Mensagem muito longa.").optional(),
  /** Honeypot: bots preenchem, humanos não veem. */
  website: z.string().max(0).optional(),
});

export const appRouter = router({
  // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(async ({ ctx }) => {
      if (!ctx.user) return null;
      if (ctx.user.role === "admin") return ctx.user;

      // Primeiro acesso: se ainda não há administrador, este usuário assume o painel.
      await db.claimAdminIfNone(ctx.user.id);
      const fresh = await db.getUserById(ctx.user.id);
      return fresh ?? ctx.user;
    }),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),

  leads: router({
    create: publicProcedure
      .input(leadInput)
      .mutation(async ({ ctx, input }) => {
        if (input.website) {
          // Bot detectado: responde como sucesso sem gravar nada.
          return { success: true } as const;
        }

        if (isRateLimited(clientIp(ctx.req))) {
          throw new TRPCError({
            code: "TOO_MANY_REQUESTS",
            message:
              "Muitas tentativas em pouco tempo. Tente novamente em alguns minutos.",
          });
        }

        const recent = await db.countRecentLeadsByPhone(input.phone);
        if (recent >= 3) {
          throw new TRPCError({
            code: "TOO_MANY_REQUESTS",
            message:
              "Já recebi sua mensagem. Vou responder em breve pelo WhatsApp.",
          });
        }

        await db.createLead({
          name: input.name,
          email: input.email.toLowerCase(),
          phone: input.phone,
          segment: input.segment,
          message: input.message?.length ? input.message : null,
          source: "site",
        });

        return { success: true } as const;
      }),

    list: adminProcedure
      .input(
        z
          .object({
            search: z.string().trim().max(120).optional(),
            status: z
              .enum(["novo", "contatado", "qualificado", "perdido"])
              .optional(),
          })
          .optional()
      )
      .query(({ input }) => db.listLeads(input ?? {})),

    stats: adminProcedure.query(() => db.leadStats()),

    setStatus: adminProcedure
      .input(
        z.object({
          id: z.number().int().positive(),
          status: z.enum(["novo", "contatado", "qualificado", "perdido"]),
        })
      )
      .mutation(async ({ input }) => {
        await db.setLeadStatus(input.id, input.status);
        return { success: true } as const;
      }),
  }),
});

export type AppRouter = typeof appRouter;
