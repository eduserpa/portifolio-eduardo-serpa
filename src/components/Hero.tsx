import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Database, ShoppingBag, Users } from "lucide-react";

const nodes = [
  { icon: ShoppingBag, label: "Shopify" },
  { icon: Database, label: "ERP" },
  { icon: Users, label: "CRM" },
];

const links = [
  ["LinkedIn", "https://www.linkedin.com/in/eduardo-serpa"],
  ["GitHub", "https://github.com/eduserpa"],
  ["Lucerpy", "https://lucerpy.com.br"],
];

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] },
});

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-cobalto font-grotesk text-papel">
      <div className="relative mx-auto flex min-h-[calc(100svh-68px-92px)] max-w-[1560px] flex-col px-5 sm:px-10">
        {/* Foto real em duotom: o fundo escuro do estúdio some dentro do cobalto */}
        <div className="pointer-events-none relative -mx-5 h-[40svh] sm:-mx-10 lg:absolute lg:bottom-0 lg:right-0 lg:top-0 lg:mx-0 lg:h-auto lg:w-[44%]">
          <img
            src="/eduardo.jpg"
            alt="Retrato de Eduardo Serpa"
            width={928}
            height={1152}
            className="duotom h-full w-full object-cover object-[center_20%]"
          />
        </div>

        <div className="relative flex flex-1 flex-col justify-center py-8 lg:py-12">
          <motion.h1 {...rise(0)} className="nome -mt-16 font-black uppercase lg:mt-0">
            Eduardo
            <br />
            Serpa
          </motion.h1>

          <motion.p {...rise(0.12)} className="mt-6 max-w-[24ch] text-[clamp(24px,2.6vw,40px)] font-semibold leading-[1.12] text-sinal">
            Faço loja, ERP e CRM conversarem.
          </motion.p>

          <motion.p {...rise(0.2)} className="mt-4 max-w-[52ch] text-[16px] leading-relaxed text-papel/85 lg:text-[17px]">
            Cinco anos de Shopify e pós-graduação em IA pela UFPR. Desenho a arquitetura, dirijo a construção com
            agentes de IA, testo cada etapa e opero o que coloquei no ar. Moro em Indaiatuba, SP, e estou disponível.
          </motion.p>

          <motion.div {...rise(0.28)} className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href="#ia-prompt-engineering" className="inline-flex min-h-12 items-center gap-2 bg-sinal px-6 font-bold text-tinta transition-colors hover:bg-papel">
              Ver o trabalho <ArrowDown className="h-4 w-4" />
            </a>
            <a href="#contato" className="inline-flex min-h-12 items-center border-2 border-papel px-6 font-bold transition-colors hover:bg-papel hover:text-cobalto">
              Falar comigo
            </a>
            <span className="flex gap-5 text-[15px] font-medium">
              {links.map(([label, href]) => (
                <a key={label} href={href} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-1 hover:text-sinal">
                  {label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </span>
          </motion.div>
        </div>
      </div>

      {/* A sincronização: o dado vai e volta entre os três sistemas */}
      <figure className="relative bg-tinta px-5 py-6 sm:px-10">
        <div className="mx-auto flex max-w-[1480px] flex-col gap-4 lg:flex-row lg:items-center lg:gap-10">
          <div className="flex flex-1 items-center">
            {nodes.map(({ icon: Icon, label }, i) => (
              <div key={label} className={i ? "flex flex-1 items-center" : "flex items-center"}>
                {i > 0 && (
                  <span aria-hidden className="trilho mx-3">
                    <span className="pacote" style={{ animationDelay: `${(i - 1) * 1.4}s` }} />
                  </span>
                )}
                <span className="flex items-center gap-2 text-[15px] font-bold">
                  <Icon className="h-5 w-5 text-sinal" />
                  {label}
                </span>
              </div>
            ))}
          </div>
          <figcaption className="font-mono text-[12.5px] leading-relaxed text-papel/70 lg:max-w-[42ch]">
            Motor que estou construindo: sincroniza os três com proteção anti-loop em 3 camadas.
          </figcaption>
        </div>
      </figure>
    </section>
  );
}
