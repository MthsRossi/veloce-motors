import { motion } from 'motion/react';

const SERVICES = [
  {
    index: '01',
    title: 'Blindagem Bespoke III-A',
    description:
      'Execução com as blindadoras mais premiadas do país, utilizando mantas de aramida ultraleve e vidros AGP B33 para preservar a dinâmica original do chassi.',
  },
  {
    index: '02',
    title: 'Importação Direta Sob Encomenda',
    description:
      'Curadoria e inspeção presencial de exemplares raros na Europa e Estados Unidos, com logística aérea ou marítima, desembaraço e homologação integral.',
  },
  {
    index: '03',
    title: 'Consignação Confidencial',
    description:
      'Negociação reservada do seu esportivo ou colecionável, com produção fotográfica em estúdio próprio e apresentação direta à nossa base de colecionadores.',
  },
  {
    index: '04',
    title: 'Estética & Preservação de Museu',
    description:
      'Aplicação de PPF Full Body autorregenerativo, vitrificação cerâmica e manutenção preventiva com ferramental e diagnósticos homologados de fábrica.',
  },
];

const PILLARS = [
  {
    label: 'Perícia Cautelar 180 Pontos',
    detail: 'Leitura completa de módulos eletrônicos, histórico de revisões e medição micrométrica de pintura.',
  },
  {
    label: 'Logística Climatizada',
    detail: 'Transporte fechado em caminhão baú dedicado com seguro integral para qualquer capital do país.',
  },
  {
    label: 'Atendimento por Hora Marcada',
    detail: 'Showroom reservado nos Jardins e em Alphaville com consultores especializados em cada montadora.',
  },
];

export function ServicesSection() {
  return (
    <>
      {/* Editorial Manifesto Band */}
      <section
        id="manifesto"
        className="py-24 sm:py-36 border-t border-white/[0.08] bg-[#050507]"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-6">
              <p className="type-eyebrow text-[#8E8E93] flex items-center gap-3">
                <span aria-hidden="true" className="w-6 h-[1px] bg-[#C8102E]" />
                Manifesto Veloce
              </p>
              <h2 className="type-heading text-3xl sm:text-[44px] font-semibold text-[#F5F5F7]">
                Precisão técnica acima do espetáculo.
              </h2>
              <p className="text-[15px] text-[#A1A1AA] leading-[1.65] max-w-[46ch]">
                Cada automóvel que entra em nossa boutique nos Jardins é escolhido pela raridade da configuração, integridade mecânica e procedência comprovada — nunca apenas pelo emblema no capô.
              </p>

              <div className="pt-6 space-y-6 border-t border-white/[0.08]">
                {PILLARS.map((pillar) => (
                  <div key={pillar.label}>
                    <h3 className="text-[14px] font-medium text-[#F5F5F7]">{pillar.label}</h3>
                    <p className="text-[13px] text-[#8E8E93] leading-relaxed mt-1 max-w-[46ch]">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl overflow-hidden border border-white/[0.08] bg-[#0C0C0F] p-2.5">
                {/* Architectural clip-path reveal on first view (Emil Kowalski clip-path technique) */}
                <motion.div
                  initial={{ clipPath: 'inset(0 0 100% 0)', scale: 1.04 }}
                  whileInView={{ clipPath: 'inset(0 0 0% 0)', scale: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.9, ease: [0.77, 0, 0.175, 1] }}
                  className="relative aspect-[16/10] rounded-xl overflow-hidden bg-[#050507]"
                >
                  <img
                    src="/images/car-gt-coupe.jpg"
                    alt="Porsche 911 GT3 RS no showroom arquitetônico Veloce Motors"
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                </motion.div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 pt-4 pb-2 text-xs">
                  <span className="text-[#D4D4D8] font-medium">
                    Showroom Flagship • Av. Europa, 1480
                  </span>
                  <span className="tabular font-mono text-[#71717A]">
                    LAUDO CERTIFICADO • 180 PONTOS
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Hairline Services Grid */}
      <section
        id="servicos"
        className="py-24 sm:py-32 border-t border-white/[0.08] bg-[#08080B]"
      >
        <div className="mx-auto max-w-7xl px-6 sm:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <p className="type-eyebrow text-[#8E8E93] mb-3">Serviços Concierge</p>
              <h2 className="type-heading text-3xl sm:text-[42px] font-semibold text-[#F5F5F7] max-w-xl">
                Acompanhamento integral do primeiro contato à entrega.
              </h2>
            </div>
            <p className="text-[14px] text-[#8E8E93] max-w-[38ch] leading-relaxed">
              Estrutura dedicada para colecionadores, blindagem sob medida e gestão patrimonial de veículos especiais.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-white/[0.08]">
            {SERVICES.map((service, idx) => (
              <div
                key={service.index}
                className={`group py-8 sm:py-10 lg:pr-8 border-b border-white/[0.08] transition-colors duration-200 hover:bg-white/[0.02] ${
                  idx > 0 ? 'lg:pl-8 lg:border-l lg:border-l-white/[0.08]' : ''
                }`}
              >
                <span className="tabular font-mono text-xs text-[#C8102E] font-medium">
                  {service.index}
                </span>
                <h3 className="type-heading text-[18px] font-semibold text-[#F5F5F7] mt-5">
                  {service.title}
                </h3>
                <p className="text-[13.5px] text-[#8E8E93] leading-[1.65] mt-3">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
