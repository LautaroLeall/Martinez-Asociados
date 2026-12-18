// ContactForm.jsx — Formulario estricto de 3 pasos ($20.000 anticipado + Excel/Sheets + desbloqueo WhatsApp)
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Mail, Phone, ShieldCheck } from 'lucide-react';
import {
  CONSULTATION_CHANNELS,
  CONSULTATION_POLICY,
  SERVICE_AREAS,
} from '@/data/studioConfig';
import { MAX_CONTACT_NOTES_LENGTH } from '@/lib/validators';
import { useContactForm } from '@/hooks/useContactForm';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import { EASE_EXECUTIVE } from '@/lib/motion';
import { ContactPaymentStep } from './ContactPaymentStep';
import { ContactSuccessStep } from './ContactSuccessStep';
import { ContactTopicPicker } from './ContactTopicPicker';

const STEPS_META = [
  { num: 1, shortLabel: 'Datos', label: 'Datos y motivo' },
  { num: 2, shortLabel: 'Pago', label: `Transferencia (${CONSULTATION_POLICY.feeDisplay})` },
  { num: 3, shortLabel: 'WhatsApp', label: 'WhatsApp habilitado' },
];

export function ContactForm({
  preselectedArea,
  prefillReason,
  diagnosticContext,
  highlightToken,
  onAreaChange,
  onClearContext,
}) {
  const form = useContactForm({
    preselectedArea,
    prefillReason,
    diagnosticContext,
    highlightToken,
    onClearContext,
  });

  return (
    <div
      className={`bg-surface border rounded-panel p-4 sm:p-6 shadow-card-hover flex flex-col gap-4 transition-colors duration-200 ${form.highlighted ? 'border-primary ring-2 ring-primary/15' : 'border-border-subtle'
        }`}
    >
      {/* Cabecera */}
      <div className="space-y-1">
        <p className="text-[11px] font-bold uppercase tracking-[0.09em] text-primary">
          Consulta Profesional · Sistema de Turnos
        </p>
        <h2 className="font-serif text-[clamp(1.4rem,2.2vw,1.9rem)] font-semibold leading-tight tracking-[-0.015em] text-text-primary">
          Coordiná tu consulta con el estudio
        </h2>
      </div>

      {/* Aviso obligatorio visible desde el inicio ($20.000 + transferencia + 24 a 48 hs hábiles) */}
      <div className="rounded-btn bg-accent-bg/75 border border-accent/60 p-3 sm:p-3.5 flex items-start gap-2.5">
        <ShieldCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs sm:text-[13px] leading-relaxed text-on-accent">
          <strong>Consulta profesional: {CONSULTATION_POLICY.feeDisplay}</strong> (pago anticipado
          por transferencia). Atención coordinada en{' '}
          <strong>{CONSULTATION_POLICY.responseWindow}</strong> por WhatsApp, Mail o Google Meet.
        </p>
      </div>

      {/* Stepper secuencial de 3 pasos (etiquetas cortas en móvil 360px) */}
      <ol
        aria-label="Pasos del proceso de consulta"
        className="grid grid-cols-3 gap-1.5 sm:gap-2 text-xs"
      >
        {STEPS_META.map((item) => {
          const isCurrent = form.step === item.num;
          const isDone = form.step > item.num;
          return (
            <li
              key={item.num}
              className={`rounded-btn px-2 sm:px-2.5 py-2 border flex items-center justify-center sm:justify-start gap-1.5 min-w-0 transition-colors ${isCurrent
                ? 'bg-primary text-on-primary border-primary font-bold'
                : isDone
                  ? 'bg-accent-bg border-accent/60 text-on-accent font-semibold'
                  : 'bg-surface-canvas border-border-subtle text-text-muted font-medium'
                }`}
            >
              <span className="w-5 h-5 rounded-full bg-black/10 inline-flex items-center justify-center text-[11px] shrink-0 tabular-nums">
                {isDone ? <Check className="w-3 h-3" aria-hidden="true" /> : item.num}
              </span>
              <span className="sm:hidden truncate">{item.shortLabel}</span>
              <span className="hidden sm:inline truncate">{item.label}</span>
            </li>
          );
        })}
      </ol>

      {diagnosticContext && form.step === 1 && (
        <Alert
          tone="info"
          action={
            <button
              type="button"
              onClick={onClearContext}
              className="text-xs font-semibold text-primary hover:underline px-1.5 py-1"
            >
              Quitar
            </button>
          }
        >
          <strong className="text-primary">Diagnóstico PyME vinculado:</strong> {diagnosticContext}
        </Alert>
      )}

      <AnimatePresence mode="wait" initial={false}>
        {form.step === 1 && (
          <motion.form
            key="step-1"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2, ease: EASE_EXECUTIVE }}
            onSubmit={form.handleSubmitStep1}
            noValidate
            className="space-y-4"
          >
            {/* 1. Área obligatoria */}
            <div className="space-y-2.5">
              <span className="text-sm font-semibold text-text-primary block">
                1. Área a la que te comunicás <span className="text-primary">*</span>
              </span>
              <div
                role="group"
                aria-label="Seleccionar área de consulta"
                className="flex flex-wrap gap-2"
              >
                {SERVICE_AREAS.map((area) => {
                  const active = preselectedArea === area;
                  return (
                    <button
                      key={area}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onAreaChange(area)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 min-h-[38px] text-[12.5px] font-semibold whitespace-nowrap transition-colors duration-150 ${active
                        ? 'bg-primary border border-primary text-on-primary shadow-sm'
                        : 'bg-surface border border-border-subtle text-text-secondary hover:border-primary hover:text-primary'
                        }`}
                    >
                      {active && <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                      <span>{area}</span>
                    </button>
                  );
                })}
              </div>
              {form.touched.area && form.validation.errors.area && (
                <p role="alert" className="text-xs font-medium text-error">
                  {form.validation.errors.area}
                </p>
              )}
            </div>

            {/* 2. Nombre y Apellido separados (obligatorios) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field
                id="contact-first-name"
                inputRef={form.firstNameInputRef}
                label="Nombre"
                required
                autoComplete="given-name"
                placeholder="Ej: Martín"
                value={form.values.firstName}
                onChange={(event) => form.handleFieldChange('firstName', event.target.value)}
                onBlur={() => form.handleFieldBlur('firstName')}
                touched={form.touched.firstName}
                valid={form.validation.fields.firstName.valid}
                shake={form.shake.firstName}
                error={form.validation.errors.firstName}
              />

              <Field
                id="contact-last-name"
                label="Apellido"
                required
                autoComplete="family-name"
                placeholder="Ej: González"
                value={form.values.lastName}
                onChange={(event) => form.handleFieldChange('lastName', event.target.value)}
                onBlur={() => form.handleFieldBlur('lastName')}
                touched={form.touched.lastName}
                valid={form.validation.fields.lastName.valid}
                shake={form.shake.lastName}
                error={form.validation.errors.lastName}
              />
            </div>

            {/* 3. Correo electrónico (obligatorio) y WhatsApp / Teléfono (381) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field
                id="contact-email"
                label="Correo electrónico"
                required
                type="email"
                autoComplete="email"
                placeholder="martin@empresa.com"
                icon={<Mail className="w-4 h-4" />}
                value={form.values.email}
                onChange={(event) => form.handleFieldChange('email', event.target.value)}
                onBlur={() => form.handleFieldBlur('email')}
                touched={form.touched.email}
                valid={form.validation.fields.email.valid}
                shake={form.shake.email}
                error={form.validation.errors.email}
              />

              <Field
                id="contact-phone"
                label="WhatsApp / Teléfono (Tucumán 381)"
                required
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="381 555-1234"
                icon={<Phone className="w-4 h-4" />}
                value={form.values.phone}
                onChange={(event) => form.handleFieldChange('phone', event.target.value)}
                onBlur={() => form.handleFieldBlur('phone')}
                touched={form.touched.phone}
                valid={form.validation.fields.phone.valid}
                shake={form.shake.phone}
                error={form.validation.errors.phone}
                className="tabular-nums"
              />
            </div>

            {/* 4. Canal preferido de atención (WhatsApp / Mail / Google Meet) */}
            <div className="space-y-2">
              <span className="text-sm font-semibold text-text-primary block">
                Canal preferido de atención <span className="text-primary">*</span>
              </span>
              <div
                role="group"
                aria-label="Canal preferido de atención"
                className="grid grid-cols-1 sm:grid-cols-3 gap-2"
              >
                {CONSULTATION_CHANNELS.map((ch) => {
                  const active = form.values.channel === ch.value;
                  return (
                    <button
                      key={ch.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => form.handleFieldChange('channel', ch.value)}
                      className={`rounded-btn px-3 py-2.5 text-left border transition-colors duration-150 ${active
                        ? 'bg-primary-light border-primary text-on-primary-light'
                        : 'bg-surface border-border-subtle text-text-secondary hover:border-primary hover:text-text-primary'
                        }`}
                    >
                      <span className="flex items-center justify-between gap-1 text-[13px] font-bold">
                        <span>{ch.label}</span>
                        {active && <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                      </span>
                      <span className="block text-[11px] opacity-85 mt-0.5 leading-snug">
                        {ch.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Motivo de la consulta (chips sugeridos + texto libre obligatorio) */}
            <div className="space-y-2.5">
              <ContactTopicPicker
                area={preselectedArea}
                areaConfig={form.areaConfig}
                selectedTopicIds={form.selectedTopicIds}
                onToggleTopic={form.toggleTopic}
              />

              <Field
                as="textarea"
                id="contact-reason"
                rows={3}
                label="Motivo de la consulta"
                required={form.selectedTopicIds.length === 0}
                hint={
                  form.values.reason.length > 420
                    ? `${form.values.reason.length} / ${MAX_CONTACT_NOTES_LENGTH} caracteres`
                    : 'Podés elegir temas arriba y sumar el detalle de tu caso.'
                }
                placeholder={form.areaConfig.placeholderReason}
                value={form.values.reason}
                onChange={(event) => form.handleFieldChange('reason', event.target.value)}
                onBlur={() => form.handleFieldBlur('reason')}
                touched={form.touched.reason}
                valid={form.validation.fields.reason.valid}
                shake={form.shake.reason}
                error={form.validation.errors.reason}
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="md"
              fullWidth
              disabled={form.isSavingStep1}
              className="group"
            >
              <span>{form.isSavingStep1 ? 'Registrando...' : 'Pasar al pago'}</span>
              <ArrowRight
                className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Button>
          </motion.form>
        )}

        {form.step === 2 && form.savedLead && (
          <motion.div
            key="step-2"
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2, ease: EASE_EXECUTIVE }}
          >
            <ContactPaymentStep
              savedLead={form.savedLead}
              paymentConfirmed={form.paymentConfirmed}
              receiptNumber={form.receiptNumber}
              paymentTouched={form.paymentTouched}
              paymentValidation={form.paymentValidation}
              isConfirmingPayment={form.isConfirmingPayment}
              onToggleConfirmed={form.setPaymentConfirmed}
              onChangeReceipt={form.setReceiptNumber}
              onSubmitPayment={form.handleConfirmPayment}
              onBackToStep1={form.handleEditStep1}
            />
          </motion.div>
        )}

        {form.step === 3 && form.whatsappUnlocked && form.savedLead && form.finalWhatsAppUrl && (
          <motion.div
            key="step-3"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: EASE_EXECUTIVE }}
          >
            <ContactSuccessStep
              savedLead={form.savedLead}
              whatsappUrl={form.finalWhatsAppUrl}
              whatsappMessage={form.finalWhatsAppMessage}
              copied={form.copied}
              onCopyMessage={form.handleCopyMessage}
              onReset={form.handleReset}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
