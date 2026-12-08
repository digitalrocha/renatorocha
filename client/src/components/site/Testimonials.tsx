import { Quote } from "lucide-react";
import { testimonials } from "@/data/site";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

export function Testimonials() {
  if (testimonials.length === 0) return null;

  return (
    <section id="depoimentos" className="bg-paper-dim py-20 lg:py-28">
      <div className="container">
        <div className="max-w-xl">
          <Reveal>
            <SectionLabel index="05">Depoimentos</SectionLabel>
          </Reveal>
          <Reveal delay={80}>
            <h2 className="display-tight mt-6 text-[2.1rem] leading-[1.06] text-ink sm:text-[2.8rem]">
              O que os clientes dizem do trabalho.
            </h2>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal key={item.name} delay={index * 70}>
              <figure className="flex h-full flex-col rounded-2xl border border-ink/10 bg-card p-7">
                <Quote className="h-7 w-7 text-acid" />
                <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed text-ink/75">
                  “{item.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-ink/10 pt-4">
                  <p className="font-display text-sm font-semibold text-ink">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-[12.5px] text-ink/55">
                    {item.business}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
