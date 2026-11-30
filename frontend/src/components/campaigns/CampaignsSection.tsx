import { ArrowRight, Bot, CheckCircle2, Info, Layers, Radio } from 'lucide-react';
import { campaignsData } from '../../data/campaignsData';
import { RevealOnScroll } from '../common/RevealOnScroll';
import { SectionHeader } from '../common/SectionHeader';

interface CampaignsSectionProps {
  onOpenVentasAssistant: () => void;
}

export function CampaignsSection({ onOpenVentasAssistant }: CampaignsSectionProps) {
  const featured = campaignsData.find((c) => c.isFeatured) ?? campaignsData[0];
  const secondary = campaignsData.filter((c) => c.id !== featured?.id);

  const scrollToPromotions = () => {
    document.getElementById('promociones')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="campanas" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionHeader
            badge="Campañas y Marcas"
            title="Nuestras campañas comerciales"
            subtitle="Presentación destacada de la campaña Claro y estructura modular lista para nuevas marcas corporativas."
          />
        </RevealOnScroll>

        {featured && (
          <RevealOnScroll delayMs={80} className="mt-14">
            <div className="overflow-hidden rounded-3xl border border-red-200/80 bg-white shadow-xl shadow-red-950/5">
              <div className="grid lg:grid-cols-12">
                {/* Visual Image Block */}
                <div className="relative min-h-[280px] overflow-hidden bg-[#a71914] sm:min-h-[340px] lg:col-span-5">
                  {featured.imageUrl ? (
                    <img
                      src={featured.imageUrl}
                      alt={featured.imageAlt ?? `Campaña ${featured.brandName}`}
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-gradient-to-br from-[#DA291C] to-[#9b140b] p-8 text-white">
                      <span className="font-display text-3xl font-extrabold">
                        {featured.brandName}
                      </span>
                    </div>
                  )}
                </div>

                {/* Corporate Integration Panel */}
                <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DA291C]/10 px-3 py-1 text-xs font-semibold text-[#DA291C]">
                        <Radio className="h-3.5 w-3.5" />
                        {featured.badge}
                      </span>
                      <span className="font-display text-sm font-extrabold tracking-wide text-[#DA291C]">
                        {featured.brandName}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold leading-snug text-navy-950">
                      {featured.tagline}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {featured.description}
                    </p>

                    <div className="mt-6">
                      <h4 className="font-display text-xs font-bold tracking-wider text-navy-950 uppercase">
                        Categorías de servicios
                      </h4>
                      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                        {featured.serviceCategories.map((category) => (
                          <div
                            key={category}
                            className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-700"
                          >
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#DA291C]" />
                            <span>{category}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                      <span>{featured.disclaimer}</span>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6">
                    <button
                      type="button"
                      onClick={scrollToPromotions}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#DA291C] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#b31b10]"
                    >
                      Conocer promociones
                      <ArrowRight className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      onClick={onOpenVentasAssistant}
                      className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-navy-800"
                    >
                      <Bot className="h-4 w-4 text-sky-300" />
                      Abrir asistente de Ventas Claro
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        )}

        {secondary.map((item) => (
          <RevealOnScroll key={item.id} delayMs={120} className="mt-8">
            <div className="flex flex-col justify-between gap-6 rounded-3xl border border-dashed border-slate-300 bg-slate-50/70 p-7 sm:flex-row sm:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-3 py-1 text-xs font-semibold text-sky-700">
                  <Layers className="h-3.5 w-3.5" />
                  {item.badge}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold text-navy-950">
                  {item.brandName}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{item.description}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {item.serviceCategories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
