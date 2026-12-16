// contact.js — Fuente única de URLs de WhatsApp, Maps, Instagram y apertura externa segura
import { STUDIO_INFO } from '../data/studioConfig.js';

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

export function buildContactWhatsAppMessage(values = {}) {
  const name = String(values.name ?? '').trim() || '[Tu Nombre]';
  const company = String(values.company ?? '').trim();
  const companyPart = company ? ` (${company})` : '';
  const area = values.area || 'Impuestos';
  const urgency = values.urgency || 'Próximos días';
  const modality = values.modality || 'Reunión presencial en San Luis 309';

  const topics = Array.isArray(values.topics)
    ? values.topics.map((t) => String(t).trim()).filter(Boolean)
    : [];
  const topicsPart = topics.length > 0 ? ` Quiero averiguar sobre: ${topics.join(', ')}.` : '';
  const phone = String(values.phone ?? '').trim();
  const phonePart = phone ? ` WhatsApp: ${phone}.` : '';
  const email = String(values.email ?? '').trim();
  const emailPart = email ? ` Email: ${email}.` : '';
  const cleanContext = String(values.diagnosticContext ?? '')
    .trim()
    .replace(/[.!?]+$/, '');
  const diagnosticPart = cleanContext ? ` Contexto: ${cleanContext}.` : '';
  const notes = String(values.notes ?? '')
    .trim()
    .replace(/[.!?]+$/, '');
  const notesPart = notes ? ` Detalle: ${notes}.` : '';

  return `Hola Martínez & Asociados, soy ${name}${companyPart}. Consulto por el área de ${area} · Prioridad: ${urgency} · Modalidad: ${modality}.${topicsPart}${phonePart}${emailPart}${diagnosticPart}${notesPart}`;
}

export function buildContactWhatsAppUrl(values = {}) {
  return buildWhatsAppUrl(buildContactWhatsAppMessage(values));
}

export function buildAlertWhatsAppMessage(input = {}, deadlineTitles = []) {
  const name = String(input.name ?? '').trim() || '[Tu Nombre]';
  const cuitEnding = input.cuitEnding || 'Todos';
  const cuitText =
    cuitEnding === 'Todos'
      ? 'Todas las terminaciones'
      : `Terminación CUIT ${cuitEnding}`;
  const titles =
    Array.isArray(deadlineTitles) && deadlineTitles.length > 0
      ? deadlineTitles
      : ['Vencimientos Mensuales'];
  const channel = input.channel || 'WhatsApp y Email';
  const phone = String(input.phone ?? '').trim();
  const email = String(input.email ?? '').trim();
  const phonePart = phone ? ` · WhatsApp: ${phone}` : '';
  const emailPart = email ? ` · Email: ${email}` : '';

  return `Hola Martínez & Asociados, soy ${name}. Quiero activar alertas mensuales de vencimientos para: ${titles.join(', ')} (${cuitText}). Canal elegido: ${channel}${phonePart}${emailPart}.`;
}

export function buildAlertWhatsAppUrl(input = {}, deadlineTitles = []) {
  return buildWhatsAppUrl(buildAlertWhatsAppMessage(input, deadlineTitles));
}

export function buildChecklistText(checklistItems = [], checkedMap = {}, deadlines = []) {
  const lines = [
    `${STUDIO_INFO.name.toUpperCase()} (${STUDIO_INFO.streetAddress}, ${STUDIO_INFO.city})`,
    'CHECKLIST MENSUAL DE GESTIÓN PYME',
    '------------------------------------------------------------',
    ...checklistItems.map(
      (item) => `[${checkedMap[item.id] ? 'X' : ' '}] (${item.timing}) ${item.label}`
    ),
    '',
    'VENCIMIENTOS CLAVE HABITUALES EN TUCUMÁN:',
    ...deadlines.map(
      (d) => `- ${d.windowLabel} | ${d.organism} | ${d.title}: ${d.description}`
    ),
    '',
    `WhatsApp directo: ${STUDIO_INFO.whatsappDisplay} (${buildWhatsAppUrl()})`,
    `Instagram: ${STUDIO_INFO.instagramHandle}`,
  ];
  return lines.join('\n');
}

export function getGoogleMapsUrl() {
  return STUDIO_INFO.mapsUrl;
}

export function getInstagramUrl() {
  return STUDIO_INFO.instagramUrl;
}

/**
 * Abre un enlace externo seguro en una nueva pestaña protegiendo la pestaña actual.
 */
export function openExternalInNewTab(url) {
  if (!isSafeExternalUrl(url) || typeof window === 'undefined') return false;

  const popup = window.open(url, '_blank', 'noopener,noreferrer');
  if (popup) return true;

  if (typeof document !== 'undefined') {
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    return true;
  }

  return false;
}
