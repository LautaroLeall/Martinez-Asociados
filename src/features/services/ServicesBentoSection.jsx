// ServicesBentoSection.jsx — Bento Grid asimétrico (2+3) con proporción calibrada y Framer Motion
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, ReceiptText } from 'lucide-react';
import { SERVICE_MODULES } from '@/data/servicesData';
import { EASE_EXECUTIVE } from '@/lib/motion';
import { ScrollReveal, StaggerItem } from '@/components/ui/ScrollReveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ServiceDetailDrawer } from './ServiceDetailDrawer';
import { SERVICE_ICONS } from './serviceIcons';

export function ServicesBentoSection({ onConsultArea, onStartDiagnostic }) {
  const [activeServiceId, setActiveServiceId] = useState(null);

  return (
    <section
      id="servicios"
      className="scroll-mt-16 py-12 md:py-16 bg-surface-canvas/85 border-b border-border-subtle"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <SectionHeader
            eyebrow="Ecosistema Integral"
            title="Cinco áreas integradas bajo un mismo criterio"
          />
          <p className="text-sm leading-relaxed text-text-secondary max-w-md">
            Abrí <strong className="text-text-primary">“Ver detalle”</strong> en cualquier área para
            conocer metodología, requisitos y el profesional a cargo.
          </p>
        </ScrollReveal>

        {/* Bento Grid asimétrico: 2 tarjetas anchas arriba (3+3) y 3 abajo (2+2+2) */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 lg:gap-5 items-stretch">
          {SERVICE_MODULES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.id] ?? ReceiptText;
            const colSpan = service.featured ? 'md:col-span-3' : 'md:col-span-2';
            const padClass = service.featured ? 'p-5 sm:p-6' : 'p-5';

            return (
              <StaggerItem key={service.id} index={index} className={`${colSpan} flex`}>
                <motion.article
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.18, ease: EASE_EXECUTIVE }}
                  className={`${padClass} w-full surface-card hover:border-primary/40 hover:shadow-card-hover flex flex-col justify-between gap-5 min-w-0`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="w-10 h-10 rounded-btn bg-primary-light text-primary inline-flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>

                      <button
                        type="button"
                        onClick={() => setActiveServiceId(service.id)}
                        className="inline-flex items-center justify-center text-[13px] font-semibold text-primary bg-primary-light/55 hover:bg-primary hover:text-on-primary min-h-[36px] px-3 rounded-btn transition-colors duration-150 ease-executive whitespace-nowrap shrink-0"
                      >
                        Ver detalle
                      </button>
                    </div>

                    <p className="text-xs font-semibold text-text-muted tabular-nums mb-0.5">
                      {service.order}. {service.eyebrow}
                    </p>
                    <h3 className="font-sans text-base sm:text-[17px] font-bold leading-snug text-text-primary">
                      {service.title}
                    </h3>
                    <p className="text-[13.5px] leading-relaxed text-text-secondary mt-1.5">
                      {service.summary}
                    </p>

                    <ul className="mt-3.5 space-y-1.5 text-[13.5px] leading-snug text-text-primary">
                      {service.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <Check
                            className="w-4 h-4 text-success shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <footer className="pt-3.5 border-t border-border-subtle flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onConsultArea(service.targetArea, service.title)}
                      className="group inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-primary hover:text-primary-hover min-h-[36px] rounded-lg transition-colors duration-150"
                    >
                      <span>Consultar por esta área</span>
                      <ArrowRight
                        className="w-4 h-4 shrink-0 transition-transform duration-200 ease-executive group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </button>
                  </footer>
                </motion.article>
              </StaggerItem>
            );
          })}
        </div>
      </div>

      <ServiceDetailDrawer
        serviceId={activeServiceId}
        onSelectService={setActiveServiceId}
        onClose={() => setActiveServiceId(null)}
        onConsultArea={onConsultArea}
        onStartDiagnostic={onStartDiagnostic}
      />
    </section>
  );
}
