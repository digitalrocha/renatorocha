import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ChevronDown,
  Loader2,
  LogOut,
  Mail,
  MessageCircle,
  Search,
  ShieldAlert,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/_core/hooks/useAuth";
import { startLogin } from "@/const";
import { trpc } from "@/lib/trpc";
import { LogoMark } from "@/components/site/Logo";
import { cn } from "@/lib/utils";

const statusOptions = [
  {
    value: "novo",
    label: "Novo",
    className: "bg-acid/25 text-ink border-acid",
  },
  {
    value: "contatado",
    label: "Contatado",
    className: "bg-ink/5 text-ink border-ink/20",
  },
  {
    value: "qualificado",
    label: "Qualificado",
    className: "bg-emerald-100 text-emerald-900 border-emerald-300",
  },
  {
    value: "perdido",
    label: "Perdido",
    className: "bg-rose-50 text-rose-800 border-rose-200",
  },
] as const;

type LeadStatus = (typeof statusOptions)[number]["value"];

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

function statusStyle(status: LeadStatus) {
  return statusOptions.find(option => option.value === status)?.className ?? "";
}

export default function Admin() {
  const { user, loading, logout } = useAuth();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<LeadStatus | "todos">(
    "todos"
  );
  const [expanded, setExpanded] = useState<number | null>(null);

  const isAdmin = user?.role === "admin";

  const utils = trpc.useUtils();
  const listQuery = trpc.leads.list.useQuery(
    {
      search: search.trim() ? search.trim() : undefined,
      status: statusFilter === "todos" ? undefined : statusFilter,
    },
    { enabled: isAdmin, refetchOnWindowFocus: false }
  );
  const statsQuery = trpc.leads.stats.useQuery(undefined, {
    enabled: isAdmin,
    refetchOnWindowFocus: false,
  });

  const setStatus = trpc.leads.setStatus.useMutation({
    onSuccess: () => {
      toast.success("Status atualizado.");
      utils.leads.list.invalidate();
      utils.leads.stats.invalidate();
    },
    onError: error =>
      toast.error(error.message || "Não foi possível atualizar."),
  });

  const stats = useMemo(
    () => [
      { label: "Total de leads", value: statsQuery.data?.total ?? 0 },
      { label: "Aguardando contato", value: statsQuery.data?.novos ?? 0 },
      { label: "Últimos 7 dias", value: statsQuery.data?.ultimos7Dias ?? 0 },
    ],
    [statsQuery.data]
  );

  return (
    <div className="min-h-screen bg-paper">
      <header className="border-b border-ink/10 bg-paper/90 backdrop-blur">
        <div className="container flex h-[72px] items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <LogoMark className="h-9 w-9" />
            <div className="leading-tight">
              <p className="font-display text-[15px] font-semibold text-ink">
                Painel de leads
              </p>
              <p className="label-mono text-[9px] text-ash">Renato Rocha</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-[13px] font-medium text-ink/70 transition-colors hover:border-ink/35 hover:text-ink"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Ver site
            </a>
            {user ? (
              <button
                type="button"
                onClick={() => logout()}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-[13px] font-medium text-paper transition-colors hover:bg-ink-soft"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sair
              </button>
            ) : null}
          </div>
        </div>
      </header>

      <main className="container py-10">
        {loading ? (
          <div className="flex min-h-[50vh] items-center justify-center text-ink/50">
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Verificando acesso…
          </div>
        ) : !user ? (
          <div className="mx-auto max-w-md rounded-2xl border border-ink/10 bg-card p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-ink text-acid">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <h1 className="mt-5 font-display text-xl font-semibold text-ink">
              Área restrita
            </h1>
            <p className="mt-3 text-[14px] leading-relaxed text-ink/60">
              Entre com sua conta Manus para acessar os leads recebidos pelo
              site.
            </p>
            <button
              type="button"
              onClick={() => startLogin()}
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-ink-soft"
            >
              Entrar com Manus
            </button>
          </div>
        ) : !isAdmin ? (
          <div className="mx-auto max-w-md rounded-2xl border border-ink/10 bg-card p-8 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-ink/5 text-ink/60">
              <Users className="h-5 w-5" />
            </div>
            <h1 className="mt-5 font-display text-xl font-semibold text-ink">
              Sua conta não tem acesso
            </h1>
            <p className="mt-3 text-[14px] leading-relaxed text-ink/60">
              Você entrou como{" "}
              <strong>{user.name || user.email || "visitante"}</strong>, mas
              apenas o administrador do site pode ver os leads.
            </p>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="display-tight text-3xl text-ink">
                  Leads recebidos
                </h1>
                <p className="mt-2 text-[14px] text-ink/55">
                  Contatos enviados pelo formulário do site. Atualize o status
                  conforme avança no atendimento.
                </p>
              </div>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              {stats.map(stat => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-ink/10 bg-card p-5"
                >
                  <p className="label-mono text-[9px] text-ash">{stat.label}</p>
                  <p className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
                    {statsQuery.isLoading ? "—" : stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full sm:max-w-xs">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/35" />
                <input
                  value={search}
                  onChange={event => setSearch(event.target.value)}
                  placeholder="Buscar por nome, e-mail, telefone…"
                  className="w-full rounded-full border border-ink/15 bg-card py-2.5 pl-10 pr-4 text-[13.5px] text-ink placeholder:text-ink/35 focus:border-ink focus:outline-none focus:ring-2 focus:ring-acid/40"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {(
                  [
                    "todos",
                    ...statusOptions.map(option => option.value),
                  ] as const
                ).map(value => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setStatusFilter(value)}
                    className={cn(
                      "rounded-full border px-3.5 py-1.5 text-[12px] font-medium capitalize transition-colors",
                      statusFilter === value
                        ? "border-ink bg-ink text-paper"
                        : "border-ink/15 bg-transparent text-ink/60 hover:border-ink/30 hover:text-ink"
                    )}
                  >
                    {value === "todos"
                      ? "Todos"
                      : statusOptions.find(option => option.value === value)
                          ?.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-ink/10 bg-card">
              {listQuery.isLoading ? (
                <div className="flex items-center justify-center py-20 text-ink/50">
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Carregando leads…
                </div>
              ) : listQuery.isError ? (
                <div className="py-16 text-center text-[14px] text-destructive">
                  Não foi possível carregar os leads. Tente recarregar a página.
                </div>
              ) : listQuery.data && listQuery.data.length > 0 ? (
                <ul className="divide-y divide-ink/10">
                  {listQuery.data.map(lead => {
                    const isOpen = expanded === lead.id;
                    const digits = lead.phone.replace(/\D/g, "");

                    return (
                      <li key={lead.id}>
                        <button
                          type="button"
                          onClick={() => setExpanded(isOpen ? null : lead.id)}
                          className="flex w-full flex-col gap-3 px-5 py-4 text-left transition-colors hover:bg-paper-dim/50 sm:flex-row sm:items-center sm:gap-4"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-2">
                              <p className="truncate font-display text-[14.5px] font-semibold text-ink">
                                {lead.name}
                              </p>
                              <span
                                className={cn(
                                  "shrink-0 rounded-full border px-2 py-0.5 text-[10.5px] font-medium capitalize",
                                  statusStyle(lead.status)
                                )}
                              >
                                {lead.status}
                              </span>
                            </div>
                            <p className="mt-0.5 truncate text-[12.5px] text-ink/55">
                              {lead.email} · {lead.phone}
                            </p>
                          </div>

                          <div className="flex items-center gap-4 sm:w-[16rem] sm:justify-between">
                            <div>
                              <p className="label-mono text-[8.5px] text-ink/35">
                                Segmento
                              </p>
                              <p className="text-[12.5px] text-ink/70">
                                {lead.segment}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="label-mono text-[8.5px] text-ink/35">
                                Recebido
                              </p>
                              <p className="text-[12px] text-ink/60">
                                {dateFormatter.format(new Date(lead.createdAt))}
                              </p>
                            </div>
                          </div>

                          <ChevronDown
                            className={cn(
                              "h-4 w-4 shrink-0 text-ink/35 transition-transform",
                              isOpen && "rotate-180"
                            )}
                          />
                        </button>

                        {isOpen ? (
                          <div className="border-t border-ink/10 bg-paper-dim/40 px-5 py-5">
                            <div className="grid gap-5 sm:grid-cols-[1.4fr_1fr]">
                              <div>
                                <p className="label-mono text-[9px] text-ash">
                                  Mensagem
                                </p>
                                <p className="mt-2 whitespace-pre-line text-[13.5px] leading-relaxed text-ink/75">
                                  {lead.message ||
                                    "O lead não deixou mensagem."}
                                </p>
                              </div>

                              <div className="space-y-3">
                                <div>
                                  <p className="label-mono text-[9px] text-ash">
                                    Status
                                  </p>
                                  <select
                                    value={lead.status}
                                    onChange={event =>
                                      setStatus.mutate({
                                        id: lead.id,
                                        status: event.target
                                          .value as LeadStatus,
                                      })
                                    }
                                    className="mt-1.5 w-full rounded-lg border border-ink/15 bg-card px-3 py-2 text-[13px] text-ink focus:border-ink focus:outline-none"
                                  >
                                    {statusOptions.map(option => (
                                      <option
                                        key={option.value}
                                        value={option.value}
                                      >
                                        {option.label}
                                      </option>
                                    ))}
                                  </select>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                  <a
                                    href={`https://wa.me/55${digits.replace(/^55/, "")}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-[12.5px] font-medium text-paper transition-colors hover:bg-ink-soft"
                                  >
                                    <MessageCircle className="h-3.5 w-3.5" />
                                    WhatsApp
                                  </a>
                                  <a
                                    href={`mailto:${lead.email}`}
                                    className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-[12.5px] font-medium text-ink/70 transition-colors hover:border-ink/35 hover:text-ink"
                                  >
                                    <Mail className="h-3.5 w-3.5" />
                                    E-mail
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="py-20 text-center">
                  <p className="font-display text-lg font-medium text-ink">
                    Nenhum lead por aqui.
                  </p>
                  <p className="mt-2 text-[13.5px] text-ink/55">
                    Quando alguém preencher o formulário do site, o contato
                    aparece nesta lista.
                  </p>
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
