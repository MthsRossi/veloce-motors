import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: () => void;
}

const NAV_LINKS = [
  { label: 'Acervo', href: '#acervo' },
  { label: 'Manifesto', href: '#manifesto' },
  { label: 'Concierge', href: '#servicos' },
  { label: 'Contato', href: '#agendamento' },
];

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,border-color,padding] duration-200 ease-out ${
        scrolled ? 'glass-chrome py-3.5' : 'bg-transparent border-b border-transparent py-6'
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10 flex items-center justify-between">
        {/* Wordmark */}
        <a href="#" className="flex items-center gap-3.5 group">
          <span
            aria-hidden="true"
            className="w-[3px] h-6 bg-[#C8102E] rounded-full shrink-0"
          />
          <div className="flex flex-col leading-none">
            <span className="text-[15px] font-semibold tracking-[0.28em] text-[#F5F5F7]">
              VELOCE
            </span>
            <span className="text-[10px] tracking-[0.26em] text-[#8E8E93] uppercase mt-1">
              Jardins • São Paulo
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Navegação principal" className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] font-normal text-[#A1A1AA] hover:text-[#F5F5F7] transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Primary Action */}
        <div className="hidden md:flex items-center">
          <button
            onClick={onOpenBooking}
            className="pressable inline-flex items-center gap-1.5 rounded-full bg-[#F5F5F7] hover:bg-white text-[#050507] px-4.5 py-2 text-[12px] font-medium tracking-tight cursor-pointer"
          >
            Agendar visita
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2]" />
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="pressable md:hidden p-2 -mr-2 rounded-lg text-[#F5F5F7] hover:bg-white/[0.06] cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden glass-chrome border-t border-white/[0.08] px-6 pt-5 pb-7 space-y-5 mt-3">
          <nav className="flex flex-col gap-3.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-[#D4D4D8] hover:text-white transition-colors duration-150"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            onClick={() => {
              setMobileOpen(false);
              onOpenBooking();
            }}
            className="pressable w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F5F5F7] text-[#050507] px-5 py-3 text-sm font-medium cursor-pointer"
          >
            Agendar visita privada
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
}
