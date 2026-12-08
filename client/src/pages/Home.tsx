import { useEffect } from "react";
import { MessageCircle } from "lucide-react";
import { About } from "@/components/site/About";
import { Contact } from "@/components/site/Contact";
import { Cases } from "@/components/site/Cases";
import { Faq } from "@/components/site/Faq";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { Navbar } from "@/components/site/Navbar";
import { Process } from "@/components/site/Process";
import { ProofStrip } from "@/components/site/ProofStrip";
import { Results } from "@/components/site/Results";
import { Services } from "@/components/site/Services";
import { Testimonials } from "@/components/site/Testimonials";
import { whatsappLink } from "@/data/site";

const title = "Renato Rocha | Gestor de Tráfego Pago";

export default function Home() {
  useEffect(() => {
    document.title = title;
  }, []);

  return (
    <div className="min-h-screen bg-paper">
      <Navbar />
      <main>
        <Hero />
        <ProofStrip />
        <About />
        <Services />
        <Results />
        <Cases />
        <Process />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      {whatsappLink ? (
        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          aria-label="Falar com especialista no WhatsApp"
          className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full bg-acid px-4 py-3 text-[12px] font-semibold text-ink shadow-[0_12px_28px_-10px_rgba(0,0,0,0.55)] transition-transform hover:-translate-y-1 sm:bottom-6 sm:right-6 sm:px-5 sm:py-3.5 sm:text-sm"
        >
          <MessageCircle className="h-4 w-4" />
          <span className="hidden sm:inline">Falar no WhatsApp</span>
          <span className="sm:hidden">WhatsApp</span>
        </a>
      ) : null}
    </div>
  );
}
