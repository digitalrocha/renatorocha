import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { cases } from "@/data/site";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

export function Cases() {
  return (
    <section id="projetos" className="bg-paper-dim py-20 lg:py-28">
      <div className="container">
        <div className="max-w-2xl">
          <Reveal>
            <SectionLabel index="04">Projetos e cases</SectionLabel>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="display-tight mt-6 text-[2.1rem] leading-[1.06] text-ink sm:text-[2.8rem]">
              Estratégia aplicada em diferentes segmentos.
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 text-[15px] leading-relaxed text-ink/65">
              Alguns exemplos de campanhas e operações que receberam estrutura,
              rastreamento e otimização para transformar mídia em oportunidade.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {cases.map((item, index) => (
            <Reveal key={item.title} delay={index * 70}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-card shadow-sm">
                <div className="relative aspect-[1.45] overflow-hidden bg-ink">
                  <img
                    src={item.image}
                    alt={`Projeto de tráfego pago para ${item.title}`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full border border-paper/35 bg-ink/70 px-3 py-1 text-[11px] font-medium text-paper backdrop-blur">
                    {item.segment}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="label-mono text-[10px] text-ash">Case de performance</p>
                  <h3 className="mt-3 font-display text-xl font-semibold text-ink">
                    {item.title}
                  </h3>
                  <div className="mt-5 flex items-end gap-3 border-b border-ink/10 pb-5">
                    <div>
                      <p className="text-[11px] text-ink/50">CPL alcançado</p>
                      <p className="mt-1 font-display text-3xl font-bold text-ink">{item.cpl}</p>
                    </div>
                    <p className="pb-1 text-xs text-ink/45 line-through">média {item.average}</p>
                  </div>
                  <div className="mt-5 space-y-3 text-sm text-ink/70">
                    {item.highlights.map(highlight => (
                      <p key={highlight} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-acid" />
                        {highlight}
                      </p>
                    ))}
                  </div>
                  <a href="#contato" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-ash">
                    Quero um projeto assim <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
