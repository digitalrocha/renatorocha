import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Clock,
  MapPin,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { site, whatsappLink } from "@/data/site";
import { Reveal } from "./Reveal";

const heroImage =
  "/manus-storage/public/async-images/2jtwryn3BxT0LBYipvmwX6/image-1.webp";

const metrics = [
  { label: "Custo por lead", hint: "em queda", up: false },
  { label: "Taxa de conversão", hint: "em alta", up: true },
  { label: "Retorno sobre o anúncio", hint: "em alta", up: true },
];

const bars = [34, 46, 40, 55, 52, 66, 74, 88, 96];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ink text-paper">
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-70" />
      <div className="pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full bg-acid/10 blur-[130px]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

      <div className="container relative pt-32 pb-16 lg:pt-40 lg:pb-24">
        <div className="grid items-end gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
          {/* Texto */}
          <div>
            <Reveal>
              <div className="inline-flex items-center gap-2.5 rounded-full border border-paper/15 bg-paper/[0.04] px-3.5 py-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-acid opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-acid" />
                </span>
                <span className="label-mono text-[10px] text-paper/70">
                  Aberto a novos projetos
                </span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="display-tight mt-7 text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[4.35rem]">
                Transformamos cliques em{" "}
                <span className="relative whitespace-nowrap">
                  <span className="relative z-10">clientes reais</span>
                  <span className="absolute inset-x-0 bottom-1.5 z-0 h-[0.32em] bg-acid/85" />
                </span>
                .<br className="hidden sm:block" />
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-7 max-w-xl text-[1.05rem] leading-relaxed text-paper/70">
                A {site.brand} cria e gerencia campanhas no Google Ads e Meta
                Ads focadas em gerar leads qualificados, reduzir seu custo por
                cliente e aumentar suas vendas com previsibilidade.
              </p>
            </Reveal>

            <Reveal delay={240}>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href={whatsappLink || "#contato"}
                  target={whatsappLink ? "_blank" : undefined}
                  rel={whatsappLink ? "noreferrer" : undefined}
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-acid px-7 py-4 text-sm font-semibold text-ink transition-all duration-200 hover:bg-acid/90 hover:shadow-[0_0_0_6px_rgba(199,240,74,0.12)]"
                >
                  Falar com especialista no WhatsApp
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
                <a
                  href={whatsappLink || "#servicos"}
                  target={whatsappLink ? "_blank" : undefined}
                  rel={whatsappLink ? "noreferrer" : undefined}
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-paper/20 px-7 py-4 text-sm font-medium text-paper transition-colors hover:border-paper/40 hover:bg-paper/[0.04]"
                >
                  {whatsappLink ? "Quero um diagnóstico" : "Ver o que eu faço"}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-[13px] text-paper/60">
                <li className="flex items-center gap-2">
                  <BadgeCheck className="h-4 w-4 text-acid" />
                  Top 10 na Workana
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-acid" />
                  +5 anos de experiência
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-acid" />
                  Atendimento remoto no Brasil
                </li>
              </ul>
            </Reveal>
          </div>

          {/* Painel visual */}
          <Reveal delay={200} className="relative">
            <div className="relative overflow-hidden rounded-[1.4rem] border border-paper/10">
              <img
                src={heroImage}
                alt="Composição abstrata com barras luminosas em verde sobre fundo escuro"
                className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]"
                loading="eager"
                width={800}
                height={1000}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
              <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-paper/15 bg-ink/60 px-3 py-1.5 backdrop-blur">
                <span className="h-1.5 w-1.5 rounded-full bg-acid" />
                <span className="label-mono text-[9px] text-paper/75">
                  Acompanhamento semanal
                </span>
              </div>
            </div>

            <div className="relative -mt-20 ml-4 w-[calc(100%-2rem)] rounded-2xl border border-paper/12 bg-ink-soft/95 p-5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur sm:ml-6 sm:w-[calc(100%-3rem)] sm:p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="label-mono text-[9px] text-paper/45">
                    Painel da conta
                  </p>
                  <p className="mt-1 font-display text-base font-semibold text-paper">
                    Indicadores que eu olho toda semana
                  </p>
                </div>
                <div className="flex h-12 items-end gap-[3px]">
                  {bars.map((height, index) => (
                    <span
                      key={index}
                      className={
                        index > bars.length - 4
                          ? "w-[5px] rounded-sm bg-acid"
                          : "w-[5px] rounded-sm bg-paper/20"
                      }
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-5 space-y-2.5">
                {metrics.map(metric => (
                  <div
                    key={metric.label}
                    className="flex items-center justify-between rounded-lg border border-paper/8 bg-paper/[0.03] px-3 py-2.5"
                  >
                    <span className="text-[13px] text-paper/75">
                      {metric.label}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-acid/15 px-2 py-1 text-[11px] font-medium text-acid">
                      {metric.up ? (
                        <TrendingUp className="h-3.5 w-3.5" />
                      ) : (
                        <TrendingDown className="h-3.5 w-3.5" />
                      )}
                      {metric.hint}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-4 flex items-start gap-1.5 text-[10.5px] leading-relaxed text-paper/35">
                <ArrowDownRight className="mt-0.5 h-3 w-3 shrink-0" />
                Direção que eu busco em cada conta. Os números variam conforme
                segmento, oferta e verba.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
