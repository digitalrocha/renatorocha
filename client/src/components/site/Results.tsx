import { Check } from "lucide-react";
import { differentials, segments, stats } from "@/data/site";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

export function Results() {
  return (
    <section
      id="resultados"
      className="relative overflow-hidden bg-ink py-20 text-paper lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 dot-grid opacity-50" />
      <div className="pointer-events-none absolute -right-24 top-1/4 h-[26rem] w-[26rem] rounded-full bg-acid/10 blur-[140px]" />

      <div className="container relative">
        <div className="max-w-2xl">
          <Reveal>
            <SectionLabel index="03" tone="dark">
              Resultados e diferenciais
            </SectionLabel>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="display-tight mt-6 text-[2.1rem] leading-[1.06] sm:text-[2.8rem]">
              Prova antes de promessa.
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 text-[15px] leading-relaxed text-paper/65">
              Não vendo número mágico. O que apresento é experiência acumulada
              em contas de segmentos diferentes e um jeito de trabalhar que dá
              para acompanhar de perto.
            </p>
          </Reveal>
        </div>

        {/* Indicadores */}
        <Reveal delay={120}>
          <dl className="mt-14 grid grid-cols-2 gap-y-10 border-y border-paper/10 py-10 lg:grid-cols-4 lg:gap-y-0">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={
                  index === 0
                    ? "lg:pr-8"
                    : index === stats.length - 1
                      ? "lg:border-l lg:border-paper/10 lg:pl-8"
                      : "lg:border-l lg:border-paper/10 lg:pl-8"
                }
              >
                <dd className="font-display text-[2.4rem] font-semibold leading-none tracking-tight text-acid sm:text-[2.9rem]">
                  {stat.value}
                </dd>
                <dt className="mt-3 font-display text-sm font-semibold text-paper">
                  {stat.label}
                </dt>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-paper/50">
                  {stat.detail}
                </p>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Segmentos */}
        <Reveal delay={80}>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <span className="label-mono shrink-0 text-[10px] text-paper/45">
              Segmentos atendidos
            </span>
            <div className="flex flex-wrap gap-2">
              {segments.map(segment => (
                <span
                  key={segment}
                  className="rounded-full border border-paper/15 px-3.5 py-1.5 text-[12px] text-paper/75 transition-colors hover:border-acid/60 hover:text-paper"
                >
                  {segment}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Diferenciais */}
        <div className="mt-16 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {differentials.map((item, index) => (
            <Reveal key={item.title} delay={index * 60}>
              <div className="flex gap-4">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-acid text-ink">
                  <Check className="h-4 w-4" strokeWidth={3} />
                </div>
                <div>
                  <h3 className="font-display text-[15.5px] font-semibold text-paper">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-paper/60">
                    {item.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
