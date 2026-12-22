import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { aiCaseStudies, promptEngineeringCases } from "@/data";
import { Heading } from "./Heading";

// número grande de cada case, na mesma ordem de aiCaseStudies
const marks = [
  { n: "421", unit: "produtos criados via API" },
  { n: "13", unit: "coleções no ar, direto do wireframe" },
  { n: "5", unit: "bugs de extração corrigidos no site real" },
];

export function Cases() {
  return (
    <section id="ia-prompt-engineering" className="bg-papel px-5 py-16 text-tinta sm:px-10 lg:py-24">
      <div className="mx-auto max-w-[1480px]">
        <Heading title="IA em produção">
          Três trabalhos com Claude Code operando direto em API de verdade. Cada estudo mostra o prompt usado, os bugs
          que apareceram e o que foi parar no ar.
        </Heading>

        <ol className="mt-10 border-t-4 border-tinta">
          {aiCaseStudies.map((c, i) => (
            <li key={c.href} className="border-b border-tinta/25">
              <Reveal>
                <a
                  href={c.href}
                  className="group grid gap-x-10 gap-y-4 py-8 transition-colors hover:bg-cobalto hover:text-papel md:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] md:px-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,5fr)_minmax(0,3fr)]"
                >
                  <p>
                    <span className="numero block font-black text-cobalto group-hover:text-sinal">{marks[i].n}</span>
                    <span className="mt-1 block text-[15px] font-semibold">{marks[i].unit}</span>
                  </p>
                  <div>
                    <p className="font-mono text-[12.5px]">{c.tag}</p>
                    <h3 className="mt-2 text-[clamp(22px,2.2vw,32px)] font-extrabold leading-[1.1]">{c.title}</h3>
                    <p className="mt-3 max-w-[64ch] text-[15.5px] leading-relaxed opacity-85">{c.description}</p>
                    <span className="mt-4 inline-flex items-center gap-1.5 font-bold underline decoration-2 underline-offset-4">
                      Ler o estudo <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                  <ul className="flex flex-wrap content-start gap-x-6 font-mono text-[13px] md:col-start-2 lg:col-start-3 lg:flex-col">
                    {c.stats.map((s) => (
                      <li key={s} className="border-t border-current/30 py-2">
                        {s}
                      </li>
                    ))}
                  </ul>
                </a>
              </Reveal>
            </li>
          ))}
        </ol>

        <div id="engenharia-de-prompt" className="pt-16">
          <h2 className="expandida text-[clamp(24px,3vw,44px)] font-black uppercase">Engenharia de prompt</h2>
          <p className="mt-3 max-w-[68ch] text-[16px] leading-relaxed text-tinta/80">
            Um caso real da Werkey e três exercícios autorais: persona, formato de saída, exemplos com caso-limite e
            raciocínio separado da resposta. O prompt completo está em cada página.
          </p>
          <ul className="mt-8 grid gap-x-10 border-t-4 border-tinta md:grid-cols-2">
            {promptEngineeringCases.map((c) => (
              <li key={c.href} className="border-b border-tinta/25">
                <Reveal className="h-full">
                  <a href={c.href} className="flex h-full flex-col py-6 transition-colors hover:text-cobalto">
                    <span className="font-mono text-[12.5px]">{c.tag}</span>
                    <h3 className="mt-2 text-[clamp(20px,1.8vw,26px)] font-extrabold leading-[1.15]">{c.title}</h3>
                    <p className="mt-2 max-w-[64ch] text-[15px] leading-relaxed opacity-85">{c.description}</p>
                    <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[12.5px]">
                      {c.stats.map((s) => (
                        <span key={s}>{s}</span>
                      ))}
                    </p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-4 font-bold underline decoration-2 underline-offset-4">
                      Ver o prompt <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
