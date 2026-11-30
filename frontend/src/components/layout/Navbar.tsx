import { useEffect, useState } from 'react';
import { ArrowRight, Headphones, Menu, X } from 'lucide-react';
import { companyData } from '../../data/companyData';
import type { SectionId } from '../../types';

const navLinks: Array<{ id: SectionId; label: string }> = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'campanas', label: 'Campañas' },
  { id: 'promociones', label: 'Promociones' },
  { id: 'trabaja-con-nosotros', label: 'Trabaja con nosotros' },
  { id: 'contacto', label: 'Contacto' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>('inicio');

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
      const offset = window.scrollY + 130;
      for (let i = navLinks.length - 1; i >= 0; i -= 1) {
        const section = document.getElementById(navLinks[i].id);
        if (section && section.offsetTop <= offset) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: SectionId) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? 'border-b border-slate-200/80 bg-white/95 shadow-xs backdrop-blur-md'
          : 'border-b border-white/10 bg-navy-950/95 text-white backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('inicio');
          }}
          className="group flex items-center gap-3"
        >
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${
              isScrolled
                ? 'bg-gradient-to-br from-navy-900 to-sky-600 text-white shadow-sm'
                : 'bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/20'
            }`}
          >
            <Headphones className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span
              className={`font-display text-sm font-extrabold tracking-tight sm:text-base ${
                isScrolled ? 'text-navy-950' : 'text-white'
              }`}
            >
              {companyData.legalName}
            </span>
            <span
              className={`text-[10px] font-semibold tracking-widest uppercase ${
                isScrolled ? 'text-sky-600' : 'text-sky-300'
              }`}
            >
              Contact Center &amp; BPO
            </span>
          </div>
        </a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.id);
                }}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isScrolled
                    ? isActive
                      ? 'bg-sky-50 font-semibold text-sky-700'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-navy-950'
                    : isActive
                      ? 'bg-white/15 font-semibold text-white'
                      : 'text-slate-200 hover:bg-white/10 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contacto"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('contacto');
            }}
            className="hidden items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-sky-500/20 transition-all hover:-translate-y-0.5 hover:from-sky-400 hover:to-blue-500 sm:inline-flex"
          >
            Contáctanos
            <ArrowRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border transition lg:hidden ${
              isScrolled
                ? 'border-slate-200 text-slate-700 hover:bg-slate-100'
                : 'border-white/20 text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-200/80 bg-white px-4 py-4 shadow-xl lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Menú móvil">
            {navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(item.id);
                  }}
                  className={`rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-sky-50 font-semibold text-sky-700'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href="#contacto"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('contacto');
              }}
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-navy-900 to-sky-600 px-4 py-3 text-sm font-semibold text-white"
            >
              Contáctanos
              <ArrowRight className="h-4 w-4" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
