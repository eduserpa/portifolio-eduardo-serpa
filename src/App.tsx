import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Cases } from "./components/Cases";
import { Projects } from "./components/Projects";
import { Automations } from "./components/Automations";
import { Experience } from "./components/Experience";
import { Stack } from "./components/Stack";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  // o navegador procura a âncora antes de o React desenhar a página; rola de novo depois de montar
  useEffect(() => {
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:bg-sinal focus:px-4 focus:py-3 focus:font-bold focus:text-tinta">
        Pular para o conteúdo
      </a>
      <Nav />
      <main id="conteudo">
        <Hero />
        <Cases />
        <Projects />
        <Automations />
        <Experience />
        <Stack />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
