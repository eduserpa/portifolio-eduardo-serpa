export function Footer() {
  return (
    <footer className="bg-tinta px-5 py-10 text-[14px] text-papel/80 sm:px-10">
      <div className="mx-auto flex max-w-[1480px] flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <span>Eduardo Serpa © 2026</span>
        <span>Indaiatuba, São Paulo, Brasil</span>
        <a href="https://lucerpy.com.br/" target="_blank" rel="noopener" className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-papel/15 bg-[#1A1A36] py-1 pl-1 pr-3 leading-none hover:border-papel/40">
          <img src="/lucerpy.png" alt="" width={28} height={28} loading="lazy" />
          <span>
            <span className="block text-[11px] text-papel/70">Desenvolvido por</span>
            <strong className="mt-0.5 block text-[15px] font-bold text-white">
              Lucerpy<span className="text-[#C8F07A]">.</span>
            </strong>
          </span>
        </a>
      </div>
    </footer>
  );
}
