import { ArrowUpRight } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faq, whatsappLink } from "@/data/site";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

export function Faq() {
  return (
    <section
      id="faq"
      className="border-t border-ink/10 bg-paper py-20 lg:py-28"
    >
      <div className="container">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <SectionLabel index="05">Dúvidas frequentes</SectionLabel>
            </Reveal>
            <Reveal delay={80}>
              <h2 className="display-tight mt-6 text-[2.1rem] leading-[1.06] text-ink sm:text-[2.6rem]">
                O que todo cliente pergunta antes de começar.
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-5 text-[14.5px] leading-relaxed text-ink/60">
                Ficou alguma dúvida que não está aqui? Me chama direto —
                respondo pessoalmente.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <a
                href={whatsappLink || "#contato"}
                target={whatsappLink ? "_blank" : undefined}
                rel={whatsappLink ? "noreferrer" : undefined}
                className="group mt-6 inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-sm font-semibold text-ink transition-colors hover:border-ink"
              >
                Perguntar outra coisa
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Reveal>
          </div>

          <Reveal delay={100}>
            <Accordion
              type="single"
              collapsible
              className="border-t border-ink/12"
            >
              {faq.map((item, index) => (
                <AccordionItem
                  key={item.question}
                  value={`item-${index}`}
                  className="border-b border-ink/12"
                >
                  <AccordionTrigger className="items-center gap-6 py-6 text-left hover:no-underline [&>svg]:h-5 [&>svg]:w-5 [&>svg]:text-ink/40">
                    <span className="flex items-baseline gap-4">
                      <span className="label-mono text-[10px] text-ink/30">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-[16.5px] font-medium leading-snug text-ink">
                        {item.question}
                      </span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 pl-[2.6rem] pr-8 text-[14.5px] leading-relaxed text-ink/65">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
