import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { VEHICLES, type Vehicle, type VehicleCategory } from './data/vehicles';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { VehicleCard } from './components/VehicleCard';
import { VehicleModal } from './components/VehicleModal';
import { ServicesSection } from './components/ServicesSection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';

const CATEGORIES: VehicleCategory[] = [
  'Todos',
  'Supercars',
  'GT Coupé',
  'SUVs de Luxo',
  'Elétricos GT',
];

type SortOption = 'featured' | 'price-desc' | 'price-asc' | 'power-desc';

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
    setTimeout(() => scrollToSection('agendamento'), 120);
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F5F5F7]">
      <Navbar onOpenBooking={() => scrollToSection('agendamento')} />

      <main>
        <Hero
          onExplore={() => scrollToSection('acervo')}
          onBook={() => scrollToSection('agendamento')}
        />

        {/* Curated Inventory Section */}
        <section id="acervo" className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E11D48]">
                  Showroom Digital
                </span>
                <h2 className="font-display text-3xl sm:text-5xl font-bold text-white mt-2">
                  Acervo em Destaque
                </h2>
              </div>

              {/* Search & Sort Controls */}
              <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                <div className="relative flex-1 sm:w-72">
                  <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Buscar marca, modelo ou motor..."
                    className="w-full rounded-full bg-[#111114] border border-white/10 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#E11D48] transition-colors"
                  />
                </div>

                <div className="relative">
                  <SlidersHorizontal className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <select
                    aria-label="Ordenar veículos"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="w-full sm:w-auto appearance-none rounded-full bg-[#111114] border border-white/10 pl-10 pr-8 py-2.5 text-sm text-zinc-200 focus:outline-none focus:border-[#E11D48] transition-colors cursor-pointer"
                  >
                    <option value="featured">Destaques</option>
                    <option value="power-desc">Maior Potência (CV)</option>
                    <option value="price-desc">Maior Valor</option>
                    <option value="price-asc">Menor Valor</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-2.5 mb-10">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    category === cat
                      ? 'bg-[#E11D48] text-white shadow-[0_0_20px_rgba(225,29,72,0.35)]'
                      : 'bg-[#111114] text-zinc-400 border border-white/10 hover:text-white hover:border-white/25'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Grid */}
            {filteredVehicles.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
                {filteredVehicles.map((vehicle) => (
                  <VehicleCard
                    key={vehicle.id}
                    vehicle={vehicle}
                    onSelect={setSelectedVehicle}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-3xl bg-[#111114] border border-white/10 p-14 text-center">
                <p className="font-display text-xl font-semibold text-white">
                  Nenhum veículo encontrado para essa busca.
                </p>
                <p className="text-sm text-zinc-400 mt-2">
                  Tente limpar os filtros ou fale com nosso concierge para busca personalizada.
                </p>
                <button
                  onClick={() => {
                    setCategory('Todos');
                    setSearch('');
                  }}
                  className="mt-5 rounded-full bg-white text-[#09090B] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider hover:bg-[#E11D48] hover:text-white transition-colors cursor-pointer"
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
