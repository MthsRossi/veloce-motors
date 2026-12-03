import { ArrowUpRight, Gauge, Timer, Calendar } from 'lucide-react';
import { type Vehicle, formatBRL } from '../data/vehicles';

interface VehicleCardProps {
  vehicle: Vehicle;
  onSelect: (vehicle: Vehicle) => void;
}

export function VehicleCard({ vehicle, onSelect }: VehicleCardProps) {
  return (
    <article
      onClick={() => onSelect(vehicle)}
      className="group relative flex flex-col rounded-2xl bg-[#111114] border border-white/10 overflow-hidden hover:border-[#E11D48]/60 transition-all duration-300 hover:-translate-y-1 cursor-pointer shadow-lg shadow-black/40"
    >
      {/* Image container */}
      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-950">
        <img
          src={vehicle.image}
          alt={`${vehicle.brand} ${vehicle.model}`}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111114] via-transparent to-black/30" />

        {/* Badges */}
        <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
          {vehicle.badges.map((badge) => (
            <span
              key={badge}
              className="px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide uppercase bg-[#09090B]/80 backdrop-blur-md text-zinc-100 border border-white/15"
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Category pill */}
        <span className="absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider bg-[#E11D48]/90 text-white">
          {vehicle.category}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E11D48]">
              {vehicle.brand}
            </p>
            <h3 className="font-display text-xl font-bold text-white mt-1 group-hover:text-zinc-100">
              {vehicle.model}
            </h3>
            <p className="text-xs text-zinc-400 mt-1 line-clamp-1">{vehicle.subtitle}</p>
          </div>
          <div className="w-9 h-9 shrink-0 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-zinc-300 group-hover:bg-[#E11D48] group-hover:border-[#E11D48] group-hover:text-white transition-all">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>

        {/* Telemetry Grid */}
        <div className="mt-5 grid grid-cols-3 gap-2.5 py-3.5 border-y border-white/8">
          <div className="flex flex-col">
            <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400">
              <Gauge className="w-3.5 h-3.5 text-[#E11D48]" />
              Potência
            </span>
            <span className="font-mono text-sm font-semibold text-white mt-0.5">
              {vehicle.powerCv} CV
            </span>
          </div>

          <div className="flex flex-col">
            <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400">
              <Timer className="w-3.5 h-3.5 text-[#E11D48]" />
              0–100 km/h
            </span>
            <span className="font-mono text-sm font-semibold text-white mt-0.5">
              {vehicle.zeroToHundred}
            </span>
          </div>

          <div className="flex flex-col">
            <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400">
              <Calendar className="w-3.5 h-3.5 text-[#E11D48]" />
              Ano / Km
            </span>
            <span className="font-mono text-sm font-semibold text-white mt-0.5">
              {vehicle.year} • {vehicle.km === 0 ? '0 km' : `${vehicle.km.toLocaleString('pt-BR')} km`}
            </span>
          </div>
        </div>

        {/* Price & Action */}
        <div className="mt-5 flex items-end justify-between">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-zinc-400 block">
              Investimento
            </span>
            <span className="font-mono text-xl font-bold text-white">
              {formatBRL(vehicle.price)}
            </span>
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-300 group-hover:text-[#E11D48] transition-colors">
            Ver detalhes →
          </span>
        </div>
      </div>
    </article>
  );
}
