// ContactPaymentStep.jsx — Paso 2 compacto: Transferencia anticipada ($20.000) y confirmación obligatoria
import { ArrowLeft, Check, Copy, Landmark, ShieldCheck } from 'lucide-react';
import { CONSULTATION_POLICY } from '@/data/studioConfig';
import { useCopyFeedback } from '@/hooks/useCopyFeedback';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';

export function ContactPaymentStep({
  savedLead,
  paymentConfirmed,
  receiptNumber,
  paymentTouched,
  paymentValidation,
  isConfirmingPayment,
  onToggleConfirmed,
  onChangeReceipt,
  onSubmitPayment,
  onBackToStep1,
}) {
  const { bankDetails } = CONSULTATION_POLICY;
  const aliasCopy = useCopyFeedback();
  const cbuCopy = useCopyFeedback();

  return (
    <form onSubmit={onSubmitPayment} noValidate className="space-y-4">
      {/* Datos bancarios para transferencia de $20.000 */}
      <div className="rounded-card bg-surface-canvas border border-border-subtle p-4 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-border-subtle">
          <div className="flex items-center gap-2 text-primary min-w-0">
            <Landmark className="w-4 h-4 shrink-0" aria-hidden="true" />
            <p className="text-xs font-bold uppercase tracking-[0.07em]">
              Datos para transferir · Ref.{' '}
              <span className="tabular-nums">{savedLead.id}</span>
            </p>
          </div>
          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-primary text-on-primary text-xs sm:text-sm font-bold tabular-nums shrink-0">
            {CONSULTATION_POLICY.feeDisplay}
          </span>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
          <div>
            <dt className="text-[11px] font-bold uppercase tracking-[0.06em] text-text-muted">
              Titular
            </dt>
            <dd className="font-semibold text-text-primary mt-0.5">{bankDetails.accountHolder}</dd>
          </div>
          <div>
            <dt className="text-[11px] font-bold uppercase tracking-[0.06em] text-text-muted">
              Banco / CUIT
            </dt>
            <dd className="font-semibold text-text-primary mt-0.5 tabular-nums">
              {bankDetails.bankName} · {bankDetails.cuit}
            </dd>
          </div>

          <div className="rounded-btn bg-surface border border-border-subtle px-3 py-2 flex items-center justify-between gap-2 min-w-0">
            <div className="min-w-0">
              <dt className="text-[11px] font-bold uppercase tracking-[0.06em] text-text-muted">
                Alias
              </dt>
              <dd className="font-bold text-primary text-xs sm:text-sm truncate select-all">
                {bankDetails.alias}
              </dd>
            </div>
            <button
              type="button"
              onClick={() => aliasCopy.copyText(bankDetails.alias)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-primary-light/60 hover:bg-primary-light text-primary text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
            >
              {aliasCopy.copied ? (
                <Check className="w-3.5 h-3.5 text-success shrink-0" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              )}
              <span>{aliasCopy.copied ? 'Copiado' : 'Copiar'}</span>
            </button>
          </div>

          <div className="rounded-btn bg-surface border border-border-subtle px-3 py-2 flex items-center justify-between gap-2 min-w-0">
            <div className="min-w-0">
              <dt className="text-[11px] font-bold uppercase tracking-[0.06em] text-text-muted">
                CBU / CVU
              </dt>
              <dd className="font-bold text-primary text-xs sm:text-sm truncate tabular-nums select-all">
                {bankDetails.cbu}
              </dd>
            </div>
            <button
              type="button"
              onClick={() => cbuCopy.copyText(bankDetails.cbu)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-primary-light/60 hover:bg-primary-light text-primary text-xs font-semibold whitespace-nowrap shrink-0 transition-colors"
            >
              {cbuCopy.copied ? (
                <Check className="w-3.5 h-3.5 text-success shrink-0" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              )}
              <span>{cbuCopy.copied ? 'Copiado' : 'Copiar'}</span>
            </button>
          </div>
        </dl>
      </div>

      {/* Comprobante opcional */}
      <Field
        id="payment-receipt"
        label="N° de operación o comprobante (opcional)"
        placeholder="Ej: OP-948271"
        value={receiptNumber}
        onChange={(event) => onChangeReceipt(event.target.value)}
        touched={paymentTouched && receiptNumber.trim().length > 0}
        valid={receiptNumber.trim().length > 0 && !paymentValidation.errors.receiptNumber}
        error={paymentTouched ? paymentValidation.errors.receiptNumber : null}
      />

      {/* Checkbox obligatorio para habilitar WhatsApp */}
      <label
        className={`flex items-start gap-2.5 rounded-btn p-3 border cursor-pointer transition-colors ${paymentConfirmed
          ? 'bg-accent-bg/70 border-primary'
          : paymentTouched && paymentValidation.errors.confirmed
            ? 'bg-error-bg/40 border-error'
            : 'bg-surface border-border-subtle hover:border-primary/60'
          }`}
      >
        <input
          type="checkbox"
          checked={paymentConfirmed}
          onChange={(event) => onToggleConfirmed(event.target.checked)}
          className="mt-0.5 w-4 h-4 accent-[#08565E] shrink-0"
        />
        <span className="text-[13px] leading-snug text-text-primary">
          Confirmo que transferí <strong>{CONSULTATION_POLICY.feeDisplay}</strong> y tengo el
          comprobante listo para enviar.
        </span>
      </label>

      {paymentTouched && paymentValidation.errors.confirmed && (
        <Alert tone="error">{paymentValidation.errors.confirmed}</Alert>
      )}

      <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-2.5 pt-1">
        <Button variant="ghost" size="sm" onClick={onBackToStep1}>
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Editar datos</span>
        </Button>

        <Button
          type="submit"
          variant="primary"
          size="md"
          disabled={isConfirmingPayment}
          className="sm:flex-1"
        >
          <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>
            {isConfirmingPayment ? 'Confirmando...' : 'Confirmar transferencia'}
          </span>
        </Button>
      </div>
    </form>
  );
}
