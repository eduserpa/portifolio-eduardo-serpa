import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { aiCaseStudies } from "@/data";

// número grande de cada case, na mesma ordem de aiCaseStudies
const marks = [
  { n: "421", unit: "produtos criados via API" },
  { n: "13", unit: "coleções no ar, direto do wireframe" },
  { n: "5", unit: "bugs de extração corrigidos no site real" },
];

export function Cases() {
  return (
    <section id="ia-prompt-engineering" className="bg-papel px-5 py-16 font-grotesk text-tinta sm:px-10 lg:py-24">
      <div className="mx-auto max-w-[1480px]">
        <Reveal className="grid gap-5 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
          <h2 className="titulo font-grotesk font-black uppercase">
            Agentes de IA
            <br />
            em produção
          </h2>
          <p className="max-w-[56ch] text-[17px] leading-relaxed text-tinta/80">
            Três trabalhos com Claude Code operando direto em API de verdade. Cada estudo mostra o prompt usado, os bugs
            que apareceram e o que foi parar no ar.
          </p>
        </Reveal>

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
                    <h3 className="mt-2 font-grotesk text-[clamp(22px,2.2vw,32px)] font-extrabold leading-[1.1]">{c.title}</h3>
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
      </div>
    </section>
  );
}
