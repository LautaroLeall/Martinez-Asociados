// ThermometerResult.jsx — Diagnóstico compacto enfocado en puntos débiles y salto directo a Consulta
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { CONSULTATION_POLICY } from '@/data/studioConfig';
import { Button } from '@/components/ui/Button';
import { EASE_EXECUTIVE } from '@/lib/motion';

export function ThermometerResult({
  result,
  onEditAnswers,
  onReset,
  onApplyToContact,
}) {
  return (
    <div className="space-y-5">
      {/* 1. Puntos débiles y riesgos concretos detectados */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-warning">
            <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-[0.08em]">
              Puntos débiles detectados
            </p>
          </div>
          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-warning-bg text-on-warning-bg text-xs font-bold tabular-nums">
            {result.maturityLevel} · {result.totalScore}/100
          </span>
        </div>

        <ul className="divide-y divide-border-subtle border-y border-border-subtle text-[13.5px] sm:text-sm leading-relaxed text-text-primary">
          {result.criticalFindings.map((finding) => (
            <li key={finding} className="py-2.5 flex items-start gap-2.5">
              <AlertTriangle
                className="w-4 h-4 text-warning shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{finding}</span>
            </li>
          ))}
        </ul>

        <div className="space-y-1.5">
          <div className="w-full h-2 bg-surface-alt rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${result.totalScore}%` }}
              transition={{ duration: 0.55, ease: EASE_EXECUTIVE }}
              className="h-full rounded-full bg-primary"
            />
          </div>
          <p className="text-[13px] leading-relaxed text-text-secondary">
            {result.maturitySummary}
          </p>
        </div>
      </div>

      {/* 2. Plan de acción y derivación (estructura editorial sin tarjetas anidadas) */}
      <div className="pt-4 border-t border-border-subtle grid grid-cols-1 md:grid-cols-12 gap-5">
        <div className="md:col-span-7 space-y-2.5">
          <div className="flex items-center gap-2 text-primary">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <p className="text-[11px] font-bold uppercase tracking-[0.09em]">
              Plan recomendado
            </p>
          </div>
          <ol className="space-y-2.5">
            {result.actionPlan.map((step) => (
              <li key={step.phase} className="space-y-0.5">
                <p className="text-xs font-bold text-primary">{step.phase}</p>
                <p className="text-[13px] leading-snug text-text-secondary">{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="md:col-span-5 md:pl-5 md:border-l md:border-border-subtle space-y-2.5">
          <div className="flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-btn bg-primary-light text-primary inline-flex items-center justify-center shrink-0">
              <UserCheck className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.07em] text-text-muted">
                Referente sugerido
              </p>
              <p className="text-sm font-bold text-primary leading-snug">
                {result.suggestedLead}
              </p>
            </div>
          </div>

          <div className="text-xs text-text-secondary space-y-1">
            <p>
              <strong className="text-text-primary">Área:</strong> {result.suggestedArea}
            </p>
            <p>
              <strong className="text-text-primary">Soporte:</strong> {result.supportTeam}
            </p>
          </div>
        </div>
      </div>

      {/* 3. Cierre y conversión directa a Consulta ($20.000) */}
      <div className="rounded-card bg-dark-section text-on-dark-section p-4 sm:p-5 space-y-3.5">
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-accent shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-[13px] leading-relaxed text-on-dark-section/90">
            Llevamos tu diagnóstico prearmado al formulario. Consulta profesional:{' '}
            <strong className="text-white">{CONSULTATION_POLICY.feeDisplay}</strong> (transferencia
            anticipada) · Atención en{' '}
            <strong className="text-white">{CONSULTATION_POLICY.responseWindow}</strong>.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <button
              type="button"
              onClick={onEditAnswers}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-on-dark-section/80 hover:text-accent min-h-[36px] px-2 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Editar</span>
            </button>
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-on-dark-section/80 hover:text-accent min-h-[36px] px-2 rounded-lg transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reiniciar</span>
            </button>
          </div>

          <Button
            variant="accent"
            size="md"
            onClick={() =>
              onApplyToContact(
                result.suggestedArea,
                result.prefillReason,
                result.contactContextSummary
              )
            }
            className="group"
          >
            <span>Ir a consulta ({CONSULTATION_POLICY.feeDisplay})</span>
            <ArrowRight
              className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Button>
        </div>
      </div>
    </div>
  );
}
