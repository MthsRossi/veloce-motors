import { useState, useMemo, useEffect } from 'react';
import { X, ArrowRight, Check } from 'lucide-react';
import { type Vehicle, formatBRL } from '../data/vehicles';

interface VehicleModalProps {
  vehicle: Vehicle | null;
  onClose: () => void;
  onSchedule: (vehicle: Vehicle) => void;
}

export function VehicleModal({ vehicle, onClose, onSchedule }: VehicleModalProps) {
  const [downPaymentPercent, setDownPaymentPercent] = useState(30);
  const [months, setMonths] = useState(48);

  useEffect(() => {
    if (!vehicle) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [vehicle, onClose]);

  const financing = useMemo(() => {
    if (!vehicle) return null;
    const downPayment = Math.round(vehicle.price * (downPaymentPercent / 100));
    const principal = vehicle.price - downPayment;
    const monthlyRate = 0.0119;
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

  const specs = [
    { label: 'Potência', value: `${vehicle.powerCv} CV` },
    { label: '0–100 km/h', value: vehicle.zeroToHundred },
    { label: 'Vel. Máxima', value: vehicle.topSpeed },
    { label: 'Motorização', value: vehicle.engine },
    { label: 'Transmissão', value: vehicle.transmission },
    { label: 'Tração', value: vehicle.drivetrain },
    { label: 'Exterior', value: vehicle.color },
    { label: 'Interior', value: vehicle.interior },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="vehicle-modal-title"
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="modal-panel relative w-full max-w-5xl max-h-[90svh] overflow-y-auto rounded-3xl bg-[#0C0C0F] border border-white/[0.12] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          aria-label="Fechar detalhes"
          onClick={onClose}
          className="pressable absolute top-5 right-5 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 border border-white/[0.16] backdrop-blur-md text-[#F5F5F7] flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Hero Frame */}
        <div className="relative aspect-[16/8] sm:aspect-[21/9] w-full overflow-hidden bg-[#050507]">
          <img
            src={vehicle.image}
            alt={`${vehicle.brand} ${vehicle.model}`}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0F] via-[#0C0C0F]/35 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 sm:left-10 sm:right-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="type-eyebrow text-[#A1A1AA]">
                {vehicle.brand} • {vehicle.year} •{' '}
                {vehicle.km === 0 ? '0 km' : `${vehicle.km.toLocaleString('pt-BR')} km`}
              </p>
              <h2
                id="vehicle-modal-title"
                className="type-heading text-2xl sm:text-4xl font-semibold text-[#F5F5F7] mt-1.5"
              >
                {vehicle.model}
              </h2>
            </div>
            <div className="sm:text-right">
              <span className="block text-[11px] uppercase tracking-[0.18em] text-[#8E8E93]">
                Valor de venda
              </span>
              <span className="tabular font-mono text-2xl sm:text-[28px] font-medium text-[#F5F5F7]">
                {formatBRL(vehicle.price)}
              </span>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Overview & Technical Sheet */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h3 className="type-eyebrow text-[#8E8E93] mb-3">Sobre o exemplar</h3>
              <p className="text-[15px] text-[#D4D4D8] leading-[1.65] max-w-[60ch]">
                {vehicle.description}
              </p>
            </div>

            <div>
              <h3 className="type-eyebrow text-[#8E8E93] mb-3">Ficha técnica</h3>
              <dl className="grid grid-cols-2 border-t border-white/[0.08]">
                {specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-3.5 pr-4 border-b border-white/[0.08]"
                  >
                    <dt className="text-[11px] text-[#71717A]">{spec.label}</dt>
                    <dd className="tabular text-[13px] font-medium text-[#F5F5F7] mt-1">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h3 className="type-eyebrow text-[#8E8E93] mb-3">Configuração & opcionais</h3>
              <ul className="space-y-2.5">
                {vehicle.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[14px] text-[#D4D4D8]">
                    <Check className="w-4 h-4 text-[#C8102E] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Private Financing Simulator */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#050507] border border-white/[0.08] p-6 space-y-6">
              <div>
                <p className="type-eyebrow text-[#8E8E93]">Private Banking</p>
                <h3 className="type-heading text-lg font-semibold text-[#F5F5F7] mt-1">
                  Simulador de aquisição
                </h3>
                <p className="text-xs text-[#71717A] mt-1">
                  Estimativa referencial • Taxa 1,19% a.m.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-baseline justify-between text-xs">
                  <span className="text-[#8E8E93]">Entrada ({downPaymentPercent}%)</span>
                  <span className="tabular font-mono text-sm font-medium text-[#F5F5F7]">
                    {formatBRL(financing.downPayment)}
                  </span>
                </div>
                <input
                  type="range"
                  aria-label="Percentual de entrada"
                  min={20}
                  max={70}
                  step={5}
                  value={downPaymentPercent}
                  onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                  className="precision-slider"
                />
              </div>

              <div>
                <span className="text-xs text-[#8E8E93] block mb-2.5">Prazo</span>
                <div className="grid grid-cols-4 gap-2">
                  {[24, 36, 48, 60].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMonths(m)}
                      className={`pressable py-2 rounded-lg text-xs font-mono tabular cursor-pointer ${
                        months === m
                          ? 'bg-[#F5F5F7] text-[#050507] font-semibold'
                          : 'bg-white/[0.04] text-[#A1A1AA] hover:text-white border border-white/[0.08]'
                      }`}
                    >
                      {m}x
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-white/[0.08]">
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#71717A]">
                  Parcela estimada ({months}x)
                </span>
                <p className="tabular font-mono text-[26px] font-medium text-[#F5F5F7] mt-1">
                  {formatBRL(financing.installment)}
                  <span className="text-xs font-sans font-normal text-[#71717A] ml-1">/mês</span>
                </p>
                <p className="text-[12px] text-[#71717A] leading-relaxed mt-2">
                  Avaliamos seu esportivo ou blindado como parte do pagamento com liquidez imediata.
                </p>
              </div>

              <button
                onClick={() => onSchedule(vehicle)}
                className="pressable w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F5F5F7] hover:bg-white text-[#050507] px-6 py-3.5 text-[13px] font-medium cursor-pointer"
              >
                Solicitar proposta ou visita
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
