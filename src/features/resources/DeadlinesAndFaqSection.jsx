// DeadlinesAndFaqSection.jsx — Agenda de vencimientos en Tucumán, checklist mensual y FAQ acordeón
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Bell,
  BellRing,
  CheckCircle2,
  CheckSquare,
  ChevronDown,
} from 'lucide-react';
import { DEADLINE_FILTERS, FAQ_ITEMS, TAX_DEADLINES } from '@/data/resourcesData';
import { filterDeadlines } from '@/lib/validators';
import { readStorage, removeStorage, writeStorage } from '@/lib/storage';
import { Button } from '@/components/ui/Button';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { DeadlineAlertDrawer } from './DeadlineAlertDrawer';
import { MonthlyChecklist } from './MonthlyChecklist';
import { EASE_EXECUTIVE } from '@/lib/motion';

const ALERT_STORAGE_KEY = 'martinez_deadline_alerts_v1';

export function DeadlinesAndFaqSection({ onConsultDeadline }) {
  const [organismFilter, setOrganismFilter] = useState('all');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [showChecklist, setShowChecklist] = useState(false);
  const [checkedIds, setCheckedIds] = useState({});
  const [alertDrawerOpen, setAlertDrawerOpen] = useState(false);
  const [selectedDeadlineId, setSelectedDeadlineId] = useState(null);
  const [subscription, setSubscription] = useState(null);

  useEffect(() => {
    const stored = readStorage(ALERT_STORAGE_KEY, null);
    if (stored && Array.isArray(stored.deadlineIds)) {
      setSubscription(stored);
    }
  }, []);

  const handleSaveSubscription = (record) => {
    setSubscription(record);
    writeStorage(ALERT_STORAGE_KEY, record);
  };

  const handleRemoveSubscription = () => {
    setSubscription(null);
    removeStorage(ALERT_STORAGE_KEY);
  };

  const openAlertFor = (deadlineId) => {
    setSelectedDeadlineId(deadlineId);
    setAlertDrawerOpen(true);
  };

  const toggleChecklistItem = (id) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const visibleDeadlines = filterDeadlines(TAX_DEADLINES, organismFilter);

  return (
    <section
      id="vencimientos"
      className="scroll-mt-16 py-12 md:py-16 bg-surface/95 border-b border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Columna izquierda: Vencimientos, Alertas y Checklist */}
          <ScrollReveal className="lg:col-span-6 flex flex-col gap-4 min-w-0">
            <SectionHeader
              eyebrow="Centro de Recursos"
              title="Agenda de Vencimientos Clave"
              description="Referencia mensual para comercios y PyMEs de Tucumán. Configurá alertas según tu CUIT o descargá el checklist operativo."
            />

            {/* Banner compacto de alertas */}
            <div className="rounded-card bg-surface-canvas border border-border-subtle p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3 min-w-0">
                <span
                  className={`w-9 h-9 rounded-btn inline-flex items-center justify-center shrink-0 ${subscription
                    ? 'bg-success-bg text-success'
                    : 'bg-primary-light text-primary'
                    }`}
                >
                  {subscription ? (
                    <BellRing className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Bell className="w-4 h-4" aria-hidden="true" />
                  )}
                </span>
                <div className="min-w-0">
                  {subscription ? (
                    <>
                      <p className="text-sm font-bold text-text-primary truncate">
                        Alertas guardadas para {subscription.name}
                      </p>
                      <p className="text-xs text-text-secondary tabular-nums mt-0.5">
                        {subscription.deadlineIds.length}{' '}
                        {subscription.deadlineIds.length === 1 ? 'vencimiento' : 'vencimientos'} ·
                        CUIT: {subscription.cuitEnding} · {subscription.channel}
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-sm font-bold text-text-primary">
                        Recordatorios 72 hs antes de cada cierre
                      </p>
                      <p className="text-xs text-text-secondary mt-0.5">
                        Configurá tus vencimientos y activalos por WhatsApp con el estudio.
                      </p>
                    </>
                  )}
                </div>
              </div>

              <Button
                variant="secondary"
                size="sm"
                onClick={() => openAlertFor(null)}
                className="shrink-0"
              >
                <Bell className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                <span>{subscription ? 'Gestionar alertas' : 'Activar alertas'}</span>
              </Button>
            </div>

            {/* Filtros de organismos + toggle checklist */}
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div
                role="group"
                aria-label="Filtrar vencimientos por organismo"
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-surface-alt border border-border-subtle"
              >
                {DEADLINE_FILTERS.map((opt) => {
                  const active = organismFilter === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setOrganismFilter(opt.id)}
                      className={`relative px-3 py-1.5 min-h-[34px] rounded-lg text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${active ? 'text-on-primary' : 'text-text-secondary hover:text-text-primary'
                        }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="deadline-filter-pill"
                          transition={{ duration: 0.2, ease: EASE_EXECUTIVE }}
                          className="absolute inset-0 rounded-lg bg-primary shadow-sm"
                        />
                      )}
                      <span className="relative z-10">{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setShowChecklist((prev) => !prev)}
                aria-expanded={showChecklist}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-primary hover:text-primary-hover min-h-[36px] px-2 rounded-lg hover:bg-primary-light/40 transition-colors"
              >
                <CheckSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{showChecklist ? 'Ocultar checklist' : 'Ver checklist mensual'}</span>
              </button>
            </div>

            <MonthlyChecklist
              open={showChecklist}
              checkedIds={checkedIds}
              onToggleItem={toggleChecklistItem}
            />

            {/* Tarjetas de vencimientos */}
            <div className="space-y-3">
              <AnimatePresence mode="popLayout">
                {visibleDeadlines.map((item) => {
                  const isSubscribed = Boolean(subscription?.deadlineIds.includes(item.id));
                  return (
                    <motion.article
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: EASE_EXECUTIVE }}
                      className="bg-surface-canvas border border-border-subtle rounded-card p-4 sm:p-5 flex flex-col gap-3.5 hover:border-primary/40 transition-colors duration-150"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-bold mb-1 tabular-nums">
                          <span className={item.urgency === 'alta' ? 'text-warning' : 'text-primary'}>
                            {item.windowLabel}
                          </span>
                          <span className="text-text-muted" aria-hidden="true">
                            ·
                          </span>
                          <span className="text-text-secondary uppercase tracking-[0.04em]">
                            {item.organism}
                          </span>
                          {isSubscribed && (
                            <>
                              <span className="text-text-muted" aria-hidden="true">
                                ·
                              </span>
                              <span className="inline-flex items-center gap-1 text-success">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                Alerta configurada
                              </span>
                            </>
                          )}
                        </div>
                        <h3 className="font-sans text-base font-bold text-text-primary leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-[13.5px] leading-relaxed text-text-secondary mt-1">
                          {item.description}
                        </p>
                        <p className="text-xs text-text-muted mt-1.5">
                          <strong className="text-text-primary">Aplica a:</strong> {item.whoPaysIt}.
                        </p>
                      </div>

                      <div className="pt-3 border-t border-border-subtle flex flex-wrap items-center justify-between gap-2.5">
                        <button
                          type="button"
                          onClick={() => openAlertFor(item.id)}
                          className={`inline-flex items-center gap-1.5 rounded-btn px-3 py-1.5 min-h-[38px] text-xs font-semibold transition-colors duration-150 ${isSubscribed
                            ? 'bg-success-bg/75 border border-success/30 text-on-success-bg'
                            : 'bg-surface border border-border-subtle text-primary hover:border-primary hover:bg-primary-light/40'
                            }`}
                        >
                          <Bell className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{isSubscribed ? 'Editar alerta' : 'Recibir alerta'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onConsultDeadline(item.consultArea, item.title)}
                          className="group inline-flex items-center gap-1.5 text-xs font-semibold text-text-secondary hover:text-primary min-h-[38px] px-1.5 rounded-lg transition-colors"
                        >
                          <span>Consultar con el estudio</span>
                          <ArrowRight
                            className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
          </ScrollReveal>

          {/* Columna derecha: Preguntas frecuentes (FAQ) */}
          <ScrollReveal delay={0.06} className="lg:col-span-6 flex flex-col gap-4 min-w-0">
            <SectionHeader
              eyebrow="Dudas Frecuentes"
              title="Preguntas sobre nuestra forma de trabajo"
              description="Respuestas concretas sobre traspasos desde otro contador, atención digital y búsqueda de personal."
            />

            <div className="space-y-2.5">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.question}
                    className={`bg-surface-canvas border rounded-card overflow-hidden transition-colors duration-150 ${isOpen ? 'border-primary/40' : 'border-border-subtle'
                      }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${idx}`}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full text-left px-4 sm:px-5 py-3.5 min-h-[48px] flex items-center justify-between gap-3 font-sans text-sm sm:text-[15px] font-semibold text-text-primary hover:text-primary transition-colors"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-primary shrink-0 transition-transform duration-200 ease-executive ${isOpen ? 'rotate-180' : ''
                          }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${idx}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2, ease: EASE_EXECUTIVE }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 sm:px-5 pb-4 text-[13.5px] sm:text-sm leading-relaxed text-text-secondary">
                            {item.answer}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </div>

      <DeadlineAlertDrawer
        open={alertDrawerOpen}
        initialDeadlineId={selectedDeadlineId}
        existingSubscription={subscription}
        onClose={() => setAlertDrawerOpen(false)}
        onSaveSubscription={handleSaveSubscription}
        onRemoveSubscription={handleRemoveSubscription}
      />
    </section>
  );
}
