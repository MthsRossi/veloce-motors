export function Footer() {
  return (
    <footer className="bg-[#050507] border-t border-white/[0.08] py-14">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="flex items-center gap-3.5">
          <span aria-hidden="true" className="w-[3px] h-5 bg-[#C8102E] rounded-full shrink-0" />
          <div>
            <span className="text-sm font-semibold tracking-[0.28em] text-[#F5F5F7] block">
              VELOCE MOTORS
            </span>
            <span className="text-xs text-[#71717A] mt-0.5 block">
              Curadoria automotiva privada • São Paulo
            </span>
          </div>
        </div>

        <nav aria-label="Links do rodapé" className="flex flex-wrap gap-7 text-xs text-[#8E8E93]">
          <a href="#acervo" className="hover:text-[#F5F5F7] transition-colors duration-150">
            Acervo
          </a>
          <a href="#manifesto" className="hover:text-[#F5F5F7] transition-colors duration-150">
            Manifesto
          </a>
          <a href="#servicos" className="hover:text-[#F5F5F7] transition-colors duration-150">
            Concierge
          </a>
          <a href="#agendamento" className="hover:text-[#F5F5F7] transition-colors duration-150">
            Contato
          </a>
        </nav>

        <p className="text-xs text-[#52525B] tabular">
          © {new Date().getFullYear()} Veloce Motors.
        </p>
      </div>
    </footer>
  );
}
