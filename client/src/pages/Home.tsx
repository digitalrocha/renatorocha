import { useEffect } from "react";
import { About } from "@/components/site/About";
import { Contact } from "@/components/site/Contact";
import { Faq } from "@/components/site/Faq";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { Navbar } from "@/components/site/Navbar";
import { Process } from "@/components/site/Process";
import { ProofStrip } from "@/components/site/ProofStrip";
import { Results } from "@/components/site/Results";
import { Services } from "@/components/site/Services";
import { Testimonials } from "@/components/site/Testimonials";

const title = "Renato Rocha | Gestão de Tráfego Pago para Vender Mais";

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
        <Process />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
