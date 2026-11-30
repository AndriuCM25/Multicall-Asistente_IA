import { ArrowRight, Headphones, Mail, MessageSquare, ShieldCheck } from 'lucide-react';
import { companyData } from '../../data/companyData';

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white"
    >
      <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-sky-500/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-24 h-72 w-72 rounded-full bg-blue-600/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-22 lg:px-8 lg:py-26">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Text */}
          <div className="animate-fade-in-up lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-sky-300 uppercase">
              <Headphones className="h-3.5 w-3.5" />
              {companyData.legalName} · {companyData.hero.badge}
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              {companyData.hero.title}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {companyData.hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#servicios"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition-all hover:-translate-y-0.5 hover:from-sky-400 hover:to-blue-500"
              >
                {companyData.hero.primaryCta}
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contacto"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-all hover:-translate-y-0.5 hover:border-sky-400/50 hover:bg-white/10"
              >
                <Mail className="h-4 w-4 text-sky-300" />
                {companyData.hero.secondaryCta}
              </a>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-xs font-medium text-slate-300 sm:text-sm">
              <span className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-sky-400" />
                Atención cercana y resolutiva
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-sky-400" />
                Gestión comercial estructurada
              </span>
            </div>
          </div>

          {/* Photo */}
          <div className="relative lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-navy-900/60 p-2 shadow-2xl shadow-black/35 backdrop-blur-xs">
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                <img
                  src="/images/hero-callcenter.jpg"
                  alt="Asesores de contact center de MULTICALL LEDS S.A.C. trabajando con auriculares en un entorno corporativo moderno"
                  className="h-full w-full object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/10 to-transparent" />
                <div className="absolute right-4 bottom-4 left-4 rounded-2xl border border-white/15 bg-navy-950/80 px-4 py-3 backdrop-blur-md">
                  <p className="font-display text-xs font-bold text-white sm:text-sm">
                    Operaciones de Contact Center &amp; Comunicación Empresarial
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-300">
                    Canales de atención al cliente, soporte y campañas comerciales
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
