// FaqSection.jsx — Preguntas frecuentes segmentadas con transiciones suaves y amortiguadas
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { FAQ_CATEGORIES, FAQ_ITEMS, filterFaqItems } from '@/data/faqData';
import { CONSULTATION_POLICY } from '@/data/studioConfig';
import { EASE_EXECUTIVE } from '@/lib/motion';
import { Button } from '@/components/ui/Button';
import { SectionHeader } from '@/components/ui/SectionHeader';

const ACCORDION_TRANSITION = { duration: 0.26, ease: EASE_EXECUTIVE };
const LIST_SWAP_TRANSITION = { duration: 0.2, ease: EASE_EXECUTIVE };

export function FaqSection({ onGoToContact }) {
  const [activeCategory, setActiveCategory] = useState('todas');
  const [openId, setOpenId] = useState(FAQ_ITEMS[0]?.id ?? null);

  const visibleItems = filterFaqItems(FAQ_ITEMS, activeCategory);

  const handleCategoryChange = (categoryId) => {
    if (categoryId === activeCategory) return;
    setActiveCategory(categoryId);
    const nextList = filterFaqItems(FAQ_ITEMS, categoryId);
    setOpenId(nextList[0]?.id ?? null);
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 py-12 md:py-16 bg-surface/85 border-t border-border-subtle"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-7">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <SectionHeader
            eyebrow="Preguntas Frecuentes"
            title="Respuestas claras antes de dar el primer paso"
            description="Filtrá según tu situación actual para conocer cómo trabajamos con Monotributistas, Empresas, Trámites Puntuales y Consultas."
          />

          <p className="text-xs font-semibold text-text-muted tabular-nums shrink-0">
            {visibleItems.length}{' '}
            {visibleItems.length === 1 ? 'pregunta visible' : 'preguntas visibles'}
          </p>
        </div>

        {/* Filtro sobrio con pastilla deslizante layoutId */}
        <div
          role="group"
          aria-label="Filtrar preguntas frecuentes por categoría"
          className="flex flex-wrap items-center gap-1.5"
        >
          {FAQ_CATEGORIES.map((category) => {
            const active = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleCategoryChange(category.id)}
                className={`relative px-3.5 py-2 min-h-[38px] rounded-full text-[13px] font-semibold transition-colors duration-200 ${active
                  ? 'text-on-primary'
                  : 'bg-surface-canvas border border-border-subtle text-text-secondary hover:border-primary hover:text-primary'
                  }`}
              >
                {active && (
                  <motion.span
                    layoutId="faq-category-pill"
                    transition={{ duration: 0.24, ease: EASE_EXECUTIVE }}
                    className="absolute inset-0 rounded-full bg-primary shadow-sm"
                  />
                )}
                <span className="relative z-10">{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Transición amortiguada al alternar categoría + acordeón fluido */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={LIST_SWAP_TRANSITION}
            className="divide-y divide-border-subtle border-y border-border-subtle"
          >
            {visibleItems.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${item.id}`}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full text-left py-4 min-h-[52px] flex items-start justify-between gap-4 group"
                  >
                    <div className="min-w-0 space-y-0.5">
                      {activeCategory === 'todas' && (
                        <span className="block text-[11px] font-bold uppercase tracking-[0.07em] text-primary">
                          {item.categoryLabel}
                        </span>
                      )}
                      <span className="block font-sans text-sm sm:text-[15px] font-semibold text-text-primary group-hover:text-primary transition-colors duration-150 leading-snug">
                        {item.question}
                      </span>
                    </div>

                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={ACCORDION_TRANSITION}
                      aria-hidden="true"
                      className="text-primary shrink-0 mt-1 inline-flex"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-answer-${item.id}`}
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={ACCORDION_TRANSITION}
                        className="overflow-hidden"
                      >
                        <div className="pb-4 pr-6">
                          <p className="text-sm leading-relaxed text-text-secondary max-w-[74ch]">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Cierre limpio hacia Consulta / Contacto */}
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-0.5">
            <p className="text-sm font-semibold text-text-primary">
              ¿Tenés una situación particular que querés evaluar con un profesional?
            </p>
            <p className="text-xs text-text-secondary">
              Consulta profesional {CONSULTATION_POLICY.feeDisplay} · Coordinación en{' '}
              {CONSULTATION_POLICY.responseWindow} por WhatsApp, Mail o Google Meet.
            </p>
          </div>
          <Button variant="primary" size="md" onClick={onGoToContact} className="shrink-0">
            <span>Ir a Consulta / Contacto</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </section>
  );
}
