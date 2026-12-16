// DeadlineAlertDrawer.jsx — Drawer accesible para configurar alertas mensuales y activarlas por WhatsApp
import { useEffect, useRef, useState } from 'react';
import { Bell, Check, Mail, Phone, Trash2 } from 'lucide-react';
import { TAX_DEADLINES } from '@/data/resourcesData';
import { ALERT_CHANNELS, CUIT_ENDINGS, STUDIO_INFO } from '@/data/studioConfig';
import { useCopyFeedback } from '@/hooks/useCopyFeedback';
import { buildAlertWhatsAppMessage, buildAlertWhatsAppUrl } from '@/lib/contact';
import {
  formatTucumanPhone,
  generateReferenceCode,
  validateAlertForm,
} from '@/lib/validators';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Drawer } from '@/components/ui/Drawer';
import { Field } from '@/components/ui/Field';
import { DeadlineAlertSuccess } from './DeadlineAlertSuccess';

export function DeadlineAlertDrawer({
  open,
  initialDeadlineId,
  existingSubscription,
  onClose,
  onSaveSubscription,
  onRemoveSubscription,
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [cuitEnding, setCuitEnding] = useState('Todos');
  const [channel, setChannel] = useState('WhatsApp y Email');
  const [deadlineIds, setDeadlineIds] = useState([]);

  const [touched, setTouched] = useState({ name: false, phone: false, email: false });
  const [submittedAttempt, setSubmittedAttempt] = useState(false);
  const [savedRecord, setSavedRecord] = useState(null);
  const { copied, copyText, resetCopied } = useCopyFeedback();

  const wasOpenRef = useRef(false);
  const nameInputRef = useRef(null);

  useEffect(() => {
    const justOpened = open && !wasOpenRef.current;
    wasOpenRef.current = open;
    if (!justOpened) return;

    if (existingSubscription) {
      setName(existingSubscription.name || '');
      setPhone(existingSubscription.phone || '');
      setEmail(existingSubscription.email || '');
      setCuitEnding(existingSubscription.cuitEnding || 'Todos');
      setChannel(existingSubscription.channel || 'WhatsApp y Email');
      const merged =
        initialDeadlineId && !existingSubscription.deadlineIds.includes(initialDeadlineId)
          ? [...existingSubscription.deadlineIds, initialDeadlineId]
          : existingSubscription.deadlineIds;
      setDeadlineIds(merged);
    } else {
      setDeadlineIds(
        initialDeadlineId ? [initialDeadlineId] : TAX_DEADLINES.map((item) => item.id)
      );
    }

    setTouched({ name: false, phone: false, email: false });
    setSubmittedAttempt(false);
    setSavedRecord(null);
    resetCopied();
  }, [open, initialDeadlineId, existingSubscription, resetCopied]);

  const validation = validateAlertForm({
    name,
    phone,
    email,
    cuitEnding,
    channel,
    deadlineIds,
  });

  const requiresPhone = channel === 'WhatsApp' || channel === 'WhatsApp y Email';
  const requiresEmail = channel === 'Email' || channel === 'WhatsApp y Email';

  const selectedTitles = TAX_DEADLINES.filter((d) => deadlineIds.includes(d.id)).map(
    (d) => d.title
  );

  const alertInput = { name, phone, email, cuitEnding, channel, deadlineIds };
  const alertMessage = buildAlertWhatsAppMessage(alertInput, selectedTitles);
  const alertWhatsAppUrl = buildAlertWhatsAppUrl(alertInput, selectedTitles);

  const toggleDeadline = (id) => {
    setDeadlineIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmittedAttempt(true);
    setTouched({ name: true, phone: true, email: true });

    if (!validation.valid) {
      if (!validation.fields.name.valid) nameInputRef.current?.focus();
      return;
    }

    const record = {
      id: existingSubscription?.id ?? generateReferenceCode('ALR'),
      createdAt: new Date().toLocaleDateString('es-AR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      }),
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      cuitEnding,
      channel,
      deadlineIds,
    };

    onSaveSubscription(record);
    setSavedRecord(record);
  };

  return (
    <Drawer
      open={open}
      onClose={onClose}
      eyebrow="Recordatorios Preventivos"
      title="Configurar alertas de vencimientos"
      subtitle={`Armá tu solicitud y enviála directo al WhatsApp del estudio (${STUDIO_INFO.whatsappDisplay}) para activar los avisos mensuales.`}
      icon={<Bell className="w-5 h-5" aria-hidden="true" />}
      widthClass="max-w-[560px]"
    >
      {savedRecord ? (
        <DeadlineAlertSuccess
          savedRecord={savedRecord}
          selectedCount={selectedTitles.length}
          alertMessage={alertMessage}
          alertWhatsAppUrl={alertWhatsAppUrl}
          copied={copied}
          onCopy={() => copyText(alertMessage)}
          onEdit={() => setSavedRecord(null)}
          onClose={onClose}
        />
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <Alert tone="info">
            Guardamos tu configuración en este dispositivo y te dejamos listo el mensaje para
            confirmar el alta gratuita por WhatsApp con el estudio.
          </Alert>

          {/* 1. Obligaciones */}
          <div className="space-y-2.5">
            <p className="text-sm font-bold text-text-primary">
              1. ¿Sobre qué vencimientos querés recibir aviso? *
            </p>
            <div className="space-y-2">
              {TAX_DEADLINES.map((dl) => {
                const checked = deadlineIds.includes(dl.id);
                return (
                  <button
                    key={dl.id}
                    type="button"
                    aria-pressed={checked}
                    onClick={() => toggleDeadline(dl.id)}
                    className={`w-full text-left rounded-btn p-3.5 border transition-colors duration-150 flex items-start gap-3 ${checked
                        ? 'bg-primary-light/50 border-primary'
                        : 'bg-surface border-border-subtle hover:border-primary/50'
                      }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-5 h-5 rounded-md mt-0.5 inline-flex items-center justify-center shrink-0 ${checked
                          ? 'bg-primary text-on-primary'
                          : 'border border-border-subtle bg-surface'
                        }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5" />}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-bold text-text-primary">{dl.title}</span>
                        <span className="text-xs font-semibold text-primary tabular-nums">
                          {dl.windowLabel}
                        </span>
                      </span>
                      <span className="block text-xs text-text-secondary mt-0.5">
                        {dl.organism} · {dl.plainSummary}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
            {submittedAttempt && validation.errors.deadlines && (
              <p role="alert" className="text-sm text-error">
                {validation.errors.deadlines}
              </p>
            )}
          </div>

          {/* 2. Terminación CUIT */}
          <Field
            as="select"
            id="alert-cuit"
            label="2. Último dígito de tu CUIT"
            hint="Si no lo recordás ahora, dejá Todas las terminaciones."
            value={cuitEnding}
            onChange={(event) => setCuitEnding(event.target.value)}
            className="tabular-nums"
          >
            {CUIT_ENDINGS.map((end) => (
              <option key={end} value={end}>
                {end === 'Todos'
                  ? 'Todas las terminaciones (aviso general)'
                  : `CUIT terminado en ${end}`}
              </option>
            ))}
          </Field>

          {/* 3. Canal */}
          <div className="space-y-2">
            <span className="text-sm font-bold text-text-primary block">
              3. Canal preferido de aviso
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {ALERT_CHANNELS.map((item) => {
                const active = channel === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setChannel(item.value)}
                    className={`rounded-btn p-3 text-left border transition-colors duration-150 ${active
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface border-border-subtle text-text-primary hover:border-primary'
                      }`}
                  >
                    <span className="block text-[13px] font-bold leading-snug">{item.label}</span>
                    <span
                      className={`block text-[11px] mt-0.5 ${active ? 'text-on-primary/85' : 'text-text-secondary'
                        }`}
                    >
                      {item.hint}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Datos */}
          <div className="space-y-3.5">
            <Field
              id="alert-name"
              inputRef={nameInputRef}
              label="Nombre y Apellido"
              required
              placeholder="Ej: Ana Pérez"
              value={name}
              onChange={(event) => setName(event.target.value)}
              onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
              touched={touched.name || submittedAttempt}
              valid={validation.fields.name.valid}
              error={validation.errors.name}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <Field
                id="alert-phone"
                label={`WhatsApp (381)${requiresPhone ? '' : ' (opcional)'}`}
                required={requiresPhone}
                type="tel"
                inputMode="numeric"
                placeholder="381 555-1234"
                icon={<Phone className="w-4 h-4" />}
                value={phone}
                onChange={(event) => setPhone(formatTucumanPhone(event.target.value))}
                onBlur={() => setTouched((prev) => ({ ...prev, phone: true }))}
                touched={touched.phone || submittedAttempt}
                valid={phone.trim().length > 0 && validation.fields.phone.valid}
                error={validation.errors.phone}
                className="tabular-nums"
              />

              <Field
                id="alert-email"
                label={`Correo electrónico${requiresEmail ? '' : ' (opcional)'}`}
                required={requiresEmail}
                type="email"
                placeholder="nombre@empresa.com"
                icon={<Mail className="w-4 h-4" />}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
                touched={touched.email || submittedAttempt}
                valid={email.trim().length > 0 && validation.fields.email.valid}
                error={validation.errors.email}
              />
            </div>
          </div>

          <div className="pt-2 border-t border-border-subtle flex flex-col gap-2.5">
            <Button type="submit" variant="primary" fullWidth>
              <Bell className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>
                {existingSubscription ? 'Guardar cambios de alertas' : 'Preparar alta de alertas'}
              </span>
            </Button>

            {existingSubscription && (
              <button
                type="button"
                onClick={() => {
                  onRemoveSubscription();
                  onClose();
                }}
                className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-error hover:underline min-h-[40px]"
              >
                <Trash2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Desactivar alertas guardadas</span>
              </button>
            )}
          </div>
        </form>
      )}
    </Drawer>
  );
}
