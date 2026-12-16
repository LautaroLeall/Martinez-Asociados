// ContactForm.jsx — Formulario inteligente adaptativo por área, máscara (381) y vista previa WhatsApp
import { Check, Copy, Mail, Phone, RotateCcw } from 'lucide-react';
import {
  CONSULTATION_MODALITIES,
  CONSULTATION_URGENCIES,
  SERVICE_AREAS,
  STUDIO_INFO,
} from '@/data/studioConfig';
import { MAX_CONTACT_NOTES_LENGTH } from '@/lib/validators';
import { useContactForm } from '@/hooks/useContactForm';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { ContactTopicPicker } from './ContactTopicPicker';

export function ContactForm({
  preselectedArea,
  diagnosticContext,
  highlightToken,
  onAreaChange,
  onClearContext,
}) {
  const {
    areaConfig,
    selectedTopicIds,
    values,
    touched,
    shake,
    highlighted,
    validation,
    liveMessage,
    submittedRecord,
    lastSavedRecord,
    copied,
    nameInputRef,
    toggleTopic,
    handleFieldChange,
    handleFieldBlur,
    handleCopyMessage,
    handleSubmit,
    handleReset,
  } = useContactForm({
    preselectedArea,
    diagnosticContext,
    highlightToken,
    onClearContext,
  });

  return (
    <div
      className={`bg-surface border rounded-panel p-5 sm:p-6 shadow-card-hover flex flex-col gap-5 transition-colors duration-200 ${highlighted ? 'border-primary ring-2 ring-primary/15' : 'border-border-subtle'
        }`}
    >
      <div className="space-y-1">
        <p className="text-[11px] font-bold uppercase tracking-[0.09em] text-primary">
          Consulta Calificada
        </p>
        <h2 className="font-serif text-[clamp(1.5rem,2.3vw,2rem)] font-semibold leading-tight tracking-[-0.015em] text-text-primary">
          Hablemos de tu negocio
        </h2>
        <p className="text-sm leading-relaxed text-text-secondary">
          Elegí el área y qué querés averiguar para enviar tu consulta estructurada directo al
          WhatsApp del estudio ({STUDIO_INFO.whatsappDisplay}).
        </p>
      </div>

      {diagnosticContext && (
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
          <strong className="text-primary">Contexto vinculado:</strong> {diagnosticContext}
        </Alert>
      )}

      {lastSavedRecord && !submittedRecord && (
        <div className="rounded-btn bg-surface-canvas border border-border-subtle px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="text-text-secondary tabular-nums">
            Última consulta preparada:{' '}
            <strong className="text-text-primary">{lastSavedRecord.id}</strong> (
            {lastSavedRecord.area} · {lastSavedRecord.createdAt})
          </span>
          <button
            type="button"
            onClick={() => handleCopyMessage(lastSavedRecord.message)}
            className="text-primary font-semibold hover:underline"
          >
            Copiar resumen anterior
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Área de consulta + Motivos dinámicos */}
        <div className="space-y-2.5">
          <span className="text-sm font-semibold text-text-primary block">
            1. Área de consulta <span className="text-primary">*</span>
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
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 min-h-[40px] text-[13px] font-semibold whitespace-nowrap transition-colors duration-150 ${active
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

          <ContactTopicPicker
            area={preselectedArea}
            areaConfig={areaConfig}
            selectedTopicIds={selectedTopicIds}
            onToggleTopic={toggleTopic}
          />
        </div>

        {/* Nombre y Empresa */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field
            id="contact-name"
            inputRef={nameInputRef}
            label="Nombre y Apellido"
            required
            autoComplete="name"
            placeholder="Ej: Martín González"
            value={values.name}
            onChange={(event) => handleFieldChange('name', event.target.value)}
            onBlur={() => handleFieldBlur('name')}
            touched={touched.name}
            valid={validation.fields.name.valid}
            shake={shake.name}
            error={validation.errors.name}
          />

          <Field
            id="contact-company"
            label="Empresa / Rubro (opcional)"
            autoComplete="organization"
            placeholder="Ej: Distribuidora Norte / Comercio"
            value={values.company}
            onChange={(event) => handleFieldChange('company', event.target.value)}
          />
        </div>

        {/* Teléfono (381) y Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field
            id="contact-phone"
            label="Teléfono / WhatsApp (Tucumán 381)"
            required
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            placeholder="381 586-5561"
            icon={<Phone className="w-4 h-4" />}
            value={values.phone}
            onChange={(event) => handleFieldChange('phone', event.target.value)}
            onBlur={() => handleFieldBlur('phone')}
            touched={touched.phone}
            valid={validation.fields.phone.valid}
            shake={shake.phone}
            error={validation.errors.phone}
            className="tabular-nums"
          />

          <Field
            id="contact-email"
            label="Correo electrónico (opcional)"
            type="email"
            autoComplete="email"
            placeholder="martin@empresa.com"
            icon={<Mail className="w-4 h-4" />}
            value={values.email}
            onChange={(event) => handleFieldChange('email', event.target.value)}
            onBlur={() => handleFieldBlur('email')}
            touched={touched.email}
            valid={values.email.trim().length > 0 && validation.fields.email.valid}
            shake={shake.email}
            error={validation.errors.email}
          />
        </div>

        {/* Modalidad y Urgencia */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <span className="text-sm font-semibold text-text-primary block">
              Modalidad preferida
            </span>
            <div role="group" aria-label="Modalidad de reunión" className="grid grid-cols-1 gap-1.5">
              {CONSULTATION_MODALITIES.map((mod) => {
                const active = values.modality === mod.value;
                return (
                  <button
                    key={mod.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleFieldChange('modality', mod.value)}
                    className={`rounded-btn px-3.5 py-2.5 min-h-[42px] text-[13px] font-semibold text-left flex items-center justify-between gap-2 transition-colors duration-150 ${active
                      ? 'bg-primary-light border border-primary text-on-primary-light'
                      : 'bg-surface border border-border-subtle text-text-secondary hover:border-primary hover:text-text-primary'
                      }`}
                  >
                    <span>{mod.shortLabel}</span>
                    {active && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2">
            <span className="text-sm font-semibold text-text-primary block">
              Urgencia de respuesta
            </span>
            <div role="group" aria-label="Urgencia de consulta" className="grid grid-cols-1 gap-1.5">
              {CONSULTATION_URGENCIES.map((urg) => {
                const active = values.urgency === urg.value;
                return (
                  <button
                    key={urg.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleFieldChange('urgency', urg.value)}
                    className={`rounded-btn px-3.5 py-2.5 min-h-[42px] text-[13px] font-semibold text-left flex items-center justify-between gap-2 transition-colors duration-150 ${active
                      ? 'bg-primary-light border border-primary text-on-primary-light'
                      : 'bg-surface border border-border-subtle text-text-secondary hover:border-primary hover:text-text-primary'
                      }`}
                  >
                    <span>{urg.value}</span>
                    {active && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Detalle opcional con placeholder contextual por área */}
        <Field
          as="textarea"
          id="contact-notes"
          rows={2}
          label="Contanos brevemente tu situación (opcional)"
          hint={
            values.notes.length > 420
              ? `${values.notes.length} / ${MAX_CONTACT_NOTES_LENGTH} caracteres`
              : undefined
          }
          placeholder={areaConfig.placeholderNotes}
          value={values.notes}
          onChange={(event) => handleFieldChange('notes', event.target.value)}
          onBlur={() => handleFieldBlur('notes')}
          touched={touched.notes}
          error={validation.errors.notes}
        />

        {/* Vista previa en vivo del mensaje */}
        <div className="rounded-card bg-surface-canvas border border-border-subtle p-3.5 space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.07em] text-text-secondary">
              Vista previa del mensaje a WhatsApp
            </span>
            <button
              type="button"
              onClick={() => handleCopyMessage()}
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline min-h-[30px] px-1.5"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-success" aria-hidden="true" />
              ) : (
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{copied ? '¡Copiado!' : 'Copiar'}</span>
            </button>
          </div>
          <p className="text-[13.5px] leading-relaxed text-text-primary">{liveMessage}</p>
        </div>

        {submittedRecord ? (
          <div className="space-y-3">
            <Alert tone="success" title="¡Consulta lista para enviar al estudio!">
              Referencia <strong className="tabular-nums">{submittedRecord.id}</strong> · El texto
              quedó copiado y listo para abrir en WhatsApp con {STUDIO_INFO.whatsappOwner}.
            </Alert>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <Button
                as="a"
                href={submittedRecord.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                className="flex-1"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>Enviar ahora por WhatsApp</span>
              </Button>
              <Button variant="ghost" onClick={handleReset}>
                <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Nueva consulta</span>
              </Button>
            </div>
          </div>
        ) : (
          <Button type="submit" variant="primary" size="lg" fullWidth>
            <WhatsAppIcon className="w-[18px] h-[18px] shrink-0" />
            <span>Preparar y enviar consulta por WhatsApp</span>
          </Button>
        )}
      </form>
    </div>
  );
}
