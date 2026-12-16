// ServiceDetailDrawer.jsx — Drawer editorial con transición Framer Motion y selector de áreas
import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, CheckCircle2, ReceiptText } from 'lucide-react';
import { SERVICE_MODULES } from '@/data/servicesData';
import { EASE_EXECUTIVE } from '@/lib/motion';
import { Button } from '@/components/ui/Button';
import { Drawer } from '@/components/ui/Drawer';
import { SERVICE_ICONS } from './serviceIcons';

function LeadAvatar({ name, photo }) {
  const [failed, setFailed] = useState(false);
  const initials = name
    .replace(/^(CPN|Lic\.)\s+/i, '')
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  if (photo && !failed) {
    return (
      <img
        src={photo}
        alt={name}
        width={48}
        height={48}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="w-12 h-12 rounded-full object-cover object-top border-2 border-primary shrink-0"
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className="w-12 h-12 rounded-full bg-primary text-on-primary font-serif text-base font-semibold inline-flex items-center justify-center shrink-0"
    >
      {initials}
    </span>
  );
}

export function ServiceDetailDrawer({
  serviceId,
  onSelectService,
  onClose,
  onConsultArea,
  onStartDiagnostic,
}) {
  const tabRefs = useRef([]);
  const activeService = SERVICE_MODULES.find((mod) => mod.id === serviceId) ?? null;
  const ActiveIcon = activeService ? (SERVICE_ICONS[activeService.id] ?? ReceiptText) : ReceiptText;

  const handleSwitcherKeyDown = (event, index) => {
    const count = SERVICE_MODULES.length;
    let nextIndex = null;

    if (event.key === 'ArrowRight') nextIndex = (index + 1) % count;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + count) % count;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = count - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      onSelectService(SERVICE_MODULES[nextIndex].id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <Drawer
      open={Boolean(activeService)}
      onClose={onClose}
      eyebrow={activeService ? `${activeService.order}. ${activeService.eyebrow}` : ''}
      title={activeService?.title ?? ''}
      icon={<ActiveIcon className="w-5 h-5" aria-hidden="true" />}
      widthClass="max-w-[560px]"
      headerExtra={
        activeService ? (
          <div
            role="tablist"
            aria-label="Cambiar área de servicio"
            className="flex flex-wrap items-center gap-1.5"
          >
            {SERVICE_MODULES.map((mod, index) => {
              const selected = mod.id === activeService.id;
              return (
                <button
                  key={mod.id}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => onSelectService(mod.id)}
                  onKeyDown={(event) => handleSwitcherKeyDown(event, index)}
                  className={`relative shrink-0 px-3 py-1.5 min-h-[34px] rounded-btn text-xs font-semibold whitespace-nowrap transition-colors duration-150 ${selected
                    ? 'text-on-primary'
                    : 'bg-surface-canvas border border-border-subtle text-text-secondary hover:border-primary hover:text-primary'
                    }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="service-drawer-tab"
                      transition={{ duration: 0.2, ease: EASE_EXECUTIVE }}
                      className="absolute inset-0 rounded-btn bg-primary"
                    />
                  )}
                  <span className="relative z-10">{mod.shortLabel}</span>
                </button>
              );
            })}
          </div>
        ) : null
      }
      footer={
        activeService ? (
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <Button
              variant="primary"
              className="flex-1"
              onClick={() => {
                const { targetArea, title } = activeService;
                onClose();
                onConsultArea(targetArea, title);
              }}
            >
              <span>Consultar por {activeService.shortLabel}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                onClose();
                onStartDiagnostic();
              }}
            >
              <span>Hacer Diagnóstico</span>
            </Button>
          </div>
        ) : null
      }
    >
      <AnimatePresence mode="wait" initial={false}>
        {activeService && (
          <motion.div
            key={activeService.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: EASE_EXECUTIVE }}
            className="divide-y divide-border-subtle"
          >
            <div className="pb-5 space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.09em] text-primary">
                En palabras simples
              </p>
              <p className="text-[15px] leading-relaxed text-text-primary border-l-2 border-primary pl-3.5">
                {activeService.plainLanguageIntro}
              </p>
              <p className="text-sm leading-relaxed text-text-secondary">
                <strong className="text-text-primary">Aplicación práctica:</strong>{' '}
                {activeService.everydayExample}
              </p>
            </div>

            <div className="py-5 space-y-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.09em] text-primary">
                Qué incluye concretamente
              </p>
              <ul className="space-y-2.5 text-sm leading-relaxed text-text-primary">
                {activeService.detailedBullets.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-success shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-text-secondary pt-1">
                <strong className="text-text-primary">Ideal para:</strong>{' '}
                {activeService.idealStages.join(' · ')}
              </p>
            </div>

            <div className="py-5 space-y-3.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.09em] text-primary">
                Metodología de trabajo
              </p>
              <ol className="space-y-3">
                {activeService.methodology.map((step) => (
                  <li key={step.stepTitle} className="space-y-0.5">
                    <p className="text-sm font-bold text-text-primary tabular-nums">
                      {step.stepTitle}
                    </p>
                    <p className="text-[13.5px] leading-relaxed text-text-secondary">
                      {step.stepDesc}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="py-5 space-y-2.5">
              <p className="text-[11px] font-bold uppercase tracking-[0.09em] text-primary">
                Qué necesitás para empezar
              </p>
              <ul className="space-y-2 text-[13.5px] leading-relaxed text-text-secondary">
                {activeService.whatYouNeedToStart.map((req) => (
                  <li key={req} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 flex items-center gap-3.5">
              <LeadAvatar name={activeService.leadName} photo={activeService.leadPhoto} />
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.09em] text-accent-gold">
                  Especialista a cargo
                </p>
                <p className="font-serif text-base font-semibold text-text-primary leading-snug mt-0.5">
                  {activeService.leadName}
                </p>
                <p className="text-xs text-text-secondary leading-snug">{activeService.leadRole}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Drawer>
  );
}
