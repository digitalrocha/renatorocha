import { GraduationCap, LayoutTemplate, Trophy } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

const aboutImage =
  "/manus-storage/public/async-images/2jtwryn3BxT0LBYipvmwX6/image-2.webp";

const credentials = [
  {
    icon: Trophy,
    title: "Mais de 5 anos e Top 10 na Workana",
    text: "Centenas de conversas com donos de negócio, de comércio local a operações de e-commerce.",
  },
  {
    icon: GraduationCap,
    title: "Marketing na prática e na faculdade",
    text: "Último semestre de Marketing, unindo o que a teoria explica ao que a conta de anúncios mostra.",
  },
  {
    icon: LayoutTemplate,
    title: "Web design como parte do jogo",
    text: "Crio sites e landing pages para que o clique do anúncio encontre uma página preparada para converter.",
  },
];

export function About() {
  return (
    <section
      id="sobre"
      className="relative overflow-hidden bg-paper py-20 lg:py-28"
    >
      <div className="container">
        <div className="grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
          <Reveal className="relative">
            <div className="relative overflow-hidden rounded-[1.2rem] border border-ink/10 bg-paper-dim">
              <img
                src={aboutImage}
                alt="Mesa de trabalho escura com notebook exibindo um painel de métricas"
                className="aspect-[4/5] w-full object-cover sm:aspect-[3/2] lg:aspect-[4/5]"
                loading="lazy"
                width={900}
                height={1125}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
            </div>

            <div className="relative mt-4 w-full rounded-xl border border-ink/10 bg-paper p-4 shadow-[0_18px_40px_-24px_rgba(14,15,13,0.5)] lg:absolute lg:-bottom-6 lg:right-4 lg:mt-0 lg:w-[15.5rem]">
              <p className="label-mono text-[9px] text-ash">Formação</p>
              <p className="mt-2 font-display text-sm font-semibold leading-snug text-ink">
                Marketing — último semestre
              </p>
              <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-ink/10">
                <div className="h-full w-[88%] rounded-full bg-acid" />
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <SectionLabel index="01">Quem está por trás</SectionLabel>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="display-tight mt-6 text-[2.1rem] leading-[1.06] text-ink sm:text-[2.8rem]">
                Não sou só o cara que mexe na conta de anúncios.
              </h2>
            </Reveal>

            <Reveal delay={140}>
              <div className="mt-6 space-y-4 text-[15.5px] leading-relaxed text-ink/70">
                <p>
                  Comecei a gerir tráfego pago há mais de 5 anos e desde então
                  passei por contas de segmentos bem diferentes: lojas virtuais,
                  clínicas, prestadores de serviço, infoprodutores e negócios
                  locais. Cada um me ensinou a mesma lição — campanha bonita no
                  gerenciador não paga boleto.
                </p>
                <p>
                  Hoje o trabalho começa entendendo o negócio: quanto custa o
                  seu cliente, qual é o seu diferencial e o que a sua página
                  precisa dizer. Só depois vem a estrutura de campanha, o
                  criativo e a otimização.
                </p>
                <p>
                  Estou no último semestre de Marketing e também atuo com web
                  design — o que ajuda a fechar o ciclo entre o anúncio e a
                  página onde a conversa acontece.
                </p>
              </div>
            </Reveal>

            <div className="mt-9 space-y-px overflow-hidden rounded-xl border border-ink/10">
              {credentials.map((item, index) => (
                <Reveal key={item.title} delay={180 + index * 60}>
                  <div className="flex gap-4 border-b border-ink/10 bg-card px-5 py-4 last:border-b-0">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-acid/25">
                      <item.icon className="h-4 w-4 text-ink" />
                    </div>
                    <div>
                      <p className="font-display text-[14.5px] font-semibold text-ink">
                        {item.title}
                      </p>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-ink/60">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
