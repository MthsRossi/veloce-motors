import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';
import { type Vehicle, formatBRL } from '../data/vehicles';

interface VehicleCardProps {
  vehicle: Vehicle;
  onSelect: (vehicle: Vehicle) => void;
}

export function VehicleCard({ vehicle, onSelect }: VehicleCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const glowOpacity = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 22, mass: 0.4 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 22, mass: 0.4 });
  const smoothGlowOpacity = useSpring(glowOpacity, { stiffness: 200, damping: 24 });

  const specularBg = useMotionTemplate`radial-gradient(380px circle at ${glowX}% ${glowY}%, rgba(255, 255, 255, 0.11), rgba(200, 16, 46, 0.06) 35%, transparent 70%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * 9);
    rawRotateX.set((0.5 - py) * 7);
    glowX.set(px * 100);
    glowY.set(py * 100);
    glowOpacity.set(1);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    glowOpacity.set(0);
  };

  return (
    <div style={{ perspective: 1100 }}>
      <motion.article
        ref={cardRef}
        onClick={() => onSelect(vehicle)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        whileTap={{ scale: 0.985 }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(vehicle);
          }
        }}
        className="vehicle-card relative group flex flex-col rounded-2xl bg-[#0C0C0F] border border-white/[0.08] p-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 overflow-hidden"
      >
        {/* Dynamic specular glare sweeping with pointer */}
        <motion.div
          aria-hidden="true"
          style={{ background: specularBg, opacity: smoothGlowOpacity }}
          className="pointer-events-none absolute inset-0 z-10 rounded-2xl"
        />

        {/* Concentric inner radius: outer 16px (rounded-2xl) - padding 10px ≈ 12px (rounded-xl) */}
        <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#050507]">
          <img
            src={vehicle.image}
            alt={`${vehicle.brand} ${vehicle.model}`}
            loading="lazy"
            className="vehicle-card-image w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Editorial Metadata */}
        <div className="relative z-20 flex flex-col flex-1 px-3.5 pt-4 pb-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#8E8E93]">
                <span className="text-[#D4D4D8] font-medium">{vehicle.brand}</span>
                <span aria-hidden="true" className="text-white/20">/</span>
                <span className="tabular">{vehicle.year}</span>
              </div>
              <h3 className="type-heading text-[19px] font-semibold text-[#F5F5F7] mt-1.5 truncate">
                {vehicle.model}
              </h3>
              <p className="text-[13px] text-[#8E8E93] mt-1 line-clamp-1">{vehicle.subtitle}</p>
            </div>

            <span
              aria-hidden="true"
              className="w-8 h-8 shrink-0 rounded-full border border-white/[0.1] flex items-center justify-center text-[#A1A1AA] group-hover:text-[#050507] group-hover:bg-[#F5F5F7] group-hover:border-[#F5F5F7] transition-[background-color,color,border-color] duration-150"
            >
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>

          {/* Hairline Telemetry Row */}
          <div className="mt-5 pt-4 border-t border-white/[0.07] grid grid-cols-3 gap-3">
            <div>
              <span className="block text-[11px] text-[#71717A]">Potência</span>
              <span className="tabular font-mono text-[13px] font-medium text-[#E4E4E7] mt-0.5 block">
                {vehicle.powerCv} CV
              </span>
            </div>
            <div>
              <span className="block text-[11px] text-[#71717A]">0–100 km/h</span>
              <span className="tabular font-mono text-[13px] font-medium text-[#E4E4E7] mt-0.5 block">
                {vehicle.zeroToHundred}
              </span>
            </div>
            <div>
              <span className="block text-[11px] text-[#71717A]">Quilometragem</span>
              <span className="tabular font-mono text-[13px] font-medium text-[#E4E4E7] mt-0.5 block">
                {vehicle.km === 0 ? '0 km' : `${vehicle.km.toLocaleString('pt-BR')} km`}
              </span>
            </div>
          </div>

          {/* Price Footer */}
          <div className="mt-5 pt-4 border-t border-white/[0.07] flex items-baseline justify-between gap-2">
            <span className="tabular font-mono text-[17px] font-medium text-[#F5F5F7]">
              {formatBRL(vehicle.price)}
            </span>
            <span className="text-[11px] tracking-wide uppercase text-[#8E8E93]">
              {vehicle.badges[0]}
            </span>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
