import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Gauge } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { label: 'Acervo', href: '#acervo' },
  { label: 'Experiência', href: '#experiencia' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Test Drive', href: '#agendamento' },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#09090B]/85 backdrop-blur-xl border-b border-white/10 py-3.5'
          : 'bg-gradient-to-b from-[#09090B]/90 to-transparent py-5'
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-lg bg-[#E11D48] flex items-center justify-center shadow-[0_0_24px_rgba(225,29,72,0.45)] group-hover:scale-105 transition-transform">
            <Gauge className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold tracking-[0.22em] text-white">
              VELOCE
            </span>
            <span className="text-[10px] tracking-[0.34em] text-zinc-400 uppercase mt-0.5">
              Motors • Jardins
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-300 hover:text-white transition-colors relative after:absolute after:-bottom-1 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#E11D48] hover:after:w-full after:transition-all"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={onOpenBooking}
            className="inline-flex items-center gap-2 rounded-full bg-white text-[#09090B] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider hover:bg-[#E11D48] hover:text-white transition-all cursor-pointer"
          >
            Agendar Visita
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <button
          aria-label="Abrir menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-lg text-zinc-200 hover:bg-white/10 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-[#0D0D10]/98 backdrop-blur-xl border-b border-white/10 px-6 pt-4 pb-6 space-y-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block text-base font-medium text-zinc-200 hover:text-white py-1"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => {
              setMobileOpen(false);
              onOpenBooking();
            }}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#E11D48] text-white px-5 py-3 text-sm font-semibold uppercase tracking-wider"
          >
            Agendar Visita VIP
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}
