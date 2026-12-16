// validators.test.mjs — Pruebas de máscara (381), validadores, WhatsApp y datos del equipo
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  MAX_CONTACT_NOTES_LENGTH,
  filterDeadlines,
  filterTeamMembers,
  formatTucumanPhone,
  generateReferenceCode,
  isValidEmail,
  isValidSavedConsultation,
  normalizeArgentineWhatsAppDigits,
  validateAlertForm,
  validateContactForm,
  validateEmail,
  validateName,
  validateNotes,
  validatePhone,
} from '../src/lib/validators.js';
import {
  buildAlertWhatsAppUrl,
  buildChecklistText,
  buildContactWhatsAppMessage,
  buildContactWhatsAppUrl,
  buildWhatsAppUrl,
  isSafeExternalUrl,
} from '../src/lib/contact.js';
import { readStorage, removeStorage, writeStorage } from '../src/lib/storage.js';
import { SERVICE_AREAS, STUDIO_INFO } from '../src/data/studioConfig.js';
import { CONTACT_TOPICS_BY_AREA, getContactAreaConfig } from '../src/data/contactTopicsData.js';
import { TEAM_MEMBERS } from '../src/data/teamData.js';
import { MONTHLY_CHECKLIST_ITEMS, TAX_DEADLINES } from '../src/data/resourcesData.js';

const FRONT_ROOT = fileURLToPath(new URL('..', import.meta.url));
let passed = 0;

function runTest(name, fn) {
  fn();
  passed++;
  console.log(`  ✔ ${name}`);
}

console.log('Ejecutando validators.test.mjs...');

runTest('formatTucumanPhone aplica máscara (381) y +54 9 381 correctamente', () => {
  assert.equal(formatTucumanPhone('3815865561'), '381 586-5561');
  assert.equal(formatTucumanPhone('381-555-1234'), '381 555-1234');
  assert.equal(formatTucumanPhone('38155'), '381 55');
  assert.equal(formatTucumanPhone('5493815865561'), '+54 9 381 586-5561');
  assert.equal(formatTucumanPhone(''), '');
});

runTest('normalizeArgentineWhatsAppDigits normaliza el número oficial de la oficina', () => {
  assert.equal(normalizeArgentineWhatsAppDigits('+54 9 3815 86-5561'), '5493815865561');
  assert.equal(normalizeArgentineWhatsAppDigits('0381 15 586-5561'), '5493815865561');
  assert.equal(normalizeArgentineWhatsAppDigits('3815865561'), '5493815865561');
  assert.equal(STUDIO_INFO.whatsappNumber, '5493815865561');
});

runTest('validateName, validatePhone y validateEmail cumplen contrato { valid, error }', () => {
  assert.equal(validateName('12345').valid, false);
  assert.ok(validateName('Jo').error);
  assert.equal(validateName('Martín González').valid, true);

  assert.equal(validatePhone('38155').valid, false);
  assert.equal(validatePhone('0000000000').valid, false);
  assert.equal(validatePhone('381 586-5561').valid, true);
  assert.equal(validatePhone('', { required: false }).valid, true);

  assert.equal(isValidEmail('estudio@empresa.com.ar'), true);
  assert.equal(isValidEmail('mal-correo@'), false);
  assert.equal(validateEmail('', { required: false }).valid, true);
  assert.equal(validateEmail('', { required: true }).valid, false);
});

runTest('validateContactForm valida nombre, teléfono y email opcional', () => {
  const invalid = validateContactForm({ name: '12', phone: '3815', email: 'mal@' });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.email);

  const validNoEmail = validateContactForm({
    name: 'Martín González',
    phone: '381 555-1234',
    email: '',
  });
  assert.equal(validNoEmail.valid, true);

  const validWithEmail = validateContactForm({
    name: 'Martín González',
    phone: '381 555-1234',
    email: 'martin@norte.com.ar',
  });
  assert.equal(validWithEmail.valid, true);
});

runTest('validateAlertForm exige teléfono o email según canal elegido y al menos 1 vencimiento', () => {
  const noDeadlines = validateAlertForm({
    name: 'Ana Pérez',
    phone: '381 555-9988',
    email: '',
    cuitEnding: '4',
    channel: 'WhatsApp',
    deadlineIds: [],
  });
  assert.equal(noDeadlines.valid, false);
  assert.ok(noDeadlines.errors.deadlines);

  const emailOnlyMissing = validateAlertForm({
    name: 'Ana Pérez',
    phone: '',
    email: '',
    cuitEnding: '4',
    channel: 'Email',
    deadlineIds: ['iva-digital'],
  });
  assert.equal(emailOnlyMissing.valid, false);
  assert.ok(emailOnlyMissing.errors.email);

  const bothValid = validateAlertForm({
    name: 'Ana Pérez',
    phone: '381 555-9988',
    email: 'ana@comercio.com',
    cuitEnding: '4',
    channel: 'WhatsApp y Email',
    deadlineIds: ['iva-digital', 'iibb-dgr'],
  });
  assert.equal(bothValid.valid, true);
});

runTest('contact.js genera enlaces wa.me/5493815865561 con texto prellenado y valida protocolos', () => {
  const msg = buildContactWhatsAppMessage({
    name: 'Martín González',
    company: 'Distribuidora Norte',
    phone: '381 555-1234',
    email: 'martin@norte.com.ar',
    area: 'Impuestos',
    modality: 'Reunión presencial en San Luis 309',
    urgency: 'Urgente (esta semana)',
    diagnosticContext: 'En Transición (75/100)',
    notes: 'Revisar DGR Tucumán',
  });
  assert.match(msg, /Martín González \(Distribuidora Norte\)/);
  assert.match(msg, /DGR Tucumán/);

  const contactUrl = buildContactWhatsAppUrl({
    name: 'Martín González',
    area: 'Impuestos',
  });
  assert.ok(contactUrl.startsWith('https://wa.me/5493815865561?text='));

  const alertUrl = buildAlertWhatsAppUrl(
    { name: 'Ana Pérez', cuitEnding: '4', channel: 'WhatsApp', phone: '381 555-9988' },
    ['IVA y Libro IVA Digital']
  );
  assert.ok(alertUrl.startsWith('https://wa.me/5493815865561?text='));
  assert.equal(buildWhatsAppUrl('', ''), STUDIO_INFO.whatsappFallbackUrl);

  assert.equal(isSafeExternalUrl('https://wa.me/5493815865561'), true);
  assert.equal(isSafeExternalUrl('javascript:alert(1)'), false);

  const checklistTxt = buildChecklistText(
    MONTHLY_CHECKLIST_ITEMS,
    { c1: true },
    TAX_DEADLINES
  );
  assert.match(checklistTxt, /\[X\]/);
  assert.match(checklistTxt, /5493815865561/);
  assert.match(STUDIO_INFO.crossStreets, /Crisóstomo Álvarez/);
  assert.match(STUDIO_INFO.crossStreets, /San Lorenzo/);
  assert.ok(!/Av\.?\s*Roca/i.test(STUDIO_INFO.crossStreets));
});

runTest('filtros, storage en memoria y códigos de referencia funcionan de forma determinística', () => {
  assert.equal(filterTeamMembers(TEAM_MEMBERS, 'all').length, 7);
  assert.equal(filterTeamMembers(TEAM_MEMBERS, 'contable').length, 4);
  assert.equal(filterTeamMembers(TEAM_MEMBERS, 'admin').length, 3);
  assert.equal(filterDeadlines(TAX_DEADLINES, 'all').length, 4);
  assert.equal(filterDeadlines(TAX_DEADLINES, 'DGR Tucumán').length, 1);

  assert.match(generateReferenceCode('CON'), /^MA-CON-\d{6}-\d{4}$/);
  assert.match(generateReferenceCode('ALR'), /^MA-ALR-\d{6}-\d{4}$/);

  assert.equal(writeStorage('test_key', { ok: true }), true);
  assert.deepEqual(readStorage('test_key'), { ok: true });
  removeStorage('test_key');
  assert.equal(readStorage('test_key', null), null);
});

runTest('teamData tiene los 7 integrantes con shortName explícito y fotos reales verificadas', () => {
  assert.equal(TEAM_MEMBERS.length, 7);
  for (const member of TEAM_MEMBERS) {
    assert.ok(member.shortName && member.shortName.length >= 3, `Falta shortName en ${member.id}`);
    assert.notEqual(member.shortName, 'Paz');
    assert.notEqual(member.shortName, 'Laura');

    if (member.id === 'rocio-paz') {
      assert.equal(member.photo, null);
      assert.equal(member.initials, 'RP');
      assert.ok(!member.helpsWith.join(' ').includes('sin importa '));
    } else {
      assert.ok(member.photo && member.photo.startsWith('/images/team/'));
      const absPhoto = path.join(FRONT_ROOT, 'public', member.photo.replace(/^\/+/, ''));
      assert.equal(fs.existsSync(absPhoto), true, `No existe la foto real ${absPhoto}`);
    }
  }
});

runTest('formulario inteligente define motivos contextuales por cada área y los integra en WhatsApp', () => {
  for (const area of SERVICE_AREAS) {
    const cfg = getContactAreaConfig(area);
    assert.ok(CONTACT_TOPICS_BY_AREA[area], `Falta configuración de temas para ${area}`);
    assert.ok(cfg.topics.length >= 3, `Faltan temas sugeridos en ${area}`);
    assert.ok(cfg.lead && cfg.placeholderNotes);
  }

  const msgWithTopics = buildContactWhatsAppMessage({
    name: 'Laura Medina',
    company: 'Ferretería Centro',
    phone: '381 555-8899',
    area: 'Impuestos',
    topics: ['IVA, DGR Tucumán y TEM', 'Retenciones bancarias (SIRCREB)'],
    modality: 'Videollamada',
    urgency: 'Urgente (esta semana)',
  });
  assert.match(msgWithTopics, /Quiero averiguar sobre: IVA, DGR Tucumán y TEM, Retenciones bancarias \(SIRCREB\)/);

  const tooLongNotes = 'x'.repeat(MAX_CONTACT_NOTES_LENGTH + 10);
  assert.equal(validateNotes(tooLongNotes).valid, false);
  assert.equal(
    validateContactForm({
      name: 'Laura Medina',
      phone: '381 555-8899',
      notes: tooLongNotes,
    }).valid,
    false
  );

  assert.equal(isValidSavedConsultation({ id: 'MA-CON-261215-1234', area: 'Impuestos', message: 'Hola' }), true);
  assert.equal(isValidSavedConsultation({ bad: true }), false);
  assert.equal(isValidSavedConsultation(null), false);
});

console.log(`✔ validators.test.mjs OK (${passed} pruebas pasadas)`);
