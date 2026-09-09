import { Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";
import { BentoGrid, type BentoItem } from "./ui/bento-grid";
import { aiCaseStudies } from "@/data";

export function AICaseStudies() {
  const items: BentoItem[] = aiCaseStudies.map((c) => ({
    title: c.title,
    description: c.description,
    tag: c.tag,
    stats: c.stats,
    href: c.href,
    featured: c.featured,
    colSpan: c.colSpan,
    chrome: "terminal",
    icon: <Sparkles className="h-[18px] w-[18px] stroke-[1.5]" />,
  }));

  return (
    <section id="ia-prompt-engineering" className="mx-auto max-w-[1120px] border-t border-line-soft px-6 py-24 sm:px-10">
      <Reveal>
        <span className="font-mono text-[13px] uppercase tracking-[0.12em] text-amber">07 / Agentes de IA em Produção</span>
        <h2 className="mt-2.5 max-w-[720px] text-[clamp(26px,3.4vw,38px)] font-semibold">
          Uso agentes de IA em produção — não só pra escrever texto.
        </h2>
        <p className="mt-3.5 max-w-[720px] text-[15px] text-text-dim">
          Três projetos reais conduzidos com Claude Code operando direto contra API de verdade:
          migração de catálogo, migração de tema e scraper de concorrentes. Cada case traz o
          prompt exato usado, os bugs reais encontrados e o resultado em produção — sem estudo de
          caso genérico, sem número inventado.
        </p>
      </Reveal>

      <Reveal delay={0.1} className="mt-10">
        <BentoGrid items={items} />
      </Reveal>
    </section>
  );
}
