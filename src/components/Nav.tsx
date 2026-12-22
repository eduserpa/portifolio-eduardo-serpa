import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#ia-prompt-engineering", label: "IA em produção" },
  { href: "#projetos", label: "Projetos" },
  { href: "#automacoes", label: "Automações" },
  { href: "#experiencia", label: "Experiência" },
  { href: "#stack", label: "Ferramentas" },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 h-[68px] bg-tinta px-5 text-papel sm:px-10">
      <div className="mx-auto flex h-full max-w-[1480px] items-center justify-between">
      <a href="#top" onClick={() => setOpen(false)} className="expandida inline-flex min-h-11 items-center text-[17px] font-black uppercase">
        Serpa
      </a>
      <div className="flex items-center gap-3 lg:gap-7">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className="order-last inline-flex h-11 w-11 items-center justify-center border border-papel/40 lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
        <nav
          id="menu"
          aria-label="Principal"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col border-t border-papel/20 bg-tinta px-5 pb-3 lg:static lg:flex lg:flex-row lg:gap-7 lg:border-0 lg:p-0`}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center text-[17px] font-medium hover:text-sinal lg:min-h-11 lg:text-[14.5px]"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#contato" onClick={() => setOpen(false)} className="inline-flex min-h-11 items-center bg-sinal px-5 text-[14.5px] font-bold text-tinta hover:bg-papel">
          Contato
        </a>
      </div>
      </div>
    </header>
  );
}
