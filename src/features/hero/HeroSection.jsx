// HeroSection.jsx — Portada a pantalla completa (100dvh) calibrada al 100% de zoom
import { motion } from 'framer-motion';
import { Activity, ArrowRight, MapPin, MessageSquare } from 'lucide-react';
import { HERO_METRICS } from '@/data/heroData';
import { STUDIO_INFO } from '@/data/studioConfig';
import { Button } from '@/components/ui/Button';
import { InteractiveTilt3D } from '@/components/ui/InteractiveTilt3D';
import { HeroEmblem3D } from './HeroEmblem3D';
import { ManagementPreviewCard } from './ManagementPreviewCard';
import { EASE_EXECUTIVE } from '@/lib/motion';

export function HeroSection({ onStartDiagnostic, onOpenWhatsApp, onConsultArea }) {
  return (
    <section
      id="inicio"
      className="scroll-mt-20 relative overflow-hidden min-h-[calc(100dvh-68px)] flex items-center py-8 sm:py-10 lg:py-12 bg-surface-canvas/80 border-b border-border-subtle"
    >
      {/* Marca de agua geométrica estática en "X" (sobria, sin glows ni animaciones infinitas) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none select-none hidden lg:block absolute -top-10 right-6 w-64 h-64 text-primary opacity-[0.035]"
      >
        <path
          d="M32 32L208 208M208 32L32 208"
          stroke="currentColor"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <circle cx="120" cy="120" r="14" fill="#C59B47" />
      </svg>

      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* Columna izquierda: propuesta de valor */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.26, ease: EASE_EXECUTIVE }}
            className="lg:col-span-6 flex flex-col gap-4 min-w-0"
          >
            <div className="flex items-center gap-3.5">
              <HeroEmblem3D />
              <div className="min-w-0">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.09em] text-primary">
                  <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {STUDIO_INFO.streetAddress} · {STUDIO_INFO.city}
                  </span>
                </p>
                <p className="text-xs text-text-muted mt-0.5">
                  Asesores Contables · Atención presencial y digital
                </p>
              </div>
            </div>

            <h1 className="font-serif text-[clamp(1.875rem,3vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-text-primary">
              Ordenamos tus números y procesos para que tu PyME crezca con previsibilidad.
            </h1>

            <p className="text-sm sm:text-[15px] leading-relaxed text-text-secondary max-w-[54ch]">
              Desde un emprendimiento o comercio inicial hasta una empresa consolidada con equipo:
              integramos planificación impositiva, balances certificados, auditoría, procesos y
              selección de personal en Tucumán.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
              <Button variant="primary" size="md" onClick={onStartDiagnostic} className="group">
                <Activity className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Hacer Diagnóstico PyME (1 min)</span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 transition-transform duration-200 ease-executive group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Button>

              <Button variant="secondary" size="md" onClick={onOpenWhatsApp}>
                <MessageSquare className="w-4 h-4 text-whatsapp shrink-0" aria-hidden="true" />
                <span>Hablar por WhatsApp</span>
              </Button>
            </div>

            <dl className="pt-4 mt-1 border-t border-border-subtle grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-4">
              {HERO_METRICS.map((metric) => (
                <div key={metric.value} className="min-w-0">
                  <dt className="font-serif text-lg font-semibold text-primary tabular-nums leading-tight">
                    {metric.value}
                  </dt>
                  <dd className="text-xs sm:text-[13px] text-text-secondary mt-0.5 leading-snug">
                    {metric.label}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Columna derecha: Vista Rápida de Gestión con inclinación 3D interactiva */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, delay: 0.06, ease: EASE_EXECUTIVE }}
            className="lg:col-span-6 min-w-0"
          >
            <InteractiveTilt3D maxTilt={5}>
              <ManagementPreviewCard onConsultTabArea={onConsultArea} />
            </InteractiveTilt3D>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
