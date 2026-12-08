import { ArrowUp, Instagram, Linkedin } from "lucide-react";
import { navLinks, site, whatsappLink } from "@/data/site";
import { LogoMark } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-paper/10 bg-ink-soft text-paper">
      <div className="container py-14">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <LogoMark className="h-10 w-10" />
              <div>
                <p className="font-display text-base font-semibold">
                  {site.name}
                </p>
                <p className="label-mono text-[9px] text-paper/45">
                  {site.role}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-[13.5px] leading-relaxed text-paper/55">
              Gestão de tráfego pago no Google, Meta e TikTok, com estruturação
              de campanhas, otimização contínua e criação de páginas que
              convertem. {site.location}.
            </p>
          </div>

          <div>
            <p className="label-mono text-[9.5px] text-paper/40">Navegação</p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[13.5px] text-paper/65 transition-colors hover:text-acid"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contato"
                  className="text-[13.5px] text-paper/65 transition-colors hover:text-acid"
                >
                  Contato
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="label-mono text-[9.5px] text-paper/40">Fale comigo</p>
            <ul className="mt-4 space-y-2.5 text-[13.5px] text-paper/65">
              {whatsappLink ? (
                <li>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-acid"
                  >
                    WhatsApp
                  </a>
                </li>
              ) : null}
              {site.email ? (
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="transition-colors hover:text-acid"
                  >
                    {site.email}
                  </a>
                </li>
              ) : null}
              {site.workanaUrl ? (
                <li>
                  <a
                    href={site.workanaUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-acid"
                  >
                    Perfil na Workana
                  </a>
                </li>
              ) : null}
            </ul>

            <div className="mt-5 flex gap-2">
              {[Instagram, Linkedin].map((Icon, index) => (
                <span
                  key={index}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-paper/12 text-paper/35"
                  aria-hidden="true"
                >
                  <Icon className="h-4 w-4" />
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-paper/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-[12px] text-paper/40">
            © {year} {site.name}. Todos os direitos reservados.
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 text-[12px] text-paper/50 transition-colors hover:text-paper"
          >
            Voltar ao topo
            <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
