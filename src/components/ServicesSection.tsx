import { Shield, Plane, Wrench, Award, Check } from 'lucide-react';

const SERVICES = [
  {
    icon: Shield,
    title: 'Blindagem Bespoke III-A',
    description:
      'Parceria exclusiva com as blindadoras mais premiadas do país, utilizando mantas de aramida ultraleve e vidros AGP B33 sem comprometer a dinâmica.',
  },
  {
    icon: Plane,
    title: 'Importação Direta Sob Encomenda',
    description:
      'Localizamos, inspecionamos e trazemos exemplares raros da Europa e dos EUA com desembaraço completo, homologação e garantia técnica.',
  },
  {
    icon: Award,
    title: 'Consignação Confidencial',
    description:
      'Venda seu esportivo ou colecionável com máxima discrição, produção fotográfica em estúdio próprio e acesso direto à nossa carteira de colecionadores.',
  },
  {
    icon: Wrench,
    title: 'Estética & Detailing de Museu',
    description:
      'Aplicação de PPF Full Body autorregenerativo, vitrificação cerâmica e manutenção preventiva com ferramental oficial de fábrica.',
  },
];

export function ServicesSection() {
  return (
    <>
      {/* Experience Split Banner */}
      <section id="experiencia" className="py-20 sm:py-28 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden border border-white/10 aspect-[16/11]">
              <img
                src="/images/car-gt-coupe.jpg"
                alt="Showroom Veloce Motors Jardins"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#09090B]/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl bg-[#09090B]/80 backdrop-blur-md border border-white/10 px-5 py-3.5">
                <div>
                  <p className="text-xs uppercase tracking-wider text-zinc-400">
                    Laudo Veloce Certified
                  </p>
                  <p className="text-sm font-semibold text-white">
                    180 pontos de telemetria e pintura original
                  </p>
                </div>
                <span className="font-mono text-lg font-bold text-[#E11D48]">100%</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E11D48]">
              A Experiência Veloce
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
              Mais que uma concessionária. Um clube de engenharia.
            </h2>
            <p className="text-zinc-400 text-base leading-relaxed">
              Cada automóvel em nosso showroom nos Jardins passa por perícia cautelar completa, leitura de módulos eletrônicos, medição micrométrica de pintura e validação documental antes de receber o selo Veloce Certified.
            </p>
            <ul className="space-y-3 pt-2">
              {[
                'Atendimento privado com hora marcada no Showroom Jardins',
                'Transporte fechado em caminhão baú climatizado para todo o Brasil',
                'Avaliação justa e transparente do seu seminovo premium na troca',
                'Consultoria de seguro, emplacamento e despachante concierge',
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-zinc-200">
                  <span className="w-5 h-5 rounded-full bg-[#E11D48]/15 border border-[#E11D48]/40 flex items-center justify-center text-[#E11D48] shrink-0">
                    <Check className="w-3 h-3" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="servicos" className="py-20 sm:py-28 bg-[#0D0D10] border-y border-white/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="max-w-2xl mb-14">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E11D48]">
              Serviços Concierge
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-white mt-3">
              Soluções completas para colecionadores exigentes.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="rounded-2xl bg-[#111114] border border-white/10 p-6 hover:border-[#E11D48]/50 transition-colors flex flex-col"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#E11D48]/12 border border-[#E11D48]/30 flex items-center justify-center text-[#E11D48] mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">{service.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mt-3 flex-1">
                    {service.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
