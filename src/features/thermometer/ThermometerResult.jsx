// ThermometerResult.jsx — Respuesta diagnóstica concreta, hallazgos críticos, plan en 3 pasos y WhatsApp
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  RotateCcw,
  UserCheck,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { EASE_EXECUTIVE } from '@/lib/motion';

export function ThermometerResult({
  result,
  copied,
  onCopySummary,
  onEditAnswers,
  onReset,
  onApplyToContact,
}) {
  return (
    <div className="space-y-5">
      {/* Cabecera diagnóstica con puntaje y estado */}
      <div className="bg-surface border border-border-subtle rounded-card p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.09em] text-accent-gold">
              Diagnóstico personalizado
              {result.profile.name ? ` · ${result.profile.name}` : ''}
              {result.profile.businessName ? ` (${result.profile.businessName})` : ''}
            </p>
            <h3 className="font-serif text-2xl font-semibold text-primary mt-0.5 leading-tight">
              {result.maturityLevel}
            </h3>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-xs font-semibold text-text-secondary">Índice de orden PyME</p>
            <p className="font-serif text-2xl font-semibold text-text-primary tabular-nums leading-tight">
              {result.totalScore} / 100
            </p>
          </div>
        </div>

        <div className="w-full h-2.5 bg-surface-alt rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${result.totalScore}%` }}
            transition={{ duration: 0.65, ease: EASE_EXECUTIVE }}
            className="h-full rounded-full bg-primary"
          />
        </div>

        <p className="text-sm leading-relaxed text-text-secondary">{result.maturitySummary}</p>

        {/* Resumen de pilares y ramas evaluadas */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {result.pillars.map((item) => (
            <div
              key={item.id}
              className="rounded-btn bg-surface-canvas border border-border-subtle px-3 py-2 flex items-center justify-between gap-2 min-w-0"
            >
              <span className="text-xs font-semibold text-text-secondary shrink-0">
                {item.pillar}
              </span>
              <span className="text-xs font-semibold text-primary truncate text-right">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Puntos críticos detectados + Plan de acción en 3 pasos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-surface border border-border-subtle rounded-card p-5 space-y-3">
          <div className="flex items-center gap-2 text-warning">
            <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <p className="text-[11px] font-bold uppercase tracking-[0.09em]">
              Puntos críticos detectados
            </p>
          </div>
          <ul className="space-y-2.5 text-[13.5px] leading-relaxed text-text-primary">
            {result.criticalFindings.map((finding) => (
              <li key={finding} className="flex items-start gap-2">
                <span className="text-warning font-bold shrink-0" aria-hidden="true">
                  ·
                </span>
                <span>{finding}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-surface border border-border-subtle rounded-card p-5 space-y-3">
          <div className="flex items-center gap-2 text-primary">
            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <p className="text-[11px] font-bold uppercase tracking-[0.09em]">
              Plan de acción recomendado
            </p>
          </div>
          <ol className="space-y-3">
            {result.actionPlan.map((step) => (
              <li key={step.phase} className="space-y-0.5">
                <p className="text-xs font-bold text-primary">{step.phase}</p>
                <p className="text-[13.5px] leading-snug text-text-secondary">{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Derivación profesional + Resumen para WhatsApp */}
      <div className="bg-surface border border-border-subtle rounded-card p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border-subtle">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-btn bg-primary-light text-primary inline-flex items-center justify-center shrink-0">
              <UserCheck className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-bold text-text-primary">
                Referente sugerido: <span className="text-primary">{result.suggestedLead}</span>
              </p>
              <p className="text-xs text-text-secondary truncate">
                Área: {result.suggestedArea} · Equipo: {result.supportTeam}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCopySummary}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary-hover min-h-[34px] px-2.5 rounded-lg bg-primary-light/45 transition-colors"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{copied ? '¡Copiado!' : 'Copiar'}</span>
          </button>
        </div>

        <p className="text-[13px] leading-relaxed text-text-secondary bg-surface-canvas p-3 rounded-btn border border-border-subtle">
          {result.whatsappMessage}
        </p>
      </div>

      {/* Acciones finales */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
        <div className="flex items-center justify-center sm:justify-start gap-2">
          <Button variant="ghost" size="sm" onClick={onEditAnswers}>
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Editar respuestas</span>
          </Button>
          <Button variant="ghost" size="sm" onClick={onReset}>
            <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Reiniciar</span>
          </Button>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <Button
            variant="secondary"
            size="md"
            onClick={() => onApplyToContact(result.suggestedArea, result.contactContextSummary)}
          >
            <span>Cargar en contacto</span>
          </Button>

          <Button
            as="a"
            href={result.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="primary"
            size="md"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Enviar por WhatsApp</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
