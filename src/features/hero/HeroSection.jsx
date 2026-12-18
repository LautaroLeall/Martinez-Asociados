// HeroSection.jsx — Portada editorial liviana, respirada y equilibrada al 100% de zoom
import { motion } from 'framer-motion';
import { Activity, ArrowRight, CalendarCheck2, Clock, ExternalLink, MapPin } from 'lucide-react';
import { HERO_COPY, HERO_WHAT_WE_DO } from '@/data/heroData';
import { CONSULTATION_POLICY, STUDIO_INFO } from '@/data/studioConfig';
import { getGoogleMapsUrl } from '@/lib/contact';
import { Button } from '@/components/ui/Button';
import { HeroEmblem3D } from './HeroEmblem3D';
import { EASE_EXECUTIVE } from '@/lib/motion';

export function HeroSection({ onStartDiagnostic, onGoToContact, onOpenServiceTab }) {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden min-h-[calc(100dvh-68px)] flex items-center py-8 sm:py-10 bg-transparent border-b border-border-subtle"
    >
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start lg:items-center">
          {/* Columna izquierda: Quiénes somos + Nuestros objetivos + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: EASE_EXECUTIVE }}
            className="lg:col-span-6 flex flex-col gap-4 min-w-0"
          >
            <div className="flex items-center gap-3">
              <HeroEmblem3D />
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.09em] text-primary">
                  {HERO_COPY.eyebrow}
                </p>
                <p className="text-xs text-text-muted mt-0.5">
                  {STUDIO_INFO.city}, {STUDIO_INFO.province}
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              <h1 className="font-serif text-[clamp(1.65rem,2.5vw,2.3rem)] font-semibold leading-[1.18] tracking-[-0.02em] text-text-primary">
                {HERO_COPY.headline}
              </h1>
              <p className="text-[13.5px] sm:text-sm leading-relaxed text-text-secondary max-w-[54ch]">
                {HERO_COPY.whoWeAre}
              </p>
            </div>

            {/* Bloque editorial limpio: Nuestros objetivos */}
            <div className="pt-3.5 border-t border-border-subtle space-y-2">
              <h2 className="font-sans text-[11px] font-bold uppercase tracking-[0.09em] text-primary">
                {HERO_COPY.objectivesTitle}
              </h2>
              <ul className="space-y-1.5 text-[13px] sm:text-[13.5px] leading-relaxed text-text-primary">
                {HERO_COPY.objectives.map((objective) => (
                  <li key={objective} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"
                    />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTAs principales sin atajo directo a WhatsApp */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
              <Button variant="primary" size="md" onClick={onStartDiagnostic} className="group">
                <Activity className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Hacer Diagnóstico PyME</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 transition-transform duration-200 ease-executive group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Button>

              <Button variant="secondary" size="md" onClick={onGoToContact}>
                <CalendarCheck2 className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>Agendar Consulta ({CONSULTATION_POLICY.feeDisplay})</span>
              </Button>
            </div>
          </motion.div>

          {/* Columna derecha: Qué hacemos (sintético) + Ubicación y horarios */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, delay: 0.04, ease: EASE_EXECUTIVE }}
            className="lg:col-span-6 lg:pl-10 lg:border-l lg:border-border-subtle flex flex-col gap-4 min-w-0"
          >
            <div className="space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.09em] text-primary">
                {HERO_COPY.whatWeDoEyebrow}
              </p>
              <p className="font-serif text-base sm:text-lg font-semibold text-text-primary leading-snug">
                {HERO_COPY.whatWeDoIntro}
              </p>
            </div>

            <div className="divide-y divide-border-subtle border-y border-border-subtle">
              {HERO_WHAT_WE_DO.map((item) => (
                <button
                  key={item.tabId}
                  type="button"
                  onClick={() => onOpenServiceTab(item.tabId)}
                  className="group w-full text-left py-3.5 flex items-center justify-between gap-4 transition-colors duration-150"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[11px] font-bold text-primary tabular-nums">
                        {item.order}
                      </span>
                      <span className="font-sans text-sm sm:text-[15px] font-bold text-text-primary group-hover:text-primary transition-colors">
                        {item.title}
                      </span>
                    </div>
                    <p className="text-xs sm:text-[13px] leading-snug text-text-secondary">
                      {item.description}
                    </p>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 text-primary shrink-0 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>

            {/* Ubicación y horarios integrados de forma sobria y compacta */}
            <div className="space-y-1.5 text-xs text-text-secondary pt-0.5">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={getGoogleMapsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-text-primary hover:text-primary inline-flex items-center gap-1 transition-colors"
                >
                  <span>
                    {STUDIO_INFO.streetAddress} ({STUDIO_INFO.crossStreets}) · {STUDIO_INFO.city}
                  </span>
                  <ExternalLink className="w-3 h-3 opacity-65 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="flex items-center gap-2 tabular-nums">
                <Clock className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                <span>{STUDIO_INFO.hoursShort}</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
