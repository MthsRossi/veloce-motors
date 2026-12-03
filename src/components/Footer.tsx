import { Gauge } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#070709] border-t border-white/10 py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#E11D48] flex items-center justify-center">
              <Gauge className="w-4 h-4 text-white" />
            </div>
            <span className="font-display text-base font-bold tracking-[0.22em] text-white">
              VELOCE MOTORS
            </span>
          </div>
          <p className="text-xs text-zinc-500 max-w-sm leading-relaxed">
            Boutique de superesportivos, blindados e veículos de coleção em São Paulo. Transparência técnica e curadoria de nível internacional.
          </p>
        </div>

        <div className="flex flex-wrap gap-6 text-xs text-zinc-400">
          <a href="#acervo" className="hover:text-white transition-colors">
            Acervo
          </a>
          <a href="#experiencia" className="hover:text-white transition-colors">
            Experiência
          </a>
          <a href="#servicos" className="hover:text-white transition-colors">
            Serviços
          </a>
          <a href="#agendamento" className="hover:text-white transition-colors">
            Agendamento
          </a>
        </div>

        <p className="text-xs text-zinc-600">
          © {new Date().getFullYear()} Veloce Motors. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
