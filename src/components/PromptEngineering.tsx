import { Wand2 } from "lucide-react";
import { Reveal } from "./Reveal";
import { BentoGrid, type BentoItem } from "./ui/bento-grid";
import { promptEngineeringCases } from "@/data";

export function PromptEngineering() {
  const items: BentoItem[] = promptEngineeringCases.map((c) => ({
    title: c.title,
    description: c.description,
    tag: c.tag,
    stats: c.stats,
    href: c.href,
    featured: c.featured,
    colSpan: c.colSpan,
    chrome: "terminal",
    icon: <Wand2 className="h-[18px] w-[18px] stroke-[1.5]" />,
  }));

  return (
    <section id="engenharia-de-prompt" className="mx-auto max-w-[1120px] border-t border-line-soft px-6 py-24 sm:px-10">
      <Reveal>
        <span className="font-mono text-[13px] uppercase tracking-[0.12em] text-amber">06 / Engenharia de Prompt</span>
        <h2 className="mt-2.5 max-w-[720px] text-[clamp(26px,3.4vw,38px)] font-semibold">
          Prompt não é conversa — é engenharia: persona, formato, exemplos, raciocínio separado.
        </h2>
        <p className="mt-3.5 max-w-[720px] text-[15px] text-text-dim">
          Um caso real (Werkey) e três demonstrações autorais mostrando a técnica na prática: persona
          explícita, formato de saída estruturado, few-shot com caso-limite, chain-of-thought separado da
          resposta final, framing positivo — e também zero-shot, quando um exemplo seria redundante. Prompt
          completo, copiável, em cada case.
        </p>
      </Reveal>

      <Reveal delay={0.1} className="mt-10">
        <BentoGrid items={items} />
      </Reveal>
    </section>
  );
}
