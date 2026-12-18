/**
 * googleAppsScriptLeads.gs — Base de datos en Google Sheets (operable/exportable a Excel .xlsx)
 *
 * Cómo activarlo en 3 minutos:
 * 1. Creá una planilla nueva en Google Sheets (o abrí la del estudio).
 * 2. Menú Extensiones → Apps Script → pegá este archivo completo y guardá.
 * 3. Botón Implementar → Nueva implementación → Aplicación web:
 *    - Ejecutar como: Yo (tu cuenta del estudio)
 *    - Quién tiene acceso: Cualquier persona
 * 4. Copiá la URL generada (https://script.google.com/macros/s/.../exec) y cargala en
 *    Vercel → Settings → Environment Variables como VITE_LEADS_WEBHOOK_URL.
 * 5. Para trabajar en Excel local: Archivo → Descargar → Microsoft Excel (.xlsx).
 */

const SHEET_NAME = 'Consultas_Martinez_Asoc';
const HEADERS = [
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

function getOrCreateLeadsSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);

  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#08565E');
    headerRange.setFontColor('#FFFFFF');
    sheet.setFrozenRows(1);
    headerRange.createFilter();
  }

  return sheet;
}

function formatArgentinaTimestamp(isoString) {
  const date = isoString ? new Date(isoString) : new Date();
  return Utilities.formatDate(date, 'America/Argentina/Tucuman', 'dd/MM/yyyy HH:mm');
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const rawBody = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    const data = JSON.parse(rawBody);
    const sheet = getOrCreateLeadsSheet();

    // Actualización de estado de pago (Paso 2 -> Paso 3) buscando por columna Referencia (col 2)
    if (data.action === 'confirm_payment' && data.referencia) {
      const lastRow = sheet.getLastRow();
      if (lastRow > 1) {
        const refs = sheet.getRange(2, 2, lastRow - 1, 1).getValues();
        for (let i = refs.length - 1; i >= 0; i--) {
          if (String(refs[i][0]).trim() === String(data.referencia).trim()) {
            const rowNumber = i + 2;
            sheet.getRange(rowNumber, 12).setValue(data.estadoPago || 'Transferencia confirmada ($20.000)');
            if (data.comprobante) {
              sheet.getRange(rowNumber, 13).setValue(String(data.comprobante).trim());
            }
            return jsonResponse({ ok: true, updated: true, referencia: data.referencia });
          }
        }
      }
      return jsonResponse({ ok: true, updated: false, referencia: data.referencia });
    }

    // Alta de consulta (Paso 1) con las 13 columnas filtrables por Área, Responsable y Estado Pago
    sheet.appendRow([
      formatArgentinaTimestamp(data.fecha),
      data.referencia || '',
      data.area || '',
      data.responsable || '',
      data.nombre || '',
      data.apellido || '',
      data.correo || '',
      data.telefono || '',
      data.canalPreferido || '',
      data.motivo || '',
      data.origen || 'Formulario Web',
      data.estadoPago || 'Pendiente transferencia ($20.000)',
      data.comprobante || '',
    ]);

    return jsonResponse({ ok: true, created: true, referencia: data.referencia || '' });
  } catch (err) {
    return jsonResponse({ ok: false, error: String(err) });
  } finally {
    lock.releaseLock();
  }
}
