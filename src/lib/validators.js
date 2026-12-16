// validators.js — Validación pura de formularios, máscara (381) y filtros de dominio

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LETTER_REGEX = /[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ]/;
const REPEATED_DIGITS_REGEX = /^(\d)\1{7,}$/;

/**
 * Formatea teléfonos de Tucumán (381) y números argentinos/internacionales sin bloquear otras provincias.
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

  if (digits.startsWith('00')) {
    digits = digits.slice(2);
  }
  if (digits.startsWith('549') && digits.length >= 12) {
    return digits;
  }
  if (digits.startsWith('54') && !digits.startsWith('549') && digits.length >= 11) {
    return `549${digits.slice(2)}`;
  }
  if (digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  // Quita el "15" local tras característica de 3 dígitos (ej: 381 15 5865561)
  if (/^38115\d{7}$/.test(digits)) {
    digits = `381${digits.slice(5)}`;
  }
  if (digits.length === 10) {
    return `549${digits}`;
  }
  return digits;
}

export function isValidEmail(email) {
  return EMAIL_REGEX.test(String(email ?? '').trim());
}

export function validateName(raw, customError) {
  const value = String(raw ?? '').trim();
  const valid = value.length >= 3 && LETTER_REGEX.test(value);
  return {
    valid,
    value,
    error: valid
      ? null
      : customError || 'Ingresá tu nombre y apellido (mínimo 3 letras).',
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
      : 'Ingresá un número válido de 8 a 13 dígitos (ej: 381 586-5561).',
  };
}

export function validateEmail(raw, { required = false } = {}) {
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
        ? 'Ingresá un correo electrónico válido para recibir recordatorios.'
        : 'Ingresá un correo válido (ej: nombre@empresa.com) o dejalo vacío.',
  };
}

export const MAX_CONTACT_NOTES_LENGTH = 600;

export function validateNotes(raw, { maxLength = MAX_CONTACT_NOTES_LENGTH } = {}) {
  const value = String(raw ?? '').trim();
  const valid = value.length <= maxLength;
  return {
    valid,
    value,
    error: valid
      ? null
      : `Resumí el detalle en hasta ${maxLength} caracteres para que llegue completo por WhatsApp.`,
  };
}

export function validateContactForm(values = {}) {
  const name = validateName(values.name);
  const phone = validatePhone(values.phone, { required: true });
  const email = validateEmail(values.email, { required: false });
  const notes = validateNotes(values.notes);

  return {
    valid: name.valid && phone.valid && email.valid && notes.valid,
    fields: { name, phone, email, notes },
    errors: {
      name: name.error,
      phone: phone.error,
      email: email.error,
      notes: notes.error,
    },
  };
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

export function validateAlertForm(input = {}) {
  const channel = input.channel ?? 'WhatsApp y Email';
  const requiresPhone = channel === 'WhatsApp' || channel === 'WhatsApp y Email';
  const requiresEmail = channel === 'Email' || channel === 'WhatsApp y Email';

  const name = validateName(input.name, 'Ingresá tu nombre para personalizar los avisos.');
  const phone = validatePhone(input.phone, { required: requiresPhone });
  const email = validateEmail(input.email, { required: requiresEmail });
  const deadlineIds = Array.isArray(input.deadlineIds) ? input.deadlineIds : [];
  const deadlinesValid = deadlineIds.length > 0;
  const deadlines = {
    valid: deadlinesValid,
    value: deadlineIds,
    error: deadlinesValid
      ? null
      : 'Seleccioná al menos un vencimiento para activar las alertas.',
  };

  return {
    valid: name.valid && phone.valid && email.valid && deadlines.valid,
    fields: { name, phone, email, deadlines },
    errors: {
      name: name.error,
      phone: phone.error,
      email: email.error,
      deadlines: deadlines.error,
    },
  };
}

export function filterTeamMembers(members, filter = 'all') {
  if (!Array.isArray(members)) return [];
  if (filter === 'all') return members;
  return members.filter((member) => member.area === filter);
}

export function filterDeadlines(deadlines, organism = 'all') {
  if (!Array.isArray(deadlines)) return [];
  if (organism === 'all') return deadlines;
  return deadlines.filter((deadline) => deadline.category === organism);
}

export function generateReferenceCode(prefix = 'CON') {
  const now = new Date();
  const y = String(now.getFullYear()).slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `MA-${prefix}-${y}${m}${d}-${rand}`;
}
