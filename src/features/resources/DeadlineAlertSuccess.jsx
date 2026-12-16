// DeadlineAlertSuccess.jsx — Vista de confirmación de alertas listas para activar por WhatsApp
import { Check, Copy, Send } from 'lucide-react';
import { STUDIO_INFO } from '@/data/studioConfig';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';

export function DeadlineAlertSuccess({
  savedRecord,
  selectedCount,
  alertMessage,
  alertWhatsAppUrl,
  copied,
  onCopy,
  onEdit,
  onClose,
}) {
  return (
    <div className="space-y-5">
      <Alert tone="success" title="Configuración guardada y lista para activar">
        Referencia <strong className="tabular-nums">{savedRecord.id}</strong> · {selectedCount}{' '}
        {selectedCount === 1 ? 'obligación' : 'obligaciones'} vía{' '}
        <strong>{savedRecord.channel}</strong>. Confirmá el alta enviando este mensaje por WhatsApp
        a la oficina.
      </Alert>

      <div className="space-y-2 border-y border-border-subtle py-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-[0.07em] text-text-secondary">
            Mensaje de alta para el estudio
          </span>
          <button
            type="button"
            onClick={onCopy}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline min-h-[34px] px-2"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" />
            ) : (
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{copied ? '¡Copiado!' : 'Copiar texto'}</span>
          </button>
        </div>
        <p className="text-sm leading-relaxed text-text-primary bg-surface-canvas p-3.5 rounded-btn border border-border-subtle">
          {alertMessage}
        </p>
      </div>

      <Button
        as="a"
        href={alertWhatsAppUrl}
        target="_blank"
        rel="noopener noreferrer"
        variant="primary"
        fullWidth
      >
        <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span>Activar alta por WhatsApp ({STUDIO_INFO.whatsappDisplay})</span>
      </Button>

      <div className="flex items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={onEdit}
          className="text-sm font-semibold text-primary hover:underline min-h-[40px]"
        >
          Editar selección
        </button>
        <button
          type="button"
          onClick={onClose}
          className="text-sm font-semibold text-text-secondary hover:text-text-primary min-h-[40px]"
        >
          Volver a vencimientos
        </button>
      </div>
    </div>
  );
}
