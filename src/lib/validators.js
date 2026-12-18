// validators.js — Validación pura estricta de formularios, máscara (381), pago ($20.000) y filtros
import { CONSULTATION_CHANNELS, SERVICE_AREAS } from '../data/studioConfig.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LETTER_REGEX = /[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ]/;
const PERSON_PART_REGEX = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ' -]+$/;
const REPEATED_DIGITS_REGEX = /^(\d)\1{7,}$/;
const RECEIPT_REGEX = /^[a-zA-Z0-9#./_-]{4,40}$/;

const VALID_CHANNEL_VALUES = new Set(CONSULTATION_CHANNELS.map((c) => c.value));

export const MAX_CONTACT_NOTES_LENGTH = 600;

/**
 * Formatea teléfonos de Tucumán (381) y números argentinos sin bloquear otras provincias.
 */
export function formatTucumanPhone(raw) {
  const digits = String(raw ?? '').replace(/\D/g, '').slice(0, 13);
  if (!digits) return '';

  if (digits.startsWith('549381') && digits.length > 6) {
    const local = digits.slice(6);
    if (local.length <= 3) return `+54 9 381 ${local}`;
    return `+54 9 381 ${local.slice(0, 3)}-${local.slice(3)}`;
  }

  if (digits.startsWith('381')) {
    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `${digits.slice(0, 3)} ${digits.slice(3)}`;
    if (digits.length <= 10) {
      return `${digits.slice(0, 3)} ${digits.slice(3, 6)}-${digits.slice(6)}`;
    }
    return `${digits.slice(0, 3)} ${digits.slice(3, 7)}-${digits.slice(7)}`;
  }

  if (digits.length <= 4) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 3)} ${digits.slice(3)}`;
  return `${digits.slice(0, 3)} ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

/**
 * Normaliza un número argentino (incluye prefijos 0, 15 o +54 9) a formato E.164 sin "+".
 */
export function normalizeArgentineWhatsAppDigits(raw) {
  let digits = String(raw ?? '').replace(/\D/g, '');
  if (!digits) return '';

  if (digits.startsWith('00')) digits = digits.slice(2);
  if (digits.startsWith('549') && digits.length >= 12) return digits;
  if (digits.startsWith('54') && !digits.startsWith('549') && digits.length >= 11) {
    return `549${digits.slice(2)}`;
  }
  if (digits.startsWith('0')) digits = digits.slice(1);
  if (/^38115\d{7}$/.test(digits)) {
    digits = `381${digits.slice(5)}`;
  }
  if (digits.length === 10) return `549${digits}`;
  return digits;
}

export function isValidEmail(email) {
  return EMAIL_REGEX.test(String(email ?? '').trim());
}

export function validateFirstName(raw) {
  const value = String(raw ?? '').trim();
  const valid = value.length >= 2 && LETTER_REGEX.test(value) && PERSON_PART_REGEX.test(value);
  return {
    valid,
    value,
    error: valid ? null : 'Ingresá tu nombre (mínimo 2 letras).',
  };
}

export function validateLastName(raw) {
  const value = String(raw ?? '').trim();
  const valid = value.length >= 2 && LETTER_REGEX.test(value) && PERSON_PART_REGEX.test(value);
  return {
    valid,
    value,
    error: valid ? null : 'Ingresá tu apellido (mínimo 2 letras).',
  };
}

export function validatePhone(raw, { required = true } = {}) {
  const formatted = String(raw ?? '').trim();
  const digits = formatted.replace(/\D/g, '');

  if (!required && digits.length === 0) {
    return { valid: true, value: '', error: null };
  }

  const lengthOk = digits.length >= 8 && digits.length <= 13;
  const notFakeSequence = !REPEATED_DIGITS_REGEX.test(digits);
  const valid = lengthOk && notFakeSequence;

  return {
    valid,
    value: formatted,
    error: valid
      ? null
      : 'Ingresá un número válido de 8 a 13 dígitos (ej: 381 555-1234).',
  };
}

export function validateEmail(raw, { required = true } = {}) {
  const value = String(raw ?? '').trim();

  if (!required && value.length === 0) {
    return { valid: true, value: '', error: null };
  }

  const valid = isValidEmail(value);
  return {
    valid,
    value,
    error: valid
      ? null
      : required
        ? 'Ingresá un correo electrónico válido (obligatorio para registrar tu consulta).'
        : 'Ingresá un correo válido (ej: nombre@empresa.com) o dejalo vacío.',
  };
}

export function validateServiceArea(raw) {
  const value = String(raw ?? '').trim();
  const valid = SERVICE_AREAS.includes(value);
  return {
    valid,
    value,
    error: valid ? null : 'Seleccioná el área a la que querés comunicarte.',
  };
}

export function validatePreferredChannel(raw) {
  const value = String(raw ?? '').trim();
  const valid = VALID_CHANNEL_VALUES.has(value);
  return {
    valid,
    value,
    error: valid ? null : 'Elegí un canal de atención: WhatsApp, Mail o Google Meet.',
  };
}

export function validateNotes(raw, { maxLength = MAX_CONTACT_NOTES_LENGTH } = {}) {
  const value = String(raw ?? '').trim();
  const valid = value.length <= maxLength;
  return {
    valid,
    value,
    error: valid
      ? null
      : `Resumí el motivo en hasta ${maxLength} caracteres para que llegue completo.`,
  };
}

export function validateConsultationReason(raw, selectedTopics = []) {
  const value = String(raw ?? '').trim();
  const topics = Array.isArray(selectedTopics) ? selectedTopics.filter(Boolean) : [];
  const withinLimit = value.length <= MAX_CONTACT_NOTES_LENGTH;
  const hasContent = topics.length > 0 || value.length >= 6;
  const valid = withinLimit && hasContent;

  let error = null;
  if (!withinLimit) {
    error = `Resumí el motivo en hasta ${MAX_CONTACT_NOTES_LENGTH} caracteres.`;
  } else if (!hasContent) {
    error = 'Elegí al menos un tema sugerido o escribí el motivo de tu consulta (mínimo 6 caracteres).';
  }

  return { valid, value, error };
}

export function validateContactForm(values = {}) {
  const area = validateServiceArea(values.area);
  const firstName = validateFirstName(values.firstName);
  const lastName = validateLastName(values.lastName);
  const email = validateEmail(values.email, { required: true });
  const phone = validatePhone(values.phone, { required: true });
  const channel = validatePreferredChannel(values.channel);
  const reason = validateConsultationReason(values.reason, values.topics);

  const valid =
    area.valid &&
    firstName.valid &&
    lastName.valid &&
    email.valid &&
    phone.valid &&
    channel.valid &&
    reason.valid;

  return {
    valid,
    fields: { area, firstName, lastName, email, phone, channel, reason },
    errors: {
      area: area.error,
      firstName: firstName.error,
      lastName: lastName.error,
      email: email.error,
      phone: phone.error,
      channel: channel.error,
      reason: reason.error,
    },
  };
}

export function validatePaymentConfirmation({ confirmed = false, receiptNumber = '' } = {}) {
  const cleanReceipt = String(receiptNumber ?? '').trim();
  const receiptValid = cleanReceipt.length === 0 || RECEIPT_REGEX.test(cleanReceipt);
  const confirmedValid = Boolean(confirmed);

  return {
    valid: confirmedValid && receiptValid,
    errors: {
      confirmed: confirmedValid
        ? null
        : 'Confirmá que realizaste la transferencia de $20.000 para habilitar WhatsApp.',
      receiptNumber: receiptValid
        ? null
        : 'Ingresá un número de operación válido (4 a 40 caracteres) o dejalo vacío.',
    },
  };
}

/**
 * Regla estricta de embudo: WhatsApp SOLO se habilita tras guardar Paso 1 y confirmar el pago de $20.000.
 */
export function canUnlockWhatsApp({ step1Saved = false, paymentConfirmed = false, referenceId = '' } = {}) {
  return Boolean(step1Saved) && Boolean(paymentConfirmed) && String(referenceId ?? '').trim().length > 0;
}

export function isValidSavedConsultation(record) {
  return Boolean(
    record &&
      typeof record === 'object' &&
      typeof record.id === 'string' &&
      typeof record.area === 'string' &&
      typeof record.message === 'string' &&
      record.id.trim().length > 0 &&
      record.message.trim().length > 0
  );
}

export function filterTeamMembers(members, filter = 'all') {
  if (!Array.isArray(members)) return [];
  if (filter === 'all') return members;
  return members.filter((member) => member.area === filter);
}

export function generateReferenceCode(prefix = 'CON') {
  const now = new Date();
  const y = String(now.getFullYear()).slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `MA-${prefix}-${y}${m}${d}-${rand}`;
}
