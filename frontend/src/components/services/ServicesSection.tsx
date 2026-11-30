import {
  Check,
  Headphones,
  LifeBuoy,
  Megaphone,
  PhoneCall,
  TrendingUp,
  UserCheck,
} from 'lucide-react';
import { servicesData } from '../../data/servicesData';
import { RevealOnScroll } from '../common/RevealOnScroll';
import { SectionHeader } from '../common/SectionHeader';

const serviceIcons = {
  TrendingUp,
  Headphones,
  LifeBuoy,
  UserCheck,
  Megaphone,
  PhoneCall,
};

export function ServicesSection() {
  return (
    <section id="servicios" className="bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionHeader
            badge="Servicios"
            title="Soluciones integrales de contact center y atención"
            subtitle="Acompañamos cada etapa de la relación con el usuario mediante equipos especializados y comunicación clara."
          />
        </RevealOnScroll>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service, index) => {
            const Icon = serviceIcons[service.iconName];
            return (
              <RevealOnScroll key={service.id} delayMs={index * 60}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-xl hover:shadow-navy-950/5">
                  {/* Sleek visual header bar */}
                  <div className="relative flex items-center justify-between border-b border-slate-100 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-800 px-6 py-4 text-white">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/20 text-sky-300 transition-colors group-hover:bg-sky-500 group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-[11px] font-semibold tracking-wider text-sky-300 uppercase">
                        {service.visualTag}
                      </span>
                    </div>
                    <span className="font-display text-xs font-bold text-white/40">
                      0{index + 1}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-display text-xl font-bold text-navy-950">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-600">
                        {service.description}
                      </p>
                    </div>

                    <ul className="mt-6 space-y-2 border-t border-slate-100 pt-4">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-xs font-medium text-slate-700"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-sky-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
