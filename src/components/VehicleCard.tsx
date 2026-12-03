import { ArrowUpRight } from 'lucide-react';
import { type Vehicle, formatBRL } from '../data/vehicles';

interface VehicleCardProps {
  vehicle: Vehicle;
  onSelect: (vehicle: Vehicle) => void;
}

export function VehicleCard({ vehicle, onSelect }: VehicleCardProps) {
  return (
    <article
      onClick={() => onSelect(vehicle)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(vehicle);
        }
      }}
      className="vehicle-card pressable group flex flex-col rounded-2xl bg-[#0C0C0F] border border-white/[0.08] p-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
    >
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
      <div className="flex flex-col flex-1 px-3.5 pt-4 pb-3">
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
    </article>
  );
}
