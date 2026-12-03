import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { AntigravityField } from './AntigravityField';
import { MagneticButton } from './MagneticButton';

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
  const sectionRef = useRef<HTMLElement | null>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  // Silky spring-damped parallax on the studio photograph
  const bgX = useSpring(rawX, { stiffness: 75, damping: 22, mass: 0.8 });
  const bgY = useSpring(rawY, { stiffness: 75, damping: 22, mass: 0.8 });

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(nx * -24);
    rawY.set(ny * -16);
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-[100svh] flex flex-col justify-end pt-32 pb-12 sm:pb-16 overflow-hidden bg-[#050507]"
    >
      {/* Full-bleed Studio Photography with Spring Parallax */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <motion.div
          style={{ x: bgX, y: bgY, scale: 1.06 }}
          className="w-full h-full"
        >
          <img
            src="/images/hero-supercar.jpg"
            alt="Ferrari 812 Competizione em estúdio escuro da Veloce Motors"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
        <div className="absolute inset-0 hero-scrim-horizontal" />
        <div className="absolute inset-0 hero-scrim-vertical" />
      </div>

      {/* Antigravity Interactive Aerodynamic Particle Field */}
      <AntigravityField />

      {/* Editorial Foreground */}
      <div className="relative z-10 mx-auto max-w-7xl w-full px-6 sm:px-10">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            className="type-eyebrow text-[#A1A1AA] flex items-center gap-3 mb-6"
          >
            <span aria-hidden="true" className="w-6 h-[1px] bg-[#C8102E]" />
            Showroom Privado • Av. Europa, Jardins
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: [0.23, 1, 0.32, 1] }}
            className="type-display text-[clamp(2.75rem,6.4vw,5.4rem)] font-semibold text-[#F5F5F7]"
          >
            Engenharia pura.
            <br />
            <span className="text-[#8E8E93]">Curadoria absoluta.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.13, ease: [0.23, 1, 0.32, 1] }}
            className="mt-7 text-[15px] sm:text-[17px] text-[#A1A1AA] leading-[1.6] max-w-[48ch]"
          >
            Uma coleção privada de superesportivos, GTs, elétricos de altíssima performance e SUVs blindados — cada exemplar validado em 180 pontos técnicos antes de integrar o acervo.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="mt-10 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton
              onClick={onExplore}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#F5F5F7] hover:bg-white text-[#050507] px-7 py-3.5 text-[13px] font-medium tracking-tight cursor-pointer transition-colors duration-150"
            >
              Explorar acervo
              <ArrowRight className="w-4 h-4 stroke-[2]" />
            </MagneticButton>
            <MagneticButton
              onClick={onBook}
              strength={0.22}
              className="inline-flex items-center gap-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.14] backdrop-blur-md text-[#F5F5F7] px-7 py-3.5 text-[13px] font-medium tracking-tight cursor-pointer transition-colors duration-150"
            >
              Agendar visita privada
            </MagneticButton>
          </motion.div>
        </div>

        {/* Architectural Telemetry Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.26, ease: [0.23, 1, 0.32, 1] }}
          className="mt-16 sm:mt-20 pt-8 border-t border-white/[0.1] grid grid-cols-2 lg:grid-cols-4 gap-y-7 gap-x-8"
        >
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
        </motion.div>
      </div>
    </section>
  );
}
