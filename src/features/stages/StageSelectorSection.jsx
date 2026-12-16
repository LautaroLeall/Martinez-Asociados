// StageSelectorSection.jsx — Selector interactivo por etapa con Framer Motion y proporción calibrada
import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Building2, CheckCircle2, Rocket, Store } from 'lucide-react';
import { BUSINESS_STAGES } from '@/data/stagesData';
import { Button } from '@/components/ui/Button';
import { ScrollReveal, StaggerItem } from '@/components/ui/ScrollReveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { EASE_EXECUTIVE } from '@/lib/motion';

const STAGE_ICONS = {
  emprendedor: Rocket,
  pyme: Store,
  empresa: Building2,
};

export function StageSelectorSection({ onSelectStageForContact }) {
  const [selectedKey, setSelectedKey] = useState(BUSINESS_STAGES[0].key);
  const tabRefs = useRef([]);

  const currentStage =
    BUSINESS_STAGES.find((stage) => stage.key === selectedKey) ?? BUSINESS_STAGES[0];

  const handleStageKeyDown = (event, index) => {
    const count = BUSINESS_STAGES.length;
    let nextIndex = null;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % count;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setSelectedKey(BUSINESS_STAGES[nextIndex].key);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section
      id="etapas"
      className="scroll-mt-16 py-12 md:py-16 bg-surface/95 border-b border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            eyebrow="Soluciones por etapa"
            title="¿En qué etapa está tu negocio hoy?"
            description="Elegí el perfil que mejor describe tu operación para ver qué problemas resolvemos y qué entregables concretos recibís cada mes."
            className="mb-7"
          />
        </ScrollReveal>

        {/* 3 tarjetas seleccionables */}
        <div
          role="tablist"
          aria-label="Etapa actual del negocio"
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6"
        >
          {BUSINESS_STAGES.map((stage, index) => {
            const Icon = STAGE_ICONS[stage.key] ?? Store;
            const isSelected = stage.key === selectedKey;

            return (
              <StaggerItem key={stage.key} index={index} className="h-full">
                <motion.button
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`stage-tab-${stage.key}`}
                  aria-selected={isSelected}
                  aria-controls="stage-detail-panel"
                  tabIndex={isSelected ? 0 : -1}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.16, ease: EASE_EXECUTIVE }}
                  onClick={() => setSelectedKey(stage.key)}
                  onKeyDown={(event) => handleStageKeyDown(event, index)}
                  className={`relative w-full h-full text-left rounded-card p-5 transition-[border-color,box-shadow,background-color] duration-200 ${isSelected
                    ? 'border-2 border-primary bg-surface shadow-card-hover'
                    : 'border border-border-subtle bg-surface hover:border-primary/45 hover:bg-surface-canvas/60'
                    }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span
                      className={`w-10 h-10 rounded-btn inline-flex items-center justify-center transition-colors duration-200 ${isSelected
                        ? 'bg-primary text-on-primary'
                        : 'bg-primary-light text-primary'
                        }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    {isSelected && (
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" aria-hidden="true" />
                    )}
                  </div>

                  <h3 className="font-sans text-[15px] font-bold text-text-primary leading-snug">
                    {stage.shortTitle}
                  </h3>
                  <p className="text-[13.5px] leading-relaxed text-text-secondary mt-1">
                    {stage.subtitle}
                  </p>
                  <p className="text-xs leading-snug text-text-muted mt-2.5 pt-2.5 border-t border-border-subtle">
                    {stage.examplesLabel}
                  </p>
                </motion.button>
              </StaggerItem>
            );
          })}
        </div>

        {/* Panel dinámico del perfil elegido */}
        <div
          id="stage-detail-panel"
          role="tabpanel"
          aria-labelledby={`stage-tab-${currentStage.key}`}
          className="rounded-panel bg-surface-canvas border border-border-subtle p-5 sm:p-6"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentStage.key}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: EASE_EXECUTIVE }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-5 space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.09em] text-accent-gold">
                  Problemas habituales que resolvemos
                </p>
                <h3 className="font-serif text-lg sm:text-xl font-semibold text-text-primary leading-snug">
                  {currentStage.fullTitle}
                </h3>
                <ul className="space-y-2 text-[13.5px] leading-relaxed text-text-secondary pt-0.5">
                  {currentStage.problems.map((problem) => (
                    <li key={problem} className="flex items-start gap-2">
                      <ArrowRight
                        className="w-4 h-4 text-primary shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{problem}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-4 bg-surface rounded-card border border-border-subtle p-4 sm:p-5 space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.09em] text-primary">
                  Entregables concretos del estudio
                </p>
                <ul className="space-y-2 text-[13.5px] leading-relaxed text-text-primary">
                  {currentStage.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        className="w-4 h-4 text-success shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="pt-2.5 border-t border-border-subtle text-xs leading-relaxed text-text-secondary">
                  {currentStage.outcomeNote}
                </p>
              </div>

              <div className="lg:col-span-3 flex flex-col gap-2.5">
                <Button
                  variant="primary"
                  size="md"
                  fullWidth
                  onClick={() =>
                    onSelectStageForContact(currentStage.targetArea, currentStage.shortTitle)
                  }
                  className="group"
                >
                  <span>Consultar por este plan</span>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 transition-transform duration-200 ease-executive group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Button>
                <p className="text-center text-xs text-text-muted">
                  Precarga <strong className="text-text-secondary">{currentStage.targetArea}</strong>{' '}
                  en el formulario
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
