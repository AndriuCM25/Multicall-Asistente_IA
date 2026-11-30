import { Building2, Headphones, ShieldCheck, Sparkles } from 'lucide-react';
import { companyData } from '../../data/companyData';
import { RevealOnScroll } from '../common/RevealOnScroll';
import { SectionHeader } from '../common/SectionHeader';

const iconMap = {
  Building2,
  Sparkles,
  ShieldCheck,
  Headphones,
};

export function AboutSection() {
  return (
    <section id="nosotros" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionHeader
            badge="Nosotros"
            title="Comunicación profesional respaldada por procesos claros"
            subtitle={companyData.about.intro}
          />
        </RevealOnScroll>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <RevealOnScroll className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-slate-100 shadow-lg">
              <img
                src="/images/about-team.jpg"
                alt="Equipo de especialistas y supervisores de atención al cliente en oficina corporativa"
                className="aspect-[4/3] w-full object-cover object-center"
              />
              <div className="border-t border-slate-200 bg-white px-6 py-4">
                <p className="font-display text-sm font-bold text-navy-950">
                  {companyData.legalName}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Operaciones orientadas a calidad, cercanía y mejora continua.
                </p>
              </div>
            </div>
          </RevealOnScroll>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {companyData.about.blocks.map((block, index) => {
              const Icon = iconMap[block.iconName];
              return (
                <RevealOnScroll key={block.id} delayMs={index * 60}>
                  <article className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-slate-50/70 p-6 transition hover:border-sky-300 hover:bg-white hover:shadow-md">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-sky-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-navy-950">
                      {block.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {block.description}
                    </p>
                  </article>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
