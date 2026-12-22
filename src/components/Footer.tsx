export function Footer() {
  return (
    <footer className="bg-tinta px-5 py-10 text-[14px] text-papel/80 sm:px-10">
      <div className="mx-auto flex max-w-[1480px] flex-wrap justify-between gap-x-8 gap-y-2">
        <span>Eduardo Serpa © 2026</span>
        <span>Indaiatuba, São Paulo, Brasil</span>
        <span>
          Feito por{" "}
          <a href="https://lucerpy.com.br/" target="_blank" rel="noopener" className="font-bold underline underline-offset-4 hover:text-sinal">
            Lucerpy
          </a>
        </span>
      </div>
    </footer>
  );
}
