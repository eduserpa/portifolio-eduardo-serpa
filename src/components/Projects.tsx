import { ArrowUpRight } from "lucide-react";
import { Heading } from "./Heading";
import { Reveal } from "./Reveal";
import { projects } from "@/data";

export function Projects() {
  return (
    <section id="projetos" className="bg-tinta px-5 py-16 text-papel sm:px-10 lg:py-24">
      <div className="mx-auto max-w-[1480px]">
        <Heading title="Projetos">
          Lojas e sites institucionais, vários deles assinados pela minha agência, a{" "}
          <a href="https://lucerpy.com.br" target="_blank" rel="noopener" className="font-bold text-sinal underline underline-offset-4">
            Lucerpy
          </a>
          .
        </Heading>

        <ul className="mt-10 grid border-t-4 border-sinal md:grid-cols-2 md:gap-x-10">
          {projects.map((p) => (
            <li key={p.href} className="border-b border-papel/25">
              <Reveal className="h-full">
                <a href={p.href} target="_blank" rel="noopener" className={`group flex h-full flex-col py-7 ${p.image ? "" : "justify-center"}`}>
                  {p.image && (
                    <img
                      src={p.image}
                      alt={`Tela do site ${p.title}`}
                      width={960}
                      height={600}
                      loading="lazy"
                      className="mb-5 aspect-[16/10] w-full border border-papel/20 object-cover object-top"
                    />
                  )}
                  <span className="font-mono text-[12.5px] text-papel/70">{p.tag}</span>
                  <h3 className="expandida mt-2 flex items-start justify-between gap-4 text-[clamp(28px,3.4vw,52px)] font-black uppercase group-hover:text-sinal">
                    {p.title}
                    <ArrowUpRight className="h-7 w-7 shrink-0" />
                  </h3>
                  <p className="mt-3 max-w-[60ch] text-[16px] leading-relaxed text-papel/80">{p.description}</p>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>

        <a href="https://lucerpy.com.br/projetos" target="_blank" rel="noopener" className="mt-8 inline-flex min-h-11 items-center gap-1.5 font-bold underline decoration-2 underline-offset-4 hover:text-sinal">
          Ver o portfólio completo na Lucerpy <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}
