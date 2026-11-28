import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  onRequestKit: () => void;
}

const NAV_LINKS = [
  { href: '#como-funciona', label: 'Cómo funciona' },
  { href: '#arma-tu-kit', label: 'Arma tu kit' },
  { href: '#catalogo', label: 'Catálogo' },
  { href: '#asesor', label: 'Asesor' },
  { href: '#preguntas', label: 'Preguntas' },
];

export function Navbar({ onRequestKit }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#2B1B17]/10 bg-[#FAF6EF]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark */}
        <a
          href="#inicio"
          className="font-display text-2xl font-black tracking-tight text-[#7A1F2B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A1F2B]"
        >
          titila
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#2B1B17]/80"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#7A1F2B] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#7A1F2B]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onRequestKit();
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-xl bg-[#7A1F2B] px-5 py-2.5 text-sm font-semibold text-[#FAF6EF] transition-colors hover:bg-[#5E151F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1F2B]"
          >
            Quiero mi kit
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#2B1B17]/15 text-[#2B1B17] transition-colors hover:bg-[#F2E9DB] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7A1F2B]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Menú móvil"
          className="border-t border-[#2B1B17]/10 bg-[#FAF6EF] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#2B1B17] hover:bg-[#F2E9DB] hover:text-[#7A1F2B]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onRequestKit();
              }}
              className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#7A1F2B] px-5 py-3 text-base font-semibold text-[#FAF6EF] transition-colors hover:bg-[#5E151F]"
            >
              Quiero mi kit
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
