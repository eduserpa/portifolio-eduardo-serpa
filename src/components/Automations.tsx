import { ArrowUpRight } from "lucide-react";
import { Heading } from "./Heading";
import { Reveal } from "./Reveal";
import { automations } from "@/data";

export function Automations() {
  return (
    <section id="automacoes" className="bg-papel px-5 py-16 text-tinta sm:px-10 lg:py-24">
      <div className="mx-auto max-w-[1480px]">
        <Heading title="Automações">
          Código aberto que resolve dor de operação: Shopify, TalentLMS, ActiveCampaign e SharePoint conversando entre si.
        </Heading>

        <ul className="mt-10 border-t-4 border-tinta">
          {automations.map((a) => (
            <li key={a.href} className="border-b border-tinta/25">
              <Reveal>
                <a
                  href={a.href}
                  target="_blank"
                  rel="noopener"
                  className="grid gap-x-8 gap-y-1.5 py-5 transition-colors hover:bg-cobalto hover:text-papel md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)_110px_24px] md:items-baseline md:px-4"
                >
                  <h3 className="flex items-start justify-between gap-3 font-mono text-[15px] font-medium lg:text-[17px]">
                    <span className="min-w-0 break-words underline underline-offset-4 md:no-underline">{a.title}</span>
                    <ArrowUpRight className="h-5 w-5 shrink-0 md:hidden" />
                  </h3>
                  <p className="text-[15px] leading-relaxed opacity-85">{a.description}</p>
                  <span className="font-mono text-[12.5px]">{a.tag}</span>
                  <ArrowUpRight className="hidden h-5 w-5 self-center md:block" />
                </a>
              </Reveal>
            </li>
          ))}
        </ul>

        <a href="https://github.com/eduserpa?tab=repositories" target="_blank" rel="noopener" className="mt-8 inline-flex min-h-11 items-center gap-1.5 font-bold underline decoration-2 underline-offset-4 hover:text-cobalto">
          Ver todos os repositórios no GitHub <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
