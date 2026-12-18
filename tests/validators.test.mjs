// validators.test.mjs — Pruebas de validadores, pago $20.000, Sheets/Excel, FAQ y navegación F5-safe
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  MAX_CONTACT_NOTES_LENGTH,
  canUnlockWhatsApp,
  filterTeamMembers,
  formatTucumanPhone,
  generateReferenceCode,
  isValidEmail,
  isValidSavedConsultation,
  normalizeArgentineWhatsAppDigits,
  validateContactForm,
  validateEmail,
  validateFirstName,
  validateLastName,
  validateNotes,
  validatePaymentConfirmation,
  validatePhone,
  validatePreferredChannel,
} from '../src/lib/validators.js';
import {
  buildContactWhatsAppMessage,
  buildContactWhatsAppUrl,
  buildWhatsAppUrl,
  isSafeExternalUrl,
} from '../src/lib/contact.js';
import {
  LEAD_SHEET_COLUMNS,
  buildLeadSheetPayload,
  confirmLeadPaymentInSheets,
  submitLeadToSheets,
} from '../src/lib/leadsApi.js';
import { VALID_VIEWS, resolveViewFromLocation } from '../src/lib/navigation.js';
import { readStorage, removeStorage, writeStorage } from '../src/lib/storage.js';
import {
  CONSULTATION_CHANNELS,
  CONSULTATION_POLICY,
  NAV_LINKS,
  SERVICE_AREAS,
  STUDIO_INFO,
} from '../src/data/studioConfig.js';
import { CONTACT_TOPICS_BY_AREA, getContactAreaConfig } from '../src/data/contactTopicsData.js';
import { FAQ_CATEGORIES, FAQ_ITEMS, filterFaqItems } from '../src/data/faqData.js';
import { TEAM_MEMBERS } from '../src/data/teamData.js';

const FRONT_ROOT = fileURLToPath(new URL('..', import.meta.url));
let passed = 0;

async function runTest(name, fn) {
  await fn();
  passed++;
  console.log(`  ✔ ${name}`);
}

console.log('Ejecutando validators.test.mjs...');

await runTest('formatTucumanPhone y normalizeArgentineWhatsAppDigits normalizan el 381 oficial', () => {
  assert.equal(formatTucumanPhone('3815865561'), '381 586-5561');
  assert.equal(formatTucumanPhone('5493815865561'), '+54 9 381 586-5561');
  assert.equal(normalizeArgentineWhatsAppDigits('+54 9 3815 86-5561'), '5493815865561');
  assert.equal(normalizeArgentineWhatsAppDigits('0381 15 586-5561'), '5493815865561');
  assert.equal(STUDIO_INFO.whatsappNumber, '5493815865561');
});

await runTest('Nombre y Apellido separados, correo obligatorio y canal WhatsApp/Mail/Google Meet', () => {
  assert.equal(validateFirstName('M').valid, false);
  assert.equal(validateFirstName('123').valid, false);
  assert.equal(validateFirstName('Martín').valid, true);

  assert.equal(validateLastName('G').valid, false);
  assert.equal(validateLastName('González').valid, true);

  assert.equal(validateEmail('', { required: true }).valid, false);
  assert.equal(isValidEmail('martin@pyme.com.ar'), true);
  assert.equal(validatePhone('0000000000').valid, false);
  assert.equal(validatePhone('381 586-5561').valid, true);

  for (const ch of CONSULTATION_CHANNELS) {
    assert.equal(validatePreferredChannel(ch.value).valid, true);
  }
  assert.equal(validatePreferredChannel('Telegram').valid, false);
});

await runTest('validateContactForm exige área, nombre, apellido, correo, teléfono, canal y motivo', () => {
  const invalid = validateContactForm({
    area: SERVICE_AREAS[0],
    firstName: 'Martín',
    lastName: '',
    email: '',
    phone: '381 555-1234',
    channel: 'Google Meet',
    reason: '',
    topics: [],
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.lastName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.reason);

  const valid = validateContactForm({
    area: 'Trámites Puntuales',
    firstName: 'Martín',
    lastName: 'González',
    email: 'martin@norte.com.ar',
    phone: '381 555-1234',
    channel: 'Google Meet',
    reason: 'Necesito certificación de ingresos CGCET para banco',
    topics: [],
  });
  assert.equal(valid.valid, true);

  const tooLong = 'x'.repeat(MAX_CONTACT_NOTES_LENGTH + 10);
  assert.equal(validateNotes(tooLong).valid, false);
});

await runTest('flujo de pago ($20.000) bloquea estrictamente WhatsApp hasta confirmar transferencia', () => {
  assert.equal(CONSULTATION_POLICY.feeAmount, 20000);
  assert.equal(CONSULTATION_POLICY.feeDisplay, '$20.000');

  assert.equal(canUnlockWhatsApp({ step1Saved: false, paymentConfirmed: false, referenceId: '' }), false);
  assert.equal(
    canUnlockWhatsApp({ step1Saved: true, paymentConfirmed: false, referenceId: 'MA-CON-261217-1234' }),
    false
  );
  assert.equal(
    canUnlockWhatsApp({ step1Saved: false, paymentConfirmed: true, referenceId: 'MA-CON-261217-1234' }),
    false
  );
  assert.equal(
    canUnlockWhatsApp({ step1Saved: true, paymentConfirmed: true, referenceId: 'MA-CON-261217-1234' }),
    true
  );

  assert.equal(validatePaymentConfirmation({ confirmed: false }).valid, false);
  assert.equal(validatePaymentConfirmation({ confirmed: true, receiptNumber: '12' }).valid, false);
  assert.equal(validatePaymentConfirmation({ confirmed: true, receiptNumber: 'OP-948271' }).valid, true);
});

await runTest('leadsApi construye las 13 columnas de Excel/Sheets y realiza POST al webhook', async () => {
  assert.equal(LEAD_SHEET_COLUMNS.length, 13);

  const payload = buildLeadSheetPayload({
    referenceId: 'MA-CON-261217-4455',
    area: 'Trámites Puntuales',
    firstName: 'Laura',
    lastName: 'Medina',
    email: 'laura@comercio.com.ar',
    phone: '381 555-8899',
    channel: 'Mail',
    topics: ['Recupero de retenciones bancarias (SIRCREB / DGR)'],
    reason: 'El banco nos retiene hace 3 meses',
  });

  assert.equal(payload.referencia, 'MA-CON-261217-4455');
  assert.equal(payload.area, 'Trámites Puntuales');
  assert.ok(payload.responsable.includes('Nicolás Martínez'));
  assert.equal(payload.canalPreferido, 'Mail');
  assert.match(payload.estadoPago, /\$20\.000/);

  const localRes = await submitLeadToSheets(payload, { webhookUrl: '' });
  assert.equal(localRes.ok, true);
  assert.equal(localRes.mode, 'local');

  let capturedRequest = null;
  const mockFetch = async (url, init) => {
    capturedRequest = { url, init };
    return { ok: true, status: 200 };
  };
  const hookRes = await submitLeadToSheets(payload, {
    webhookUrl: 'https://script.google.com/macros/s/demo/exec',
    fetchImpl: mockFetch,
  });
  assert.equal(hookRes.mode, 'webhook');
  assert.equal(capturedRequest.init.method, 'POST');
  assert.equal(JSON.parse(capturedRequest.init.body).referencia, 'MA-CON-261217-4455');

  const confirmRes = await confirmLeadPaymentInSheets(
    { referencia: 'MA-CON-261217-4455', comprobante: 'OP-887766' },
    { webhookUrl: 'https://script.google.com/macros/s/demo/exec', fetchImpl: mockFetch }
  );
  assert.equal(confirmRes.mode, 'webhook');
  assert.equal(JSON.parse(capturedRequest.init.body).action, 'confirm_payment');
});

await runTest('resolveViewFromLocation resuelve hashes, paths de Vercel, #equipo/#faq y limpia rutas obsoletas', () => {
  assert.deepEqual(VALID_VIEWS, ['inicio', 'servicios', 'termometro', 'contacto']);
  assert.deepEqual(
    NAV_LINKS.map((l) => l.id),
    VALID_VIEWS
  );

  // Hashes válidos y sub-parámetros
  assert.deepEqual(resolveViewFromLocation({ pathname: '/', hash: '#servicios' }), {
    view: 'servicios',
    anchorId: null,
    needsNormalize: false,
  });
  assert.deepEqual(resolveViewFromLocation({ pathname: '/', hash: '#contacto?origen=diag' }), {
    view: 'contacto',
    anchorId: null,
    needsNormalize: false,
  });

  // Paths directos en producción (Vercel rewrite)
  assert.deepEqual(resolveViewFromLocation({ pathname: '/servicios', hash: '' }), {
    view: 'servicios',
    anchorId: null,
    needsNormalize: true,
  });
  assert.deepEqual(resolveViewFromLocation({ pathname: '/contacto', hash: '' }), {
    view: 'contacto',
    anchorId: null,
    needsNormalize: true,
  });

  // Compatibilidad hacia atrás (#equipo y #faq viven dentro de Inicio)
  assert.deepEqual(resolveViewFromLocation({ pathname: '/', hash: '#equipo' }), {
    view: 'inicio',
    anchorId: 'equipo',
    needsNormalize: false,
  });
  assert.deepEqual(resolveViewFromLocation({ pathname: '/', hash: '#faq' }), {
    view: 'inicio',
    anchorId: 'faq',
    needsNormalize: false,
  });

  // Ruta eliminada (#vencimientos) y desconocida -> inicio con normalización
  assert.deepEqual(resolveViewFromLocation({ pathname: '/', hash: '#vencimientos' }), {
    view: 'inicio',
    anchorId: null,
    needsNormalize: true,
  });
  assert.deepEqual(resolveViewFromLocation({ pathname: '/ruta-inexistente', hash: '' }), {
    view: 'inicio',
    anchorId: null,
    needsNormalize: true,
  });
});

await runTest('contact.js, faqData.js segmentado, 5 áreas de contacto y fotos reales del equipo', () => {
  const msg = buildContactWhatsAppMessage({
    referenceId: 'MA-CON-261217-1020',
    firstName: 'Martín',
    lastName: 'González',
    area: 'Responsables Inscriptos / Empresas',
    channel: 'Google Meet',
    email: 'martin@norte.com.ar',
    phone: '381 555-1234',
    topics: ['IVA, Ganancias, DGR Tucumán / Convenio Multilateral'],
    reason: 'Ordenar liquidaciones mensuales',
    receiptNumber: 'OP-556677',
  });

  assert.match(msg, /Martín González/);
  assert.match(msg, /Canal preferido: Google Meet/);
  assert.match(msg, /Transferencia de \$20\.000 confirmada/);

  const url = buildContactWhatsAppUrl({ firstName: 'Martín', lastName: 'González', area: SERVICE_AREAS[0] });
  assert.ok(url.startsWith('https://wa.me/5493815865561?text='));
  assert.equal(buildWhatsAppUrl('', ''), STUDIO_INFO.whatsappFallbackUrl);
  assert.equal(isSafeExternalUrl('https://wa.me/5493815865561'), true);
  assert.equal(isSafeExternalUrl('javascript:alert(1)'), false);

  // FAQ segmentado por categoría
  assert.ok(FAQ_ITEMS.length >= 10);
  assert.equal(FAQ_CATEGORIES.length, 5);
  for (const cat of FAQ_CATEGORIES) {
    assert.ok(filterFaqItems(FAQ_ITEMS, cat.id).length >= 2, `Faltan preguntas en categoría ${cat.id}`);
  }

  // 5 áreas, storage y fotos reales
  assert.equal(SERVICE_AREAS.length, 5);
  for (const area of SERVICE_AREAS) {
    assert.ok(CONTACT_TOPICS_BY_AREA[area]);
    const cfg = getContactAreaConfig(area);
    assert.ok(cfg.topics.length >= 3 && cfg.lead && cfg.placeholderReason);
  }

  assert.equal(filterTeamMembers(TEAM_MEMBERS, 'all').length, 7);
  assert.match(generateReferenceCode('CON'), /^MA-CON-\d{6}-\d{4}$/);

  assert.equal(writeStorage('test_key', { ok: true }), true);
  assert.deepEqual(readStorage('test_key'), { ok: true });
  removeStorage('test_key');

  assert.equal(isValidSavedConsultation({ id: 'MA-CON-261217-1234', area: SERVICE_AREAS[0], message: 'Hola' }), true);
  assert.equal(isValidSavedConsultation(null), false);

  for (const member of TEAM_MEMBERS) {
    assert.ok(SERVICE_AREAS.includes(member.targetServiceArea));
    if (member.id === 'rocio-paz') {
      assert.equal(member.photo, null);
      assert.equal(member.initials, 'RP');
    } else {
      const absPhoto = path.join(FRONT_ROOT, 'public', member.photo.replace(/^\/+/, ''));
      assert.equal(fs.existsSync(absPhoto), true, `No existe foto real ${absPhoto}`);
    }
  }
});

console.log(`✔ validators.test.mjs OK (${passed} pruebas pasadas)`);
