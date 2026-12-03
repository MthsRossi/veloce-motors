import { useState, useEffect, type FormEvent } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { VEHICLES, type Vehicle } from '../data/vehicles';

interface BookingSectionProps {
  preselectedVehicle: Vehicle | null;
}

export function BookingSection({ preselectedVehicle }: BookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [vehicleId, setVehicleId] = useState(VEHICLES[0].id);
  const [date, setDate] = useState('');
  const [unit, setUnit] = useState('Jardins — Av. Europa, 1480');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedVehicle) {
      setVehicleId(preselectedVehicle.id);
      setSubmitted(false);
    }
  }, [preselectedVehicle]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const selectedModel = VEHICLES.find((v) => v.id === vehicleId);

  return (
    <section
      id="agendamento"
      className="py-24 sm:py-36 border-t border-white/[0.08] bg-[#050507]"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Left editorial info */}
          <div className="lg:col-span-5 space-y-6">
            <p className="type-eyebrow text-[#8E8E93] flex items-center gap-3">
              <span aria-hidden="true" className="w-6 h-[1px] bg-[#C8102E]" />
              Atendimento Privado
            </p>
            <h2 className="type-heading text-3xl sm:text-[42px] font-semibold text-[#F5F5F7]">
              Agende sua visita ao showroom.
            </h2>
            <p className="text-[15px] text-[#A1A1AA] leading-[1.65] max-w-[44ch]">
              Preparamos o automóvel escolhido com antecedência para uma apresentação reservada em nossa boutique nos Jardins, em Alphaville ou em domicílio.
            </p>

            <dl className="pt-6 space-y-5 border-t border-white/[0.08] text-sm">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.18em] text-[#71717A]">
                  Flagship Jardins
                </dt>
                <dd className="text-[#E4E4E7] mt-1">
                  Av. Europa, 1480 — Jardim Europa, São Paulo - SP
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.18em] text-[#71717A]">
                  Horários
                </dt>
                <dd className="tabular text-[#E4E4E7] mt-1">
                  Seg a Sex, 09h às 19h • Sáb, 09h às 15h
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.18em] text-[#71717A]">
                  Concierge Direto
                </dt>
                <dd className="tabular font-mono text-[13px] text-[#E4E4E7] mt-1">
                  +55 (11) 3080-9900 • concierge@velocemotors.com.br
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Form Surface */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#0C0C0F] border border-white/[0.08] p-6 sm:p-10">
              {submitted ? (
                <div className="py-12 text-center space-y-5">
                  <div className="w-12 h-12 mx-auto rounded-full bg-white/[0.06] border border-white/[0.14] flex items-center justify-center text-[#F5F5F7]">
                    <Check className="w-5 h-5" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="type-heading text-2xl font-semibold text-[#F5F5F7]">
                      Solicitação recebida
                    </h3>
                    <p className="text-sm text-[#A1A1AA] max-w-[44ch] mx-auto leading-relaxed">
                      Obrigado, <span className="text-[#F5F5F7] font-medium">{name}</span>. Nosso especialista confirmará sua visita para o{' '}
                      <span className="text-[#F5F5F7] font-medium">
                        {selectedModel ? `${selectedModel.brand} ${selectedModel.model}` : 'veículo selecionado'}
                      </span>{' '}
                      na unidade <span className="text-[#F5F5F7]">{unit}</span>.
                    </p>
                  </div>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="pressable inline-flex items-center gap-2 rounded-full border border-white/[0.14] px-6 py-2.5 text-xs font-medium text-[#F5F5F7] hover:bg-white/[0.06] cursor-pointer"
                  >
                    Novo agendamento
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="booking-name" className="block text-xs text-[#8E8E93] mb-2">
                        Nome completo
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        placeholder="Roberto Almeida"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-xl bg-[#050507] border border-white/[0.1] px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#52525B] focus:outline-none focus:border-white/35 transition-colors duration-150"
                      />
                    </div>
                    <div>
                      <label htmlFor="booking-phone" className="block text-xs text-[#8E8E93] mb-2">
                        WhatsApp ou telefone
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        required
                        placeholder="(11) 99999-9999"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl bg-[#050507] border border-white/[0.1] px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#52525B] focus:outline-none focus:border-white/35 transition-colors duration-150"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="booking-email" className="block text-xs text-[#8E8E93] mb-2">
                        E-mail
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        required
                        placeholder="nome@dominio.com.br"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl bg-[#050507] border border-white/[0.1] px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#52525B] focus:outline-none focus:border-white/35 transition-colors duration-150"
                      />
                    </div>
                    <div>
                      <label htmlFor="booking-date" className="block text-xs text-[#8E8E93] mb-2">
                        Data preferencial
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        required
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full rounded-xl bg-[#050507] border border-white/[0.1] px-4 py-3 text-sm text-[#F5F5F7] focus:outline-none focus:border-white/35 transition-colors duration-150"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="booking-vehicle" className="block text-xs text-[#8E8E93] mb-2">
                        Veículo de interesse
                      </label>
                      <select
                        id="booking-vehicle"
                        value={vehicleId}
                        onChange={(e) => setVehicleId(e.target.value)}
                        className="w-full rounded-xl bg-[#050507] border border-white/[0.1] px-4 py-3 text-sm text-[#F5F5F7] focus:outline-none focus:border-white/35 transition-colors duration-150"
                      >
                        {VEHICLES.map((v) => (
                          <option key={v.id} value={v.id} className="bg-[#0C0C0F]">
                            {v.brand} {v.model} ({v.year})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="booking-unit" className="block text-xs text-[#8E8E93] mb-2">
                        Local da apresentação
                      </label>
                      <select
                        id="booking-unit"
                        value={unit}
                        onChange={(e) => setUnit(e.target.value)}
                        className="w-full rounded-xl bg-[#050507] border border-white/[0.1] px-4 py-3 text-sm text-[#F5F5F7] focus:outline-none focus:border-white/35 transition-colors duration-150"
                      >
                        <option value="Jardins — Av. Europa, 1480" className="bg-[#0C0C0F]">
                          Jardins — Av. Europa, 1480
                        </option>
                        <option value="Alphaville — Al. Rio Negro, 950" className="bg-[#0C0C0F]">
                          Alphaville — Al. Rio Negro, 950
                        </option>
                        <option value="Atendimento em Domicílio (SP)" className="bg-[#0C0C0F]">
                          Atendimento em Domicílio (SP)
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="pressable w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F5F5F7] hover:bg-white text-[#050507] px-7 py-3.5 text-[13px] font-medium cursor-pointer"
                    >
                      Confirmar solicitação de visita
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
