// leadsApi.js — Integración de registro de consultas hacia Excel / Google Sheets (Apps Script Webhook)
import { getContactAreaConfig } from '../data/contactTopicsData.js';
import { buildCombinedReason } from './contact.js';

export const LEAD_SHEET_COLUMNS = [
  'Fecha',
  'Referencia',
  'Área',
  'Responsable',
  'Nombre',
  'Apellido',
  'Correo',
  'Teléfono',
  'Canal Preferido',
  'Motivo',
  'Origen',
  'Estado Pago',
  'Comprobante',
];

export function getLeadsWebhookUrl() {
  const raw =
    typeof import.meta !== 'undefined' && import.meta.env
      ? import.meta.env.VITE_LEADS_WEBHOOK_URL
      : typeof process !== 'undefined'
        ? process.env?.VITE_LEADS_WEBHOOK_URL
        : '';

  const trimmed = String(raw ?? '').trim();
  return /^https:\/\/.+/i.test(trimmed) ? trimmed : '';
}

/**
 * Construye el registro estructurado con las 13 columnas exactas de Excel / Google Sheets
 * para filtrar por Área, Responsable y Estado Pago.
 */
export function buildLeadSheetPayload(input = {}) {
  const area = String(input.area ?? '').trim() || 'Monotributistas / Impuestos';
  const areaCfg = getContactAreaConfig(area);
  const motivo = buildCombinedReason(input.topics, input.reason);
  const origen = String(input.origen ?? '').trim() || (input.diagnosticContext ? 'Diagnóstico PyME' : 'Formulario Web');

  return {
    action: input.action || 'create_lead',
    fecha: input.fecha || new Date().toISOString(),
    referencia: String(input.referenceId ?? '').trim(),
    area,
    responsable: String(input.responsable ?? '').trim() || areaCfg.lead,
    nombre: String(input.firstName ?? '').trim(),
    apellido: String(input.lastName ?? '').trim(),
    correo: String(input.email ?? '').trim(),
    telefono: String(input.phone ?? '').trim(),
    canalPreferido: String(input.channel ?? '').trim() || 'WhatsApp',
    motivo: input.diagnosticContext
      ? `${motivo}${motivo ? ' · ' : ''}Contexto: ${String(input.diagnosticContext).trim()}`
      : motivo,
    origen,
    estadoPago: String(input.estadoPago ?? '').trim() || 'Pendiente transferencia ($20.000)',
    comprobante: String(input.receiptNumber ?? '').trim(),
  };
}

/**
 * Envía el registro del Paso 1 al webhook de Google Sheets / Excel.
 * Si todavía no está configurada VITE_LEADS_WEBHOOK_URL, continúa en modo local seguro sin romper el flujo.
 */
export async function submitLeadToSheets(
  payload,
  { fetchImpl = typeof fetch === 'function' ? fetch : null, webhookUrl = getLeadsWebhookUrl() } = {}
) {
  if (!webhookUrl || !fetchImpl) {
    return {
      ok: true,
      mode: 'local',
      reference: payload.referencia,
      payload,
    };
  }

  try {
    // text/plain evita preflight OPTIONS con Google Apps Script manteniendo JSON válido en el body
    const response = await fetchImpl(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return {
        ok: false,
        mode: 'local_fallback',
        status: response.status,
        reference: payload.referencia,
        payload,
      };
    }

    return {
      ok: true,
      mode: 'webhook',
      status: response.status,
      reference: payload.referencia,
      payload,
    };
  } catch {
    return {
      ok: false,
      mode: 'local_fallback',
      reference: payload.referencia,
      payload,
    };
  }
}

/**
 * Notifica la confirmación de transferencia del Paso 2 para actualizar la fila por Referencia en Sheets/Excel.
 */
export async function confirmLeadPaymentInSheets(
  { referencia, comprobante = '', estadoPago = 'Transferencia confirmada ($20.000)' } = {},
  options = {}
) {
  const payload = {
    action: 'confirm_payment',
    fechaActualizacion: new Date().toISOString(),
    referencia: String(referencia ?? '').trim(),
    estadoPago,
    comprobante: String(comprobante ?? '').trim(),
  };

  return submitLeadToSheets(payload, options);
}
