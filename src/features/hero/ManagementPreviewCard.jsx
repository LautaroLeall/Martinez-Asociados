// ManagementPreviewCard.jsx — Comparador interactivo "Vista Rápida de Gestión" con Framer Motion
import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, ArrowRight, Check, CheckCircle2 } from 'lucide-react';
import { HERO_TABS } from '@/data/heroData';
import { EASE_EXECUTIVE } from '@/lib/motion';

const TAB_TO_AREA = {
  impuestos: 'Impuestos',
  contables: 'Balances/Auditoría',
  rrhh: 'Reclutamiento RR.HH.',
};

const VIEW_MODES = [
  { id: 'both', label: 'Comparativa' },
  { id: 'managed', label: 'Con el estudio' },
  { id: 'reactive', label: 'Riesgo actual' },
];

export function ManagementPreviewCard({ onConsultTabArea }) {
  const [activeKey, setActiveKey] = useState(HERO_TABS[0].key);
  const [viewMode, setViewMode] = useState('both');
  const tabRefs = useRef([]);

  const currentTab = HERO_TABS.find((tab) => tab.key === activeKey) ?? HERO_TABS[0];

  const handleTabKeyDown = (event, index) => {
    const count = HERO_TABS.length;
    let nextIndex = null;

    if (event.key === 'ArrowRight') nextIndex = (index + 1) % count;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + count) % count;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = count - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveKey(HERO_TABS[nextIndex].key);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="bg-surface border border-border-subtle rounded-panel p-4 sm:p-5 shadow-card-hover min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.09em] text-accent-gold">
            Consultorio Digital
          </p>
          <p className="font-sans text-base sm:text-[17px] font-bold text-text-primary mt-0.5 leading-snug">
            Vista Rápida de Gestión
          </p>
        </div>

        {/* Interruptor interactivo de foco */}
        <div
          role="group"
          aria-label="Modo de visualización comparativa"
          className="inline-flex items-center gap-0.5 p-0.5 rounded-lg bg-surface-alt border border-border-subtle"
        >
          {VIEW_MODES.map((mode) => {
            const active = viewMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                aria-pressed={active}
                onClick={() => setViewMode(mode.id)}
                className={`relative px-2 py-1 text-[11px] font-semibold rounded-md transition-colors duration-150 ${active ? 'text-primary' : 'text-text-muted hover:text-text-primary'
                  }`}
              >
                {active && (
                  <motion.span
                    layoutId="hero-viewmode-pill"
                    transition={{ duration: 0.2, ease: EASE_EXECUTIVE }}
                    className="absolute inset-0 rounded-md bg-surface shadow-sm"
                  />
                )}
                <span className="relative z-10">{mode.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Pestañas con indicador deslizante layoutId y soporte de teclado */}
      <div
        role="tablist"
        aria-label="Áreas de gestión comparativa"
        className="grid grid-cols-1 sm:grid-cols-3 gap-1 p-1 rounded-xl bg-surface-alt border border-border-subtle mb-4"
      >
        {HERO_TABS.map((tab, index) => {
          const selected = tab.key === activeKey;
          return (
            <button
              key={tab.key}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`hero-tab-${tab.key}`}
              aria-selected={selected}
              aria-controls={`hero-panel-${tab.key}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveKey(tab.key)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
              className={`relative px-2.5 py-2 min-h-[36px] rounded-lg text-[13px] font-semibold whitespace-nowrap transition-colors duration-150 ${selected ? 'text-on-primary' : 'text-text-secondary hover:text-text-primary'
                }`}
            >
              {selected && (
                <motion.span
                  layoutId="hero-tab-pill"
                  transition={{ duration: 0.22, ease: EASE_EXECUTIVE }}
                  className="absolute inset-0 rounded-lg bg-primary shadow-sm"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Panel comparativo animado */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={`${currentTab.key}-${viewMode}`}
          role="tabpanel"
          id={`hero-panel-${currentTab.key}`}
          aria-labelledby={`hero-tab-${currentTab.key}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2, ease: EASE_EXECUTIVE }}
          className="space-y-3"
        >
          <div
            className={`grid grid-cols-1 ${viewMode === 'both' ? 'sm:grid-cols-2' : ''
              } gap-3`}
          >
            {viewMode !== 'managed' && (
              <div className="rounded-xl bg-error-bg/45 border border-error/20 p-3.5">
                <div className="flex items-center gap-1.5 text-error mb-2">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.04em]">
                    {currentTab.reactiveTitle}
                  </span>
                </div>
                <ul className="space-y-1.5 text-[13px] leading-snug text-text-primary">
                  {currentTab.reactivePoints.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="text-error font-bold shrink-0" aria-hidden="true">
                        ·
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {viewMode !== 'reactive' && (
              <div className="rounded-xl bg-primary-light/60 border border-primary/25 p-3.5">
                <div className="flex items-center gap-1.5 text-primary mb-2">
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="text-[11px] font-bold uppercase tracking-[0.04em]">
                    {currentTab.managedTitle}
                  </span>
                </div>
                <ul className="space-y-1.5 text-[13px] leading-snug text-text-primary">
                  {currentTab.managedPoints.map((point) => (
                    <li key={point} className="flex items-start gap-2">
                      <Check
                        className="w-3.5 h-3.5 text-success shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-btn bg-surface-canvas px-3.5 py-2.5 border border-border-subtle">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 min-w-0">
              <span className="text-xs text-text-secondary">{currentTab.metricLabel}:</span>
              <span
                className={`text-xs font-bold tabular-nums ${currentTab.metricAccent === 'success' ? 'text-success' : 'text-primary'
                  }`}
              >
                {currentTab.metricValue}
              </span>
            </div>
            {onConsultTabArea && (
              <button
                type="button"
                onClick={() =>
                  onConsultTabArea(
                    TAB_TO_AREA[currentTab.key] ?? 'Impuestos',
                    `Vista rápida: ${currentTab.label}`
                  )
                }
                className="group inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary-hover shrink-0"
              >
                <span>Consultar</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </button>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
