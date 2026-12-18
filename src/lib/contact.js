// contact.js — Fuente única de URLs de WhatsApp (tras pago $20.000), Maps e Instagram
import { CONSULTATION_POLICY, STUDIO_INFO } from '../data/studioConfig.js';

const SAFE_EXTERNAL_PROTOCOL_RE = /^(https:\/\/|mailto:|tel:)/i;

export function isSafeExternalUrl(url) {
  return typeof url === 'string' && SAFE_EXTERNAL_PROTOCOL_RE.test(url.trim());
}

/**
 * Construye siempre un enlace directo https://wa.me/5493815865561?text=... con el resumen listo.
 */
export function buildWhatsAppUrl(message = '', phoneDigits = STUDIO_INFO.whatsappNumber) {
  const cleanDigits = String(phoneDigits ?? '').replace(/\D/g, '');
  if (!cleanDigits) {
    return STUDIO_INFO.whatsappFallbackUrl;
  }

  const base = `https://wa.me/${cleanDigits}`;
  const cleanMessage = String(message ?? '').trim();
  if (!cleanMessage) {
    return base;
  }

  return `${base}?text=${encodeURIComponent(cleanMessage)}`;
}

export function buildCombinedReason(topics = [], reasonText = '') {
  const cleanTopics = Array.isArray(topics)
    ? topics.map((t) => String(t).trim()).filter(Boolean)
    : [];
  const cleanReason = String(reasonText ?? '')
    .trim()
    .replace(/[.!?]+$/, '');

  if (cleanTopics.length > 0 && cleanReason) {
    return `${cleanTopics.join(', ')} — ${cleanReason}`;
  }
  if (cleanTopics.length > 0) return cleanTopics.join(', ');
  return cleanReason;
}

export function buildContactWhatsAppMessage(values = {}) {
  const firstName = String(values.firstName ?? '').trim();
  const lastName = String(values.lastName ?? '').trim();
  const fullName = [firstName, lastName].filter(Boolean).join(' ') || '[Nombre y Apellido]';
  const reference = String(values.referenceId ?? '').trim();
  const area = values.area || 'Monotributistas / Impuestos';
  const channel = values.channel || 'WhatsApp';
  const email = String(values.email ?? '').trim();
  const phone = String(values.phone ?? '').trim();
  const combinedReason = buildCombinedReason(values.topics, values.reason);
  const receipt = String(values.receiptNumber ?? '').trim();
  const cleanContext = String(values.diagnosticContext ?? '')
    .trim()
    .replace(/[.!?]+$/, '');

  const parts = [
    `Hola Martínez & Asociados, soy ${fullName}.`,
    reference ? `Ref: ${reference}.` : '',
    `Área: ${area}.`,
    combinedReason ? `Motivo: ${combinedReason}.` : '',
    `Canal preferido: ${channel}.`,
    email ? `Email: ${email}.` : '',
    phone ? `Tel: ${phone}.` : '',
    `Transferencia de ${CONSULTATION_POLICY.feeDisplay} confirmada${receipt ? ` (Comprobante: ${receipt})` : ''}.`,
    cleanContext ? `Resumen Diagnóstico PyME: ${cleanContext}.` : '',
  ].filter(Boolean);

  return parts.join(' ');
}

export function buildContactWhatsAppUrl(values = {}) {
  return buildWhatsAppUrl(buildContactWhatsAppMessage(values));
}

export function getGoogleMapsUrl() {
  return STUDIO_INFO.mapsUrl;
}

export function getInstagramUrl() {
  return STUDIO_INFO.instagramUrl;
}
