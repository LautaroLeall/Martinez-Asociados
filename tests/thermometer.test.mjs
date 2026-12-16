// thermometer.test.mjs — Pruebas de ramificación condicional, validaciones y diagnóstico PyME
import assert from 'node:assert/strict';
import { DIAGNOSTIC_STEPS } from '../src/data/thermometerData.js';
import {
  calculateDiagnosticResult,
  getActiveBranchLabels,
  getActiveDiagnosticSteps,
  validateDiagnosticStep,
  validateDiagnosticSubmission,
} from '../src/lib/thermometerLogic.js';

let passed = 0;

function runTest(name, fn) {
  fn();
  passed++;
  console.log(`  ✔ ${name}`);
}

function getOption(stepId, optionId) {
  const step = DIAGNOSTIC_STEPS.find((s) => s.id === stepId);
  const opt = step?.options?.find((o) => o.id === optionId);
  assert.ok(opt, `No existe opción ${optionId} en ${stepId}`);
  return opt;
}

console.log('Ejecutando thermometer.test.mjs...');

runTest('activa dinámicamente la rama fiscal cuando hay fricción o Monotributo, y la omite si empresa está planificada', () => {
  const monotributoSteps = getActiveDiagnosticSteps({
    stage: getOption('stage', 'monotributo'),
    fiscal: getOption('fiscal', 'planificado'),
  });
  assert.ok(monotributoSteps.some((s) => s.id === 'fiscal_detail'));

  const empresaPlanificadaSteps = getActiveDiagnosticSteps({
    stage: getOption('stage', 'empresa'),
    fiscal: getOption('fiscal', 'planificado'),
    accounting: getOption('accounting', 'ordenado'),
    focus: getOption('focus', 'rrhh'),
  });
  assert.equal(
    empresaPlanificadaSteps.some((s) => s.id === 'fiscal_detail'),
    false
  );
  assert.equal(
    empresaPlanificadaSteps.some((s) => s.id === 'team_detail'),
    true
  );
  assert.equal(
    empresaPlanificadaSteps.some((s) => s.id === 'balances_detail'),
    false
  );
});

runTest('activa ramas de balances y equipo según combinación de respuestas', () => {
  const branches = getActiveBranchLabels({
    stage: getOption('stage', 'comercio_pyme'),
    fiscal: getOption('fiscal', 'reactivo'),
    accounting: getOption('accounting', 'desorden'),
    focus: getOption('focus', 'balances'),
  });

  assert.deepEqual(branches, [
    'Rama Fiscal ARCA / DGR',
    'Rama Equipo y Procesos',
    'Rama Balances y Costos',
  ]);
});

runTest('valida pasos single, multi y datos de perfil (nombre y teléfono 381)', () => {
  const fiscalDetailStep = DIAGNOSTIC_STEPS.find((s) => s.id === 'fiscal_detail');
  const emptyMulti = validateDiagnosticStep(fiscalDetailStep, { fiscal_detail: [] }, {});
  assert.equal(emptyMulti.valid, false);
  assert.ok(emptyMulti.error);

  const validMulti = validateDiagnosticStep(
    fiscalDetailStep,
    { fiscal_detail: [getOption('fiscal_detail', 'retenciones_dgr')] },
    {}
  );
  assert.equal(validMulti.valid, true);

  const profileStep = DIAGNOSTIC_STEPS.find((s) => s.id === 'profile');
  const badProfile = validateDiagnosticStep(
    profileStep,
    {},
    { name: '12', phone: '381' }
  );
  assert.equal(badProfile.valid, false);
  assert.ok(badProfile.fieldErrors.name);
  assert.ok(badProfile.fieldErrors.phone);

  const okProfile = validateDiagnosticStep(
    profileStep,
    {},
    { name: 'Martín González', phone: '381 586-5561' }
  );
  assert.equal(okProfile.valid, true);
});

runTest('emite diagnóstico concreto para PyME reactiva con retenciones DGR y deriva a CPN Nicolás Martínez', () => {
  const answers = {
    stage: getOption('stage', 'comercio_pyme'),
    fiscal: getOption('fiscal', 'reactivo'),
    fiscal_detail: [
      getOption('fiscal_detail', 'retenciones_dgr'),
      getOption('fiscal_detail', 'sorpresa_iva'),
    ],
    accounting: getOption('accounting', 'desorden'),
    focus: getOption('focus', 'impuestos'),
    team_detail: getOption('team_detail', 'procesos_caja'),
    balances_detail: getOption('balances_detail', 'separar_caja'),
  };
  const profile = {
    name: 'Martín González',
    businessName: 'Distribuidora Norte',
    phone: '381 555-1234',
    extraNotes: 'Nos retienen SIRCREB todos los meses',
  };

  const submission = validateDiagnosticSubmission(answers, profile);
  assert.equal(submission.valid, true);

  const result = calculateDiagnosticResult(answers, profile);
  assert.equal(result.maturityLevel, 'Estado Reactivo');
  assert.ok(result.totalScore < 60);
  assert.equal(result.suggestedLead, 'CPN Nicolás Martínez');
  assert.equal(result.suggestedArea, 'Impuestos');
  assert.ok(result.criticalFindings.some((f) => /SIRCREB/i.test(f)));
  assert.equal(result.actionPlan.length, 3);
  assert.ok(result.whatsappUrl.startsWith('https://wa.me/5493815865561?text='));
  assert.match(decodeURIComponent(result.whatsappUrl), /Martín González \(Distribuidora Norte\)/);
  assert.match(decodeURIComponent(result.whatsappUrl), /SIRCREB/);
});

runTest('emite diagnóstico Listo para Escalar y deriva a Lic. Sebastián Martínez en foco RR.HH.', () => {
  const answers = {
    stage: getOption('stage', 'empresa'),
    fiscal: getOption('fiscal', 'planificado'),
    accounting: getOption('accounting', 'ordenado'),
    focus: getOption('focus', 'rrhh'),
    team_detail: getOption('team_detail', 'reclutamiento'),
  };
  const profile = {
    name: 'Sofía Morales',
    businessName: 'Constructora del Norte SRL',
    phone: '381 612-9000',
  };

  const result = calculateDiagnosticResult(answers, profile);
  assert.equal(result.totalScore, 97);
  assert.equal(result.maturityLevel, 'Listo para Escalar');
  assert.equal(result.suggestedLead, 'Lic. Sebastián Martínez');
  assert.equal(result.suggestedArea, 'Reclutamiento RR.HH.');
  assert.equal(result.activeBranches.length, 1);
  assert.equal(result.actionPlan.length, 3);
});

runTest('lanza error claro si faltan respuestas activas al calcular el resultado', () => {
  assert.throws(
    () =>
      calculateDiagnosticResult({
        stage: getOption('stage', 'monotributo'),
        fiscal: getOption('fiscal', 'reactivo'),
      }),
    /Falta completar/
  );
});

console.log(`✔ thermometer.test.mjs OK (${passed} pruebas pasadas)`);
