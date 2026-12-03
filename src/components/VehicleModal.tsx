import { useState, useMemo } from 'react';
import { X, CheckCircle2, Calculator, Gauge, Timer, Cpu, Compass, Palette, ArrowRight } from 'lucide-react';
import { type Vehicle, formatBRL } from '../data/vehicles';

interface VehicleModalProps {
  vehicle: Vehicle | null;
  onClose: () => void;
  onSchedule: (vehicle: Vehicle) => void;
}

export function VehicleModal({ vehicle, onClose, onSchedule }: VehicleModalProps) {
  const [downPaymentPercent, setDownPaymentPercent] = useState(30);
  const [months, setMonths] = useState(48);

  const financing = useMemo(() => {
    if (!vehicle) return null;
    const downPayment = Math.round(vehicle.price * (downPaymentPercent / 100));
    const principal = vehicle.price - downPayment;
    const monthlyRate = 0.0119; // 1.19% a.m. taxa VIP estimada
    const installment =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);

    return {
      downPayment,
      principal,
      installment: Math.round(installment),
    };
  }, [vehicle, downPaymentPercent, months]);

  if (!vehicle || !financing) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#111114] border border-white/15 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          aria-label="Fechar detalhes"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-[#E11D48] text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Hero Image */}
        <div className="relative aspect-[16/8] sm:aspect-[21/9] w-full overflow-hidden bg-zinc-950">
          <img
            src={vehicle.image}
            alt={`${vehicle.brand} ${vehicle.model}`}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111114] via-[#111114]/30 to-transparent" />
          <div className="absolute bottom-5 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E11D48]">
                {vehicle.brand} • {vehicle.year}
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-white mt-1">
                {vehicle.model}
              </h2>
              <p className="text-sm text-zinc-300 mt-1">{vehicle.subtitle}</p>
            </div>
            <div className="sm:text-right">
              <span className="text-[11px] uppercase tracking-wider text-zinc-400 block">
                Valor de Venda
              </span>
              <span className="font-mono text-2xl sm:text-3xl font-bold text-white">
                {formatBRL(vehicle.price)}
              </span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Specs & Highlights */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400 mb-2">
                Sobre o Exemplar
              </h3>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                {vehicle.description}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="rounded-xl bg-[#09090B] border border-white/8 p-3.5">
                <Gauge className="w-4 h-4 text-[#E11D48] mb-1.5" />
                <p className="text-[11px] text-zinc-400">Potência</p>
                <p className="font-mono text-sm font-semibold text-white">{vehicle.powerCv} CV</p>
              </div>
              <div className="rounded-xl bg-[#09090B] border border-white/8 p-3.5">
                <Timer className="w-4 h-4 text-[#E11D48] mb-1.5" />
                <p className="text-[11px] text-zinc-400">0–100 km/h</p>
                <p className="font-mono text-sm font-semibold text-white">{vehicle.zeroToHundred}</p>
              </div>
              <div className="rounded-xl bg-[#09090B] border border-white/8 p-3.5">
                <Compass className="w-4 h-4 text-[#E11D48] mb-1.5" />
                <p className="text-[11px] text-zinc-400">Vel. Máxima</p>
                <p className="font-mono text-sm font-semibold text-white">{vehicle.topSpeed}</p>
              </div>
              <div className="rounded-xl bg-[#09090B] border border-white/8 p-3.5">
                <Cpu className="w-4 h-4 text-[#E11D48] mb-1.5" />
                <p className="text-[11px] text-zinc-400">Motorização</p>
                <p className="text-xs font-semibold text-white mt-0.5">{vehicle.engine}</p>
              </div>
              <div className="rounded-xl bg-[#09090B] border border-white/8 p-3.5">
                <Palette className="w-4 h-4 text-[#E11D48] mb-1.5" />
                <p className="text-[11px] text-zinc-400">Exterior</p>
                <p className="text-xs font-semibold text-white mt-0.5">{vehicle.color}</p>
              </div>
              <div className="rounded-xl bg-[#09090B] border border-white/8 p-3.5">
                <Palette className="w-4 h-4 text-[#E11D48] mb-1.5" />
                <p className="text-[11px] text-zinc-400">Interior</p>
                <p className="text-xs font-semibold text-white mt-0.5">{vehicle.interior}</p>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400 mb-3">
                Destaques & Opcionais
              </h3>
              <ul className="space-y-2.5">
                {vehicle.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                    <CheckCircle2 className="w-4 h-4 text-[#E11D48] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Financing Simulator */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#09090B] border border-white/10 p-5 sm:p-6 space-y-5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-[#E11D48]/15 border border-[#E11D48]/30 flex items-center justify-center text-[#E11D48]">
                  <Calculator className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    Simulador Private
                  </h3>
                  <p className="text-xs text-zinc-400">Estimativa personalizada (1,19% a.m.)</p>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-zinc-400">Entrada ({downPaymentPercent}%)</span>
                  <span className="font-mono font-semibold text-white">
                    {formatBRL(financing.downPayment)}
                  </span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={70}
                  step={5}
                  value={downPaymentPercent}
                  onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                  className="w-full accent-[#E11D48] cursor-pointer"
                />
              </div>

              <div>
                <span className="text-xs text-zinc-400 block mb-2">Prazo de Financiamento</span>
                <div className="grid grid-cols-4 gap-2">
                  {[24, 36, 48, 60].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMonths(m)}
                      className={`py-2 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
                        months === m
                          ? 'bg-[#E11D48] text-white'
                          : 'bg-white/5 text-zinc-300 hover:bg-white/10 border border-white/10'
                      }`}
                    >
                      {m}x
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-[#111114] border border-white/10 p-4">
                <p className="text-[11px] uppercase tracking-wider text-zinc-400">
                  Parcela Estimada ({months}x)
                </p>
                <p className="font-mono text-2xl font-bold text-white mt-1">
                  {formatBRL(financing.installment)}
                  <span className="text-xs font-normal text-zinc-400"> /mês</span>
                </p>
                <p className="text-[11px] text-zinc-500 mt-2">
                  Aceitamos seu veículo esportivo ou blindado na troca mediante avaliação presencial.
                </p>
              </div>

              <button
                onClick={() => onSchedule(vehicle)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#E11D48] hover:bg-[#BE123C] text-white px-6 py-3.5 text-sm font-semibold uppercase tracking-wider transition-all cursor-pointer shadow-[0_0_24px_rgba(225,29,72,0.35)]"
              >
                Agendar Test Drive / Proposta
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
