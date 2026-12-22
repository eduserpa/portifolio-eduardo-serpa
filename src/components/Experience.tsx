import { Heading } from "./Heading";
import { Reveal } from "./Reveal";
import { timeline } from "@/data";

const steps = [
  ["Concepção", "Entendo o problema e desenho a arquitetura."],
  ["Construção", "Dirijo o desenvolvimento assistido por IA."],
  ["Validação", "Testo e confiro cada etapa antes de seguir."],
  ["Operação", "Coloco no ar e acompanho o resultado."],
];

export function Experience() {
  return (
    <section id="experiencia" className="bg-cobalto px-5 py-16 text-papel sm:px-10 lg:py-24">
      <div className="mx-auto max-w-[1480px]">
        <Heading title="Experiência">
          Trabalho com e-commerce há cinco anos: tema, catálogo, SEO e integração. Hoje construo por conta própria uma
          plataforma que sincroniza Shopify, ERP fiscal e CRM, e nenhuma escrita externa acontece sem confirmação.
        </Heading>

        <ol className="mt-10 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, body], i) => (
            <li key={title} className="border-t-4 border-sinal py-4">
              <h3 className="text-[19px] font-extrabold">
                <span className="mr-2 font-mono text-sinal">{i + 1}</span>
                {title}
              </h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-papel/85">{body}</p>
            </li>
          ))}
        </ol>

        <ol className="mt-10 border-t border-papel/30">
          {timeline.map((item) => {
            const [company, role] = item.title.split(": ");
            return (
              <li key={item.title} className="border-b border-papel/30">
                <Reveal className="grid gap-x-10 gap-y-2 py-7 lg:grid-cols-[220px_minmax(0,5fr)_minmax(0,7fr)]">
                  <p className="font-mono text-[13px] text-sinal">{item.when}</p>
                  <h3 className="text-[clamp(20px,2vw,28px)] font-extrabold leading-tight">
                    {company}
                    <span className="mt-1 block text-[15px] font-medium text-papel/80">{role}</span>
                  </h3>
                  <p className="max-w-[68ch] text-[15.5px] leading-relaxed text-papel/90">{item.body}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
