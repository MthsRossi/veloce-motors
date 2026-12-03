import { ArrowRight, ShieldCheck, Sparkles, Timer, Zap } from 'lucide-react';

interface HeroProps {
  onExplore: () => void;
  onBook: () => void;
}

export function Hero({ onExplore, onBook }: HeroProps) {
  return (
    <section className="relative min-h-[94vh] flex items-end pt-28 pb-16 sm:pb-20 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-supercar.jpg"
          alt="Supercar italiano V12 em estúdio escuro Veloce Motors"
          className="w-full h-full object-cover object-center scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090B] via-[#09090B]/70 to-[#09090B]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8">
        <div className="max-w-2xl animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 backdrop-blur-md px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#E11D48] animate-pulse" />
            <span className="text-xs font-medium tracking-[0.2em] uppercase text-zinc-200">
              Showroom Privado • Jardins, São Paulo
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl lg:text-[68px] font-bold tracking-tight text-white leading-[1.03]">
            Engenharia pura.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-300 to-[#E11D48]">
              Curadoria absoluta.
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl">
            Descubra um acervo exclusivo de superesportivos, GTs, elétricos de altíssima performance e SUVs blindados com inspeção certificada em 180 pontos.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              onClick={onExplore}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#E11D48] hover:bg-[#BE123C] text-white px-7 py-3.5 text-sm font-semibold uppercase tracking-wider shadow-[0_0_32px_rgba(225,29,72,0.4)] transition-all cursor-pointer"
            >
              Explorar Acervo
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onBook}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/12 backdrop-blur-md text-white px-7 py-3.5 text-sm font-semibold uppercase tracking-wider transition-all cursor-pointer"
            >
              Agendar Test Drive
            </button>
          </div>
        </div>

        {/* Telemetry Strip */}
        <div className="mt-14 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#E11D48]">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <p className="font-mono text-xl sm:text-2xl font-semibold text-white">1.034 CV</p>
              <p className="text-xs text-zinc-400 mt-0.5">Potência máxima no acervo</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#E11D48]">
              <Timer className="w-5 h-5" />
            </div>
            <div>
              <p className="font-mono text-xl sm:text-2xl font-semibold text-white">2,2 s</p>
              <p className="text-xs text-zinc-400 mt-0.5">Aceleração 0–100 km/h</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#E11D48]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <p className="font-mono text-xl sm:text-2xl font-semibold text-white">180 pts</p>
              <p className="text-xs text-zinc-400 mt-0.5">Laudo técnico & procedência</p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#E11D48]">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="font-mono text-xl sm:text-2xl font-semibold text-white">100%</p>
              <p className="text-xs text-zinc-400 mt-0.5">Entrega fechada em todo o Brasil</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
