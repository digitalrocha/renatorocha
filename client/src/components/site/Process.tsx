import { processSteps } from "@/data/site";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

export function Process() {
  return (
    <section id="processo" className="bg-paper py-20 lg:py-28">
      <div className="container">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <Reveal>
              <SectionLabel index="04">Como o trabalho acontece</SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="display-tight mt-6 text-[2.1rem] leading-[1.06] text-ink sm:text-[2.8rem]">
                Do primeiro diagnóstico ao relatório da semana.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={140}>
            <p className="max-w-xs text-[14.5px] leading-relaxed text-ink/60">
              Quatro etapas, sem etapa pulada. Você sabe em qual delas a sua
              conta está.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-14">
          <div className="absolute left-0 right-0 top-[26px] hidden h-px bg-ink/12 lg:block" />

          <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {processSteps.map((step, index) => (
              <Reveal
                key={step.step}
                delay={index * 80}
                as="li"
                className="relative"
              >
                <div className="flex items-center gap-4">
                  <span className="relative z-10 flex h-[52px] w-[52px] items-center justify-center rounded-full border border-ink/15 bg-paper font-mono text-[13px] font-medium text-ink">
                    {step.step}
                  </span>
                  <span className="label-mono text-[10px] text-ink/35 lg:hidden">
                    Etapa {index + 1} de {processSteps.length}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-ink">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-ink/60">
                  {step.text}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
