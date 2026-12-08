import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  Check,
  Clock,
  Loader2,
  Mail,
  MessageCircle,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { trpc } from "@/lib/trpc";
import { segments, site, whatsappLink } from "@/data/site";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

const formSchema = z.object({
  name: z.string().trim().min(2, "Informe seu nome."),
  email: z.email("Informe um e-mail válido."),
  phone: z.string().trim().min(8, "Informe um WhatsApp com DDD."),
  segment: z.string().trim().min(1, "Selecione o segmento do seu negócio."),
  message: z.string().trim().max(2000, "Mensagem muito longa.").optional(),
  website: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const inputClass =
  "w-full rounded-lg border border-ink/15 bg-white px-4 py-3 text-[14.5px] text-ink placeholder:text-ink/35 transition-colors focus:border-ink focus:outline-none focus:ring-2 focus:ring-acid/50";

function formatPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10)
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function Contact() {
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      segment: "",
      message: "",
      website: "",
    },
  });

  const createLead = trpc.leads.create.useMutation({
    onSuccess: () => {
      setSent(true);
      reset();
    },
  });

  const onSubmit = handleSubmit(async values => {
    try {
      await createLead.mutateAsync({
        name: values.name,
        email: values.email,
        phone: values.phone,
        segment: values.segment,
        message: values.message ?? "",
        website: values.website ?? "",
      });
    } catch {
      // O erro já aparece abaixo do botão a partir de createLead.error.
    }
  });

  const phoneField = register("phone");

  return (
    <section
      id="contato"
      className="relative overflow-hidden bg-ink py-20 text-paper lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-50" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-[24rem] w-[24rem] rounded-full bg-acid/10 blur-[130px]" />

      <div className="container relative">
        <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <Reveal>
              <SectionLabel index="06" tone="dark">
                Vamos conversar
              </SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="display-tight mt-6 text-[2.1rem] leading-[1.06] sm:text-[2.7rem]">
                Me mostra a conta. Eu te mostro onde o dinheiro está vazando.
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed text-paper/65">
                Preencha os dados abaixo e eu volto com as primeiras hipóteses
                do que dá para melhorar nas suas campanhas. Sem compromisso e
                sem discurso pronto.
              </p>
            </Reveal>

            <Reveal delay={200}>
              <ul className="mt-9 space-y-4 text-[14px] text-paper/70">
                <li className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-paper/15">
                    <Clock className="h-4 w-4 text-acid" />
                  </span>
                  {site.responseTime}
                </li>
                {whatsappLink ? (
                  <li>
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 transition-colors hover:text-paper"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-paper/15">
                        <MessageCircle className="h-4 w-4 text-acid" />
                      </span>
                      WhatsApp direto comigo
                    </a>
                  </li>
                ) : null}
                {site.email ? (
                  <li>
                    <a
                      href={`mailto:${site.email}`}
                      className="flex items-center gap-3 transition-colors hover:text-paper"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-paper/15">
                        <Mail className="h-4 w-4 text-acid" />
                      </span>
                      {site.email}
                    </a>
                  </li>
                ) : null}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={120}>
            <div className="rounded-2xl border border-paper/10 bg-paper p-6 text-ink shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)] sm:p-8">
              {sent ? (
                <div className="flex min-h-[26rem] flex-col items-center justify-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-acid">
                    <Check className="h-7 w-7 text-ink" strokeWidth={3} />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight">
                    Recebi sua mensagem.
                  </h3>
                  <p className="mt-3 max-w-sm text-[14.5px] leading-relaxed text-ink/65">
                    Vou analisar o seu cenário e responder em até 1 dia útil. Se
                    preferir adiantar, me chama no WhatsApp.
                  </p>
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    {whatsappLink ? (
                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper"
                      >
                        Falar no WhatsApp
                        <ArrowRight className="h-4 w-4" />
                      </a>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => setSent(false)}
                      className="inline-flex items-center justify-center rounded-full border border-ink/15 px-6 py-3 text-sm font-medium text-ink/70 transition-colors hover:border-ink/35 hover:text-ink"
                    >
                      Enviar outra mensagem
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate>
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-display text-lg font-semibold tracking-tight">
                      Diagnóstico gratuito
                    </h3>
                    <span className="label-mono text-[9px] text-ash">
                      2 min
                    </span>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="name"
                        className="label-mono text-[9.5px] text-ash"
                      >
                        Nome
                      </label>
                      <input
                        id="name"
                        autoComplete="name"
                        placeholder="Seu nome"
                        className={`mt-2 ${inputClass}`}
                        {...register("name")}
                      />
                      {errors.name ? (
                        <p className="mt-1.5 text-[12px] text-destructive">
                          {errors.name.message}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="label-mono text-[9.5px] text-ash"
                      >
                        E-mail
                      </label>
                      <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        placeholder="voce@empresa.com"
                        className={`mt-2 ${inputClass}`}
                        {...register("email")}
                      />
                      {errors.email ? (
                        <p className="mt-1.5 text-[12px] text-destructive">
                          {errors.email.message}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="label-mono text-[9.5px] text-ash"
                      >
                        WhatsApp
                      </label>
                      <input
                        id="phone"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="(00) 00000-0000"
                        className={`mt-2 ${inputClass}`}
                        {...phoneField}
                        onChange={event => {
                          const masked = formatPhone(event.target.value);
                          setValue("phone", masked, { shouldValidate: false });
                        }}
                      />
                      {errors.phone ? (
                        <p className="mt-1.5 text-[12px] text-destructive">
                          {errors.phone.message}
                        </p>
                      ) : null}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="segment"
                        className="label-mono text-[9.5px] text-ash"
                      >
                        Segmento do negócio
                      </label>
                      <select
                        id="segment"
                        className={`mt-2 ${inputClass} appearance-none bg-[length:14px] bg-[right_1rem_center] bg-no-repeat`}
                        style={{
                          backgroundImage:
                            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%236f6d63' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E\")",
                        }}
                        {...register("segment")}
                      >
                        <option value="">Selecione…</option>
                        {segments.map(segment => (
                          <option key={segment} value={segment}>
                            {segment}
                          </option>
                        ))}
                        <option value="Outro">Outro</option>
                      </select>
                      {errors.segment ? (
                        <p className="mt-1.5 text-[12px] text-destructive">
                          {errors.segment.message}
                        </p>
                      ) : null}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="message"
                        className="label-mono text-[9.5px] text-ash"
                      >
                        O que você precisa? (opcional)
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        placeholder="Ex.: tenho uma clínica e quero mais agendamentos pelo Instagram."
                        className={`mt-2 resize-none ${inputClass}`}
                        {...register("message")}
                      />
                      {errors.message ? (
                        <p className="mt-1.5 text-[12px] text-destructive">
                          {errors.message.message}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  {/* Honeypot anti-spam: escondido de pessoas, visível para bots */}
                  <div
                    className="absolute h-0 w-0 overflow-hidden"
                    aria-hidden="true"
                  >
                    <label htmlFor="website">Não preencha</label>
                    <input
                      id="website"
                      tabIndex={-1}
                      autoComplete="off"
                      {...register("website")}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting || createLead.isPending}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-sm font-semibold text-paper transition-all hover:bg-ink-soft disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {createLead.isPending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Enviando…
                      </>
                    ) : (
                      <>
                        Quero o diagnóstico
                        <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  {createLead.error ? (
                    <p className="mt-3 text-center text-[12.5px] text-destructive">
                      {createLead.error.data?.code === "TOO_MANY_REQUESTS"
                        ? createLead.error.message
                        : "Não foi possível enviar agora. Tente novamente em instantes ou fale comigo pelo WhatsApp."}
                    </p>
                  ) : null}

                  <p className="mt-4 text-center text-[11.5px] leading-relaxed text-ink/45">
                    Seus dados são usados apenas para responder este contato.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
