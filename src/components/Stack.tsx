import { Cpu, Megaphone, Server, Store } from "lucide-react";
import { Heading } from "./Heading";
import { education, stackGroups } from "@/data";

const icons = [Store, Server, Cpu, Megaphone];

export function Stack() {
  return (
    <section id="stack" className="bg-papel px-5 py-16 text-tinta sm:px-10 lg:py-24">
      <div className="mx-auto max-w-[1480px]">
        <Heading title="Ferramentas">O que uso no dia a dia, da vitrine ao servidor.</Heading>

        <dl className="mt-10 border-t-4 border-tinta">
          {stackGroups.map((group, i) => {
            const Icon = icons[i];
            return (
              <div key={group.title} className="grid gap-x-10 gap-y-3 border-b border-tinta/25 py-6 md:grid-cols-[280px_1fr]">
                <dt className="flex items-center gap-3 text-[18px] font-extrabold">
                  <Icon className="h-5 w-5 text-cobalto" />
                  {group.title}
                </dt>
                <dd className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="border border-tinta/30 px-3 py-1.5 font-mono text-[13px]">
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            );
          })}
        </dl>

        <div id="formacao" className="mt-14 grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="expandida text-[clamp(24px,2.6vw,36px)] font-black uppercase">Formação</h2>
            <ul className="mt-4">
              {education.academic.map((item) => (
                <li key={item.title} className="border-t border-tinta/25 py-4">
                  <strong className="block text-[18px] font-extrabold">{item.title}</strong>
                  <span className="text-[15px] text-tinta/75">{item.sub}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="expandida text-[clamp(24px,2.6vw,36px)] font-black uppercase">Certificações</h2>
            <ul className="mt-4">
              {education.certifications.map((cert) => (
                <li key={cert} className="border-t border-tinta/25 py-3 text-[15.5px]">
                  {cert}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
