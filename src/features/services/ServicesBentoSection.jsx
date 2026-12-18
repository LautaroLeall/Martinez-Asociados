// ServicesBentoSection.jsx — Servicios en 3 pestañas con diseño editorial limpio (sin exceso de cards)
import { useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Activity, ArrowRight, Check, ReceiptText } from 'lucide-react';
import { SERVICE_CATEGORY_TABS } from '@/data/servicesData';
import { CONSULTATION_POLICY } from '@/data/studioConfig';
import { EASE_EXECUTIVE } from '@/lib/motion';
import { Button } from '@/components/ui/Button';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { SERVICE_ICONS } from './serviceIcons';

export function ServicesBentoSection({
  activeTabId = 'monotributistas',
  onChangeTab,
  onConsultService,
  onStartDiagnostic,
}) {
  const tabRefs = useRef([]);
  const activeTab =
    SERVICE_CATEGORY_TABS.find((tab) => tab.id === activeTabId) ?? SERVICE_CATEGORY_TABS[0];

  const handleTabKeyDown = (event, index) => {
    const count = SERVICE_CATEGORY_TABS.length;
    let nextIndex = null;

    if (event.key === 'ArrowRight') nextIndex = (index + 1) % count;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + count) % count;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = count - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      onChangeTab?.(SERVICE_CATEGORY_TABS[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <section id="servicios" className="py-10 md:py-14 bg-transparent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <SectionHeader
            eyebrow="Servicios del Estudio"
            title="Elegí la categoría según tu situación actual"
            description="Tres ejes claros para encontrar rápido lo que necesitás y pasar a consulta con el área y motivo precargados."
          />

          <Button
            variant="secondary"
            size="sm"
            onClick={onStartDiagnostic}
            className="self-start lg:self-auto shrink-0"
          >
            <Activity className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <span>¿Dudas? Hacé el Diagnóstico PyME</span>
          </Button>
        </div>

        {/* Pestañas editoriales sobrias con indicador inferior animado y teclado ArrowLeft/ArrowRight */}
        <div
          role="tablist"
          aria-label="Categorías de servicios del estudio"
          className="grid grid-cols-1 sm:grid-cols-3 gap-2 border-b border-border-subtle pb-3"
        >
          {SERVICE_CATEGORY_TABS.map((tab, index) => {
            const isSelected = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`service-tab-${tab.id}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`service-panel-${tab.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => onChangeTab?.(tab.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`relative rounded-btn px-4 py-3 text-left transition-colors duration-150 min-h-[54px] ${isSelected
                  ? 'text-on-primary'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface-alt/70'
                  }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="service-category-pill"
                    transition={{ duration: 0.22, ease: EASE_EXECUTIVE }}
                    className="absolute inset-0 rounded-btn bg-primary"
                  />
                )}
                <span className="relative z-10 block text-[11px] font-bold uppercase tracking-[0.08em] opacity-85 tabular-nums">
                  {tab.order} · Eje
                </span>
                <span className="relative z-10 block font-sans text-sm sm:text-[15px] font-bold leading-snug mt-0.5">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Panel editorial limpio directamente sobre el lienzo (cero cards repetitivas) */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTab.id}
            id={`service-panel-${activeTab.id}`}
            role="tabpanel"
            aria-labelledby={`service-tab-${activeTab.id}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_EXECUTIVE }}
            className="space-y-6"
          >
            {/* Cabecera editorial directa sobre lienzo con línea divisoria */}
            <div className="pb-5 border-b border-border-subtle flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div className="space-y-1.5 max-w-2xl">
                <p className="text-[11px] font-bold uppercase tracking-[0.09em] text-primary">
                  {activeTab.eyebrow}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-text-primary leading-snug">
                  {activeTab.headline}
                </h3>
                <p className="text-sm leading-relaxed text-text-secondary">
                  {activeTab.description}
                </p>
              </div>
              <p className="text-xs text-text-secondary lg:text-right shrink-0">
                <span className="block text-[11px] font-bold uppercase tracking-[0.07em] text-text-muted">
                  Referentes del eje
                </span>
                <span className="font-semibold text-primary mt-0.5 block">
                  {activeTab.leadName}
                </span>
              </p>
            </div>

            {/* Listado editorial estructurado con divisores finos */}
            <div className="divide-y divide-border-subtle border-b border-border-subtle">
              {activeTab.items.map((item, idx) => {
                const Icon = SERVICE_ICONS[item.iconKey] ?? ReceiptText;
                const itemNumber = `0${idx + 1}`;
                return (
                  <article
                    key={item.id}
                    className="py-6 first:pt-2 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start"
                  >
                    {/* Columna 1: Título, resumen y referente */}
                    <div className="lg:col-span-5 space-y-2.5 min-w-0">
                      <div className="flex items-center gap-2.5 text-primary">
                        <span className="text-xs font-bold tabular-nums opacity-75">
                          {itemNumber}
                        </span>
                        <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <h4 className="font-sans text-base font-bold text-text-primary leading-snug">
                          {item.title}
                        </h4>
                      </div>

                      <p className="text-[13.5px] leading-relaxed text-text-secondary">
                        {item.summary}
                      </p>

                      <div className="flex items-center gap-2.5 pt-1 min-w-0">
                        <img
                          src={item.leadPhoto}
                          alt={item.leadName}
                          width={32}
                          height={32}
                          loading="lazy"
                          decoding="async"
                          className="w-8 h-8 rounded-full object-cover object-top border border-border-subtle shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-text-primary truncate">
                            {item.leadName}
                          </p>
                          <p className="text-[11px] text-text-muted truncate">{item.leadRole}</p>
                        </div>
                      </div>
                    </div>

                    {/* Columna 2: Qué incluye */}
                    <ul className="lg:col-span-5 space-y-2 text-[13.5px] leading-snug text-text-primary">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <Check
                            className="w-4 h-4 text-primary shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Columna 3: Acción directa hacia Consulta / Contacto */}
                    <div className="lg:col-span-2 flex lg:justify-end lg:pt-1">
                      <button
                        type="button"
                        onClick={() => onConsultService(item.targetArea, item.defaultTopic)}
                        className="group inline-flex items-center gap-1.5 text-[13.5px] font-bold text-primary hover:text-primary-hover min-h-[40px] px-1 rounded-lg transition-colors duration-150 whitespace-nowrap"
                      >
                        <span>Consultar</span>
                        <ArrowRight
                          className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Nota transparente de ingreso sin recargar visualmente */}
            <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-[13px] text-text-secondary">
              <p>
                <strong className="text-text-primary">Consulta profesional:</strong>{' '}
                {CONSULTATION_POLICY.feeDisplay} por transferencia anticipada · Atención en{' '}
                {CONSULTATION_POLICY.responseWindow} por WhatsApp, Mail o Google Meet.
              </p>
              <button
                type="button"
                onClick={() => onConsultService(activeTab.defaultArea, '')}
                className="font-bold text-primary hover:underline whitespace-nowrap text-left sm:text-right"
              >
                Ir a Consulta / Contacto →
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
