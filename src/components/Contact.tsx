import { ArrowUpRight, Github, Linkedin, Mail, Phone } from "lucide-react";

const items = [
  { icon: Phone, label: "(19) 99887-1795", href: "tel:+5519998871795" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/eduardo-serpa", external: true },
  { icon: Github, label: "GitHub", href: "https://github.com/eduserpa", external: true },
];

export function Contact() {
  return (
    <section id="contato" className="bg-sinal px-5 py-16 text-tinta sm:px-10 lg:py-24">
      <div className="mx-auto max-w-[1480px]">
        <h2 className="titulo font-black uppercase">Vamos conversar</h2>
        <p className="mt-5 max-w-[56ch] text-[18px] leading-relaxed">
          Aberto a CLT ou PJ, remoto, híbrido ou presencial. Se meu perfil faz sentido para sua vaga ou projeto, me chame.
        </p>
        <a href="mailto:eduardo.m.serpa@gmail.com" className="expandida mt-10 flex items-center gap-4 border-y-4 border-tinta py-6 text-[clamp(17px,4.2vw,56px)] font-black hover:bg-tinta hover:text-sinal">
          <Mail className="hidden h-10 w-10 shrink-0 sm:block" />
          <span className="min-w-0 break-all">eduardo.m.serpa@gmail.com</span>
        </a>
        <ul className="mt-6 flex flex-wrap gap-x-10 gap-y-2">
          {items.map(({ icon: Icon, label, href, external }) => (
            <li key={href}>
              <a href={href} target={external ? "_blank" : undefined} rel={external ? "noopener" : undefined} className="inline-flex min-h-11 items-center gap-2 text-[18px] font-bold underline-offset-4 hover:underline">
                <Icon className="h-5 w-5" />
                {label}
                {external && <ArrowUpRight className="h-4 w-4" />}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
