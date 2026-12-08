import {
  Layers,
  LayoutTemplate,
  Route,
  Target,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/data/site";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

const icons: Record<string, LucideIcon> = {
  target: Target,
  layers: Layers,
  route: Route,
  layout: LayoutTemplate,
};

export function Services() {
  return (
    <section id="servicos" className="bg-paper-dim py-20 lg:py-28">
      <div className="container">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <SectionLabel index="02">O que eu faço</SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="display-tight mt-6 text-[2.1rem] leading-[1.06] text-ink sm:text-[2.8rem]">
                Da estratégia da campanha à página onde a venda acontece.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={140}>
            <p className="max-w-sm text-[14.5px] leading-relaxed text-ink/60">
              Quatro frentes que funcionam melhor juntas: tráfego, estrutura,
              estratégia e a página que recebe o visitante.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {services.map((service, index) => {
            const Icon = icons[service.icon] ?? Target;

            return (
              <Reveal key={service.title} delay={index * 70}>
                <article className="group relative h-full overflow-hidden rounded-2xl border border-ink/10 bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ink/25 hover:shadow-[0_26px_50px_-30px_rgba(14,15,13,0.45)]">
                  <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-acid/0 blur-2xl transition-all duration-500 group-hover:bg-acid/30" />

                  <div className="relative flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-acid">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="label-mono text-[10px] text-ink/30">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="relative mt-6 font-display text-xl font-semibold tracking-tight text-ink">
                    {service.title}
                  </h3>
                  <p className="relative mt-3 text-[14.5px] leading-relaxed text-ink/65">
                    {service.description}
                  </p>

                  <ul className="relative mt-6 space-y-2.5 border-t border-ink/10 pt-5">
                    {service.bullets.map(bullet => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-[13.5px] text-ink/70"
                      >
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-acid" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
