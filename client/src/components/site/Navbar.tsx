import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { navLinks, whatsappLink } from "@/data/site";
import { Wordmark } from "./Logo";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          solid
            ? "border-b border-ink/10 bg-paper/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="container flex h-[72px] items-center justify-between gap-6">
          <Wordmark tone={solid ? "dark" : "light"} />

          <nav
            className="hidden items-center gap-8 lg:flex"
            aria-label="Navegação principal"
          >
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "group relative text-sm font-medium transition-colors",
                  solid
                    ? "text-ink/70 hover:text-ink"
                    : "text-paper/70 hover:text-paper"
                )}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-acid transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={whatsappLink || "#contato"}
              target={whatsappLink ? "_blank" : undefined}
              rel={whatsappLink ? "noreferrer" : undefined}
              className={cn(
                "inline-flex items-center gap-2 rounded-full px-3.5 py-2.5 text-[12px] font-semibold transition-all duration-200 sm:px-5 sm:text-sm",
                solid
                  ? "bg-ink text-paper hover:bg-ink-soft"
                  : "bg-acid text-ink hover:bg-acid/90"
              )}
            >
              <span className="hidden sm:inline">
                {whatsappLink ? "Falar no WhatsApp" : "Diagnóstico gratuito"}
              </span>
              <span className="sm:hidden">WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => setOpen(value => !value)}
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors lg:hidden",
                solid
                  ? "border-ink/15 text-ink hover:bg-ink/5"
                  : "border-paper/20 text-paper hover:bg-paper/10"
              )}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Menu mobile em tela cheia */}
      <div
        className={cn(
          "fixed inset-0 z-40 flex flex-col bg-paper px-6 pt-24 pb-10 transition-all duration-300 lg:hidden",
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        )}
      >
        <nav className="flex flex-col" aria-label="Navegação mobile">
          {navLinks.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline justify-between border-b border-ink/10 py-5"
            >
              <span className="display-tight text-3xl text-ink">
                {link.label}
              </span>
              <span className="label-mono text-[10px] text-ash">
                0{index + 1}
              </span>
            </a>
          ))}
        </nav>

        <div className="mt-auto space-y-3 pt-8">
          <a
            href={whatsappLink || "#contato"}
            target={whatsappLink ? "_blank" : undefined}
            rel={whatsappLink ? "noreferrer" : undefined}
            onClick={() => setOpen(false)}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-sm font-semibold text-paper"
          >
            {whatsappLink ? "Falar no WhatsApp" : "Quero um diagnóstico"}
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <p className="text-center text-xs text-ash">
            Atendimento remoto em todo o Brasil
          </p>
        </div>
      </div>
    </>
  );
}
