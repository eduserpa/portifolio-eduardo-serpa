export function Footer() {
  return (
    <footer className="bg-tinta px-5 py-10 text-[14px] text-papel/80 sm:px-10">
      <div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <span>Eduardo Serpa © 2026</span>
        <span>Indaiatuba, São Paulo, Brasil</span>
        <a href="https://lucerpy.com.br/" target="_blank" rel="noopener" className="inline-flex items-center gap-3 whitespace-nowrap rounded-2xl bg-papel py-2 pl-2 pr-4 text-[12px] font-semibold leading-tight text-tinta/80 hover:bg-white">
          <img src="/lucerpy.png" alt="" width={40} height={40} loading="lazy" />
          <span>
            Desenvolvido por <strong className="block text-[16px] font-extrabold text-tinta">Lucerpy</strong>
          </span>
        </a>
      </div>
    </footer>
  );
}
