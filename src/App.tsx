import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { motion } from 'motion/react';
import { VEHICLES, type Vehicle, type VehicleCategory } from './data/vehicles';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { VehicleCard } from './components/VehicleCard';
import { VehicleModal } from './components/VehicleModal';
import { ServicesSection } from './components/ServicesSection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { CursorSpotlight } from './components/CursorSpotlight';

const CATEGORIES: VehicleCategory[] = [
  'Todos',
  'Supercars',
  'GT Coupé',
  'SUVs de Luxo',
  'Elétricos GT',
];

type SortOption = 'featured' | 'price-desc' | 'price-asc' | 'power-desc';

const pluralRules = new Intl.PluralRules('pt-BR');
function formatCount(count: number): string {
  const form = pluralRules.select(count);
  return form === 'one' ? `${count} exemplar disponível` : `${count} exemplares disponíveis`;
}

export function App() {
  const [category, setCategory] = useState<VehicleCategory>('Todos');
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [bookingVehicle, setBookingVehicle] = useState<Vehicle | null>(null);

  const filteredVehicles = useMemo(() => {
    const query = search.trim().toLowerCase();
    const list = VEHICLES.filter((v) => {
      const matchesCat = category === 'Todos' || v.category === category;
      const matchesQuery =
        !query ||
        `${v.brand} ${v.model} ${v.subtitle} ${v.engine} ${v.color}`
          .toLowerCase()
          .includes(query);
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'power-desc') return [...list].sort((a, b) => b.powerCv - a.powerCv);
    return list;
  }, [category, search, sortBy]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScheduleFromModal = (vehicle: Vehicle) => {
    setSelectedVehicle(null);
    setBookingVehicle(vehicle);
    requestAnimationFrame(() => scrollToSection('agendamento'));
  };

  return (
    <div className="min-h-screen bg-[#050507] text-[#F5F5F7]">
      <CursorSpotlight />
      <Navbar onOpenBooking={() => scrollToSection('agendamento')} />

      <main>
        <Hero
          onExplore={() => scrollToSection('acervo')}
          onBook={() => scrollToSection('agendamento')}
        />

        {/* Showroom Catalog */}
        <section id="acervo" className="py-24 sm:py-36">
          <div className="mx-auto max-w-7xl px-6 sm:px-10">
            {/* Header Row */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/[0.08]">
              <div>
                <p className="type-eyebrow text-[#8E8E93] flex items-center gap-3 mb-3">
                  <span aria-hidden="true" className="w-6 h-[1px] bg-[#C8102E]" />
                  Acervo Atual
                </p>
                <h2 className="type-heading text-3xl sm:text-[44px] font-semibold text-[#F5F5F7]">
                  Coleção selecionada
                </h2>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
                <div className="relative flex-1 sm:w-72">
                  <Search className="w-4 h-4 text-[#71717A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Buscar marca, modelo ou motor..."
                    className="w-full rounded-full bg-[#0C0C0F] border border-white/[0.1] pl-10 pr-4 py-2.5 text-[13px] text-[#F5F5F7] placeholder:text-[#52525B] focus:outline-none focus:border-white/30 transition-colors duration-150"
                  />
                </div>

                <select
                  aria-label="Ordenar veículos"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="rounded-full bg-[#0C0C0F] border border-white/[0.1] px-4 py-2.5 text-[13px] text-[#D4D4D8] focus:outline-none focus:border-white/30 transition-colors duration-150 cursor-pointer"
                >
                  <option value="featured" className="bg-[#0C0C0F]">Ordenar: Destaques</option>
                  <option value="power-desc" className="bg-[#0C0C0F]">Maior potência</option>
                  <option value="price-desc" className="bg-[#0C0C0F]">Maior valor</option>
                  <option value="price-asc" className="bg-[#0C0C0F]">Menor valor</option>
                </select>
              </div>
            </div>

            {/* Spring-Animated Filter Bar + Tabular Count */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-7">
              <div
                className="flex flex-wrap gap-1.5 p-1 rounded-full bg-[#0C0C0F] border border-white/[0.08] w-fit"
                role="tablist"
                aria-label="Categorias de veículos"
              >
                {CATEGORIES.map((cat) => {
                  const active = category === cat;
                  return (
                    <button
                      key={cat}
                      role="tab"
                      aria-selected={active}
                      onClick={() => setCategory(cat)}
                      className={`relative px-4 py-2 rounded-full text-[12px] font-medium cursor-pointer transition-colors duration-150 ${
                        active ? 'text-[#050507]' : 'text-[#8E8E93] hover:text-[#F5F5F7]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="active-category-pill"
                          transition={{ type: 'spring', bounce: 0.15, duration: 0.42 }}
                          className="absolute inset-0 rounded-full bg-[#F5F5F7]"
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </button>
                  );
                })}
              </div>

              <span className="tabular text-xs text-[#71717A]">
                {formatCount(filteredVehicles.length)}
              </span>
            </div>

            {/* Catalog Grid */}
            {filteredVehicles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredVehicles.map((vehicle) => (
                  <VehicleCard
                    key={vehicle.id}
                    vehicle={vehicle}
                    onSelect={setSelectedVehicle}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl bg-[#0C0C0F] border border-white/[0.08] py-16 px-6 text-center">
                <p className="type-heading text-xl font-medium text-[#F5F5F7]">
                  Nenhum exemplar encontrado para essa busca.
                </p>
                <p className="text-sm text-[#8E8E93] mt-2">
                  Limpe os filtros ou solicite uma busca personalizada ao nosso concierge.
                </p>
                <button
                  onClick={() => {
                    setCategory('Todos');
                    setSearch('');
                  }}
                  className="pressable mt-6 rounded-full bg-[#F5F5F7] text-[#050507] px-5 py-2.5 text-xs font-medium cursor-pointer"
                >
                  Limpar filtros
                </button>
              </div>
            )}
          </div>
        </section>

        <ServicesSection />
        <BookingSection preselectedVehicle={bookingVehicle} />
      </main>

      <Footer />

      <VehicleModal
        vehicle={selectedVehicle}
        onClose={() => setSelectedVehicle(null)}
        onSchedule={handleScheduleFromModal}
      />
    </div>
  );
}

export default App;
