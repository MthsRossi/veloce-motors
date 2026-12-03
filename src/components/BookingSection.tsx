import { useState, useEffect, type FormEvent } from 'react';
import { Calendar, MapPin, Phone, Clock, CheckCircle2, Send } from 'lucide-react';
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

  return (
    <section id="agendamento" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Info column */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E11D48]">
              Atendimento Privado
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
              Agende seu Test Drive ou visita ao Showroom.
            </h2>
            <p className="text-zinc-400 leading-relaxed">
              Nosso time de especialistas prepara o veículo escolhido com antecedência para uma apresentação reservada em nossa boutique nos Jardins ou em Alphaville.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#E11D48]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Showroom Flagship — Jardins</p>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Av. Europa, 1480 — Jardim Europa, São Paulo - SP
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#E11D48]">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Horário de Funcionamento</p>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    Seg a Sex: 09h às 19h • Sábados: 09h às 15h
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#E11D48]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">Concierge Direto</p>
                  <p className="text-xs text-zinc-400 mt-0.5 font-mono">
                    +55 (11) 3080-9900 • concierge@velocemotors.com.br
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Form column */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-[#111114] border border-white/10 p-6 sm:p-8 shadow-2xl">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white">
                    Agendamento Solicitado com Sucesso!
                  </h3>
                  <p className="text-sm text-zinc-400 max-w-md mx-auto">
                    Obrigado, <span className="text-white font-medium">{name || 'cliente'}</span>. Nosso concierge entrará em contato em até 15 minutos para confirmar sua experiência na unidade{' '}
                    <span className="text-white font-medium">{unit}</span>.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-zinc-200 hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    Fazer novo agendamento
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                        Nome Completo
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: Roberto Almeida"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-xl bg-[#09090B] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#E11D48] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                        WhatsApp / Telefone
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="(11) 99999-9999"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl bg-[#09090B] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#E11D48] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                        E-mail
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="seu@email.com.br"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl bg-[#09090B] border border-white/10 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#E11D48] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                        Data Preferencial
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          required
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full rounded-xl bg-[#09090B] border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E11D48] transition-colors"
                        />
                        <Calendar className="w-4 h-4 text-zinc-500 pointer-events-none absolute right-3.5 top-3.5 hidden" />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                        Veículo de Interesse
                      </label>
                      <select
                        value={vehicleId}
                        onChange={(e) => setVehicleId(e.target.value)}
                        className="w-full rounded-xl bg-[#09090B] border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E11D48] transition-colors"
                      >
                        {VEHICLES.map((v) => (
                          <option key={v.id} value={v.id} className="bg-[#09090B]">
                            {v.brand} {v.model} ({v.year})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-zinc-400 mb-1.5">
                        Unidade de Atendimento
                      </label>
                      <select
                        value={unit}
                        onChange={(e) => setUnit(e.target.value)}
                        className="w-full rounded-xl bg-[#09090B] border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E11D48] transition-colors"
                      >
                        <option value="Jardins — Av. Europa, 1480" className="bg-[#09090B]">
                          Jardins — Av. Europa, 1480
                        </option>
                        <option value="Alphaville — Al. Rio Negro, 950" className="bg-[#09090B]">
                          Alphaville — Al. Rio Negro, 950
                        </option>
                        <option value="Atendimento em Domicílio (SP)" className="bg-[#09090B]">
                          Atendimento em Domicílio (SP)
                        </option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-[#E11D48] hover:bg-[#BE123C] text-white px-7 py-4 text-sm font-semibold uppercase tracking-wider shadow-[0_0_28px_rgba(225,29,72,0.35)] transition-all cursor-pointer"
                  >
                    Confirmar Solicitação VIP
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
