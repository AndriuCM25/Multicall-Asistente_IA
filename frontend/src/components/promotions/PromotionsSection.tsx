import { useState } from 'react';
import {
  Bot,
  Check,
  CheckCircle2,
  ClipboardList,
  Info,
  Router,
  Smartphone,
  Sparkles,
  Wifi,
  X,
} from 'lucide-react';
import {
  featuredFullClaroPromotion,
  promotionFilterCategories,
  promotionsData,
} from '../../data/promotionsData';
import type { ClaroPromotion, PromotionCategory } from '../../types';
import { RevealOnScroll } from '../common/RevealOnScroll';
import { SectionHeader } from '../common/SectionHeader';

interface PromotionsSectionProps {
  onConsultPromotion: (promotion: ClaroPromotion) => void;
}

function getCategoryIcon(category: PromotionCategory) {
  switch (category) {
    case 'Internet Hogar':
      return Wifi;
    case 'Planes Móviles':
      return Smartphone;
    case 'Servicios Adicionales':
      return Router;
  }
}

export function PromotionsSection({ onConsultPromotion }: PromotionsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<'Todas' | PromotionCategory>('Todas');
  const [showFullClaroModal, setShowFullClaroModal] = useState(false);

  const items =
    activeFilter === 'Todas'
      ? promotionsData
      : promotionsData.filter((promo) => promo.category === activeFilter);

  const showFullClaroFeatured =
    activeFilter === 'Todas' || activeFilter === 'Servicios Adicionales';

  return (
    <section id="promociones" className="bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionHeader
            badge="Vitrina Claro"
            title="Promociones Claro"
            subtitle="Categorías organizadas para explorar beneficios vigentes como FullClaro y consultar directamente con el Asistente de Ventas Claro."
          />
        </RevealOnScroll>

        {/* Featured FullClaro Promotion Banner Card */}
        {showFullClaroFeatured && (
          <RevealOnScroll delayMs={60} className="mt-10">
            <article className="overflow-hidden rounded-3xl border border-red-200/90 bg-white shadow-xl shadow-red-950/5">
              <div className="grid lg:grid-cols-12">
                {/* Visual Image Side */}
                <button
                  type="button"
                  onClick={() => setShowFullClaroModal(true)}
                  aria-label="Ver detalle completo de beneficios y requisitos de FullClaro"
                  className="group relative block overflow-hidden bg-[#a70d08] text-left focus:outline-none lg:col-span-5"
                >
                  <img
                    src={featuredFullClaroPromotion.imageUrl}
                    alt={featuredFullClaroPromotion.imageAlt}
                    className="h-full min-h-[260px] w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-2 rounded-2xl bg-black/55 px-4 py-2.5 text-xs text-white backdrop-blur-sm">
                    <span className="font-semibold">Haz clic para ver requisitos y activación</span>
                    <Sparkles className="h-4 w-4 shrink-0 text-amber-300" />
                  </div>
                </button>

                {/* Detailed Info Side */}
                <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DA291C]/10 px-3 py-1 text-xs font-bold text-[#DA291C]">
                        <Sparkles className="h-3.5 w-3.5" />
                        {featuredFullClaroPromotion.badge}
                      </span>
                      <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                        {featuredFullClaroPromotion.priceLabel}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-bold text-navy-950 sm:text-[1.65rem]">
                      {featuredFullClaroPromotion.name}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {featuredFullClaroPromotion.description}
                    </p>

                    <div className="mt-5">
                      <h4 className="text-xs font-bold tracking-wider text-navy-950 uppercase">
                        Beneficios principales
                      </h4>
                      <ul className="mt-2.5 grid gap-2 sm:grid-cols-2">
                        {featuredFullClaroPromotion.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 rounded-xl border border-slate-100 bg-slate-50/80 p-3 text-xs leading-relaxed text-slate-700"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#DA291C]" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="mt-4 text-[11px] text-slate-500">
                      * {featuredFullClaroPromotion.priceNote}. Sujeto a cobertura, planes
                      participantes y condiciones vigentes de Claro.
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
                    <button
                      type="button"
                      onClick={() => onConsultPromotion(featuredFullClaroPromotion)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#DA291C] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#b31b10]"
                    >
                      <Bot className="h-4 w-4" />
                      Consultar FullClaro con IA
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowFullClaroModal(true)}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-navy-950 transition hover:bg-slate-50"
                    >
                      <ClipboardList className="h-4 w-4 text-[#DA291C]" />
                      Ver requisitos y cómo activar
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </RevealOnScroll>
        )}

        <RevealOnScroll delayMs={80} className="mt-8">
          <div className="mx-auto flex max-w-4xl items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/90 px-5 py-4 text-xs text-amber-900 sm:text-sm">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
            <p>
              <span className="font-semibold">Tarifario referencial editable: </span>
              Las tarjetas de ejemplo mostradas debajo permiten cargar tarifas oficiales vigentes
              desde <code className="font-mono text-xs">src/data/promotionsData.ts</code> sin
              inventar precios ni descuentos.
            </p>
          </div>
        </RevealOnScroll>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5">
          {promotionFilterCategories.map((category) => {
            const isActive = activeFilter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveFilter(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm ${
                  isActive
                    ? 'bg-[#DA291C] text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-red-200 hover:text-[#DA291C]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((promo, index) => {
            const Icon = getCategoryIcon(promo.category);
            return (
              <RevealOnScroll key={promo.id} delayMs={index * 50}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-xl">
                  {/* Visual Resource Banner */}
                  <div className="relative overflow-hidden bg-gradient-to-br from-[#DA291C] via-[#c72014] to-navy-950 p-6 text-white">
                    <div className="pointer-events-none absolute right-5 bottom-3 opacity-15">
                      <Icon className="h-20 w-20" />
                    </div>

                    <div className="relative flex items-center justify-between gap-2">
                      <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-semibold">
                        {promo.category}
                      </span>
                      <span className="rounded-full border border-white/25 bg-black/20 px-2.5 py-0.5 text-[10px] font-semibold">
                        {promo.badge}
                      </span>
                    </div>

                    <div className="relative mt-5 flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#DA291C] shadow-sm">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold tracking-widest text-white/80 uppercase">
                          {promo.visualTag}
                        </p>
                        <h3 className="font-display text-lg font-bold leading-snug">
                          {promo.name}
                        </h3>
                      </div>
                    </div>

                    <div className="relative mt-5 border-t border-white/15 pt-4">
                      <span className="font-display text-xl font-extrabold">{promo.priceLabel}</span>
                      <p className="text-[11px] text-white/80">{promo.priceNote}</p>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-sm leading-relaxed text-slate-600">{promo.description}</p>

                      <h4 className="mt-5 text-xs font-bold tracking-wider text-navy-950 uppercase">
                        Características
                      </h4>
                      <ul className="mt-2.5 space-y-2">
                        {promo.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 text-xs text-slate-700"
                          >
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DA291C]" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => onConsultPromotion(promo)}
                      className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#DA291C]"
                    >
                      <Bot className="h-4 w-4" />
                      Consultar
                    </button>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>

      {/* FullClaro Requirements & Activation Modal */}
      {showFullClaroModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="fullclaro-modal-title"
          onClick={() => setShowFullClaroModal(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative flex items-start justify-between gap-4 bg-gradient-to-r from-[#DA291C] to-[#9b140b] px-6 py-5 text-white sm:px-8">
              <div>
                <span className="inline-block rounded-full bg-white/20 px-3 py-0.5 text-xs font-semibold">
                  {featuredFullClaroPromotion.badge}
                </span>
                <h3 id="fullclaro-modal-title" className="mt-2 font-display text-2xl font-bold">
                  Beneficios ¡FullClaro!
                </h3>
                <p className="mt-1 text-xs text-white/90 sm:text-sm">
                  {featuredFullClaroPromotion.priceNote}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowFullClaroModal(false)}
                aria-label="Cerrar detalle de FullClaro"
                className="rounded-xl bg-white/15 p-2 text-white transition hover:bg-white/25"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              {featuredFullClaroPromotion.imageUrl && (
                <div className="overflow-hidden rounded-2xl border border-slate-200">
                  <img
                    src={featuredFullClaroPromotion.imageUrl}
                    alt={featuredFullClaroPromotion.imageAlt}
                    className="max-h-60 w-full object-cover object-center"
                  />
                </div>
              )}

              <div>
                <h4 className="font-display text-sm font-bold tracking-wide text-navy-950 uppercase">
                  ¿Qué beneficios incluye?
                </h4>
                <ul className="mt-3 space-y-2">
                  {featuredFullClaroPromotion.features.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#DA291C]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {featuredFullClaroPromotion.requirements && (
                <div>
                  <h4 className="font-display text-sm font-bold tracking-wide text-navy-950 uppercase">
                    Requisitos para acceder
                  </h4>
                  <ul className="mt-3 space-y-2">
                    {featuredFullClaroPromotion.requirements.map((req) => (
                      <li key={req} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {featuredFullClaroPromotion.activationSteps && (
                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <h4 className="font-display text-sm font-bold text-navy-950">
                    ¿Cómo activar FullClaro?
                  </h4>
                  <ol className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                    {featuredFullClaroPromotion.activationSteps.map((step, idx) => (
                      <li key={step}>
                        <span className="font-bold text-[#DA291C]">{idx + 1}. </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setShowFullClaroModal(false)}
                  className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Cerrar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowFullClaroModal(false);
                    onConsultPromotion(featuredFullClaroPromotion);
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#DA291C] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#b31b10]"
                >
                  <Bot className="h-4 w-4" />
                  Consultar con Asistente Ventas Claro
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
