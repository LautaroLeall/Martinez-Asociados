// ContactSuccessStep.jsx — Paso 3 limpio: confirmación de plazo 24–48 hs, mensaje prearmado y Abrir WhatsApp
import { Check, CheckCircle2, Clock, Copy, RotateCcw } from 'lucide-react';
import { CONSULTATION_POLICY } from '@/data/studioConfig';
import { Button } from '@/components/ui/Button';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

export function ContactSuccessStep({
  savedLead,
  whatsappUrl,
  whatsappMessage,
  copied,
  onCopyMessage,
  onReset,
}) {
  return (
    <div className="space-y-4">
      {/* Confirmación concisa del plazo de atención (24 a 48 hs hábiles) */}
      <div className="rounded-btn bg-accent-bg/75 border border-accent/60 p-3.5 flex items-start gap-2.5">
        <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-0.5 text-[13px] leading-snug text-on-accent min-w-0">
          <p className="font-bold">
            Atención coordinada en {CONSULTATION_POLICY.responseWindow}
          </p>
          <p className="text-xs">
            Ref. <strong className="tabular-nums">{savedLead.id}</strong> · Canal:{' '}
            <strong>{savedLead.channel}</strong> · Abrí WhatsApp abajo para enviar el comprobante.
          </p>
        </div>
      </div>

      {/* Mensaje prearmado compacto */}
      <div className="rounded-btn bg-surface-canvas border border-border-subtle p-3.5 space-y-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-[0.07em] text-text-secondary inline-flex items-center gap-1.5 min-w-0">
            <CheckCircle2 className="w-3.5 h-3.5 text-success shrink-0" aria-hidden="true" />
            <span className="truncate">Mensaje prearmado</span>
          </span>
          <button
            type="button"
            onClick={() => onCopyMessage()}
            className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline whitespace-nowrap shrink-0 min-h-[30px] px-1.5"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-success shrink-0" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>{copied ? 'Copiado' : 'Copiar'}</span>
          </button>
        </div>
        <p className="text-[13px] leading-relaxed text-text-primary break-words">
          {whatsappMessage}
        </p>
      </div>

      {/* Acciones finales con botón corto */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 pt-1">
        <Button
          as="a"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="primary"
          size="md"
          className="flex-1"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span>Abrir WhatsApp</span>
        </Button>

        <Button variant="ghost" size="md" onClick={onReset}>
          <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Nueva consulta</span>
        </Button>
      </div>
    </div>
  );
}
