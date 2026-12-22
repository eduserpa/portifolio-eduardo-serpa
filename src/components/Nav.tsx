const links = [
  { href: "#ia-prompt-engineering", label: "IA em produção" },
  { href: "#projetos", label: "Projetos" },
  { href: "#automacoes", label: "Automações" },
  { href: "#engenharia-de-prompt", label: "Prompts" },
  { href: "#experiencia", label: "Experiência" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 flex h-[68px] items-center justify-between bg-tinta px-5 font-grotesk text-papel sm:px-10">
      <a href="#top" className="inline-flex min-h-11 items-center text-[17px] font-black uppercase [font-stretch:125%]">
        Serpa
      </a>
      <nav aria-label="Principal" className="flex items-center gap-7 text-[14.5px] font-medium">
        {links.map((l) => (
          <a key={l.href} href={l.href} className="hidden hover:text-sinal lg:inline">
            {l.label}
          </a>
        ))}
        <a href="#contato" className="inline-flex min-h-11 items-center bg-sinal px-5 font-bold text-tinta hover:bg-papel">
          Contato
        </a>
      </nav>
    </header>
  );
}
