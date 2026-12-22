export function Footer() {
  return (
    <footer className="bg-tinta px-5 py-10 text-[14px] text-papel/80 sm:px-10">
      <div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <span>Eduardo Serpa © 2026</span>
        <span>Indaiatuba, São Paulo, Brasil</span>
        <a href="https://lucerpy.com.br/" target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap hover:text-sinal">
          <img src="/lucerpy.png" alt="" width={24} height={24} loading="lazy" />
          <span>
            Desenvolvido por <strong className="font-bold">Lucerpy</strong>
          </span>
        </a>
      </div>
    </footer>
  );
}
