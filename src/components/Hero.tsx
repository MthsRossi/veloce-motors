import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onExplore: () => void;
  onBook: () => void;
}

const TELEMETRY = [
  { value: '1.034', unit: 'CV', label: 'Potência máxima disponível' },
  { value: '2,2', unit: 's', label: 'Aceleração 0–100 km/h' },
  { value: '180', unit: 'pts', label: 'Perícia técnica certificada' },
  { value: 'BR', unit: '100%', label: 'Entrega fechada nacional' },
];

export function Hero({ onExplore, onBook }: HeroProps) {
  return (
    <section className="relative min-h-[100svh] flex flex-col justify-end pt-32 pb-12 sm:pb-16 overflow-hidden bg-[#050507]">
      {/* Full-bleed Studio Photography */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <img
          src="/images/hero-supercar.jpg"
          alt="Ferrari 812 Competizione em estúdio escuro da Veloce Motors"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 hero-scrim-horizontal" />
        <div className="absolute inset-0 hero-scrim-vertical" />
      </div>

      {/* Editorial Foreground */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-6 sm:px-10">
        <div className="max-w-3xl">
          <p className="type-eyebrow text-[#A1A1AA] flex items-center gap-3 mb-6">
            <span aria-hidden="true" className="w-6 h-[1px] bg-[#C8102E]" />
            Showroom Privado • Av. Europa, Jardins
          </p>

          <h1 className="type-display text-[clamp(2.75rem,6.4vw,5.4rem)] font-semibold text-[#F5F5F7]">
            Engenharia pura.
            <br />
            <span className="text-[#8E8E93]">Curadoria absoluta.</span>
          </h1>

          <p className="mt-7 text-[15px] sm:text-[17px] text-[#A1A1AA] leading-[1.6] max-w-[48ch]">
            Uma coleção privada de superesportivos, GTs, elétricos de altíssima performance e SUVs blindados — cada exemplar validado em 180 pontos técnicos antes de integrar o acervo.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3.5">
            <button
              onClick={onExplore}
              className="pressable inline-flex items-center gap-2.5 rounded-full bg-[#F5F5F7] hover:bg-white text-[#050507] px-7 py-3.5 text-[13px] font-medium tracking-tight cursor-pointer"
            >
              Explorar acervo
              <ArrowRight className="w-4 h-4 stroke-[2]" />
            </button>
            <button
              onClick={onBook}
              className="pressable inline-flex items-center gap-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.14] backdrop-blur-md text-[#F5F5F7] px-7 py-3.5 text-[13px] font-medium tracking-tight cursor-pointer"
            >
              Agendar visita privada
            </button>
          </div>
        </div>

        {/* Architectural Telemetry Strip */}
        <div className="mt-16 sm:mt-20 pt-8 border-t border-white/[0.1] grid grid-cols-2 lg:grid-cols-4 gap-y-7 gap-x-8">
          {TELEMETRY.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="tabular font-mono text-2xl sm:text-[26px] font-medium text-[#F5F5F7] tracking-tight">
                {item.value}
                <span className="text-sm text-[#8E8E93] ml-1.5 font-sans font-normal">
                  {item.unit}
                </span>
              </p>
              <p className="text-xs text-[#8E8E93]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
