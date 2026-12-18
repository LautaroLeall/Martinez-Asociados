// thermometer.test.mjs — Pruebas de ramificación condicional enfocada en puntos débiles (sin doble carga ni atajo WA)
import assert from 'node:assert/strict';
import { SERVICE_AREAS } from '../src/data/studioConfig.js';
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

runTest('no solicita datos personales duplicados (sin paso profile) dentro del Termómetro', () => {
  assert.equal(
    DIAGNOSTIC_STEPS.some((s) => s.id === 'profile' || s.kind === 'profile'),
    false
  );
});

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
  assert.equal(empresaPlanificadaSteps.some((s) => s.id === 'fiscal_detail'), false);
  assert.equal(empresaPlanificadaSteps.some((s) => s.id === 'team_detail'), true);
  assert.equal(empresaPlanificadaSteps.some((s) => s.id === 'balances_detail'), false);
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

runTest('valida pasos single y multi correctamente', () => {
  const fiscalDetailStep = DIAGNOSTIC_STEPS.find((s) => s.id === 'fiscal_detail');
  const emptyMulti = validateDiagnosticStep(fiscalDetailStep, { fiscal_detail: [] });
  assert.equal(emptyMulti.valid, false);
  assert.ok(emptyMulti.error);

  const validMulti = validateDiagnosticStep(fiscalDetailStep, {
    fiscal_detail: [getOption('fiscal_detail', 'retenciones_dgr')],
  });
  assert.equal(validMulti.valid, true);
});

runTest('expone puntos débiles concretos para PyME reactiva y prepara prefill sin abrir WhatsApp directo', () => {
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

  assert.equal(validateDiagnosticSubmission(answers).valid, true);

  const result = calculateDiagnosticResult(answers);
  assert.equal(result.maturityLevel, 'Estado Reactivo');
  assert.ok(result.totalScore < 60);
  assert.equal(result.suggestedLead, 'CPN Nicolás Martínez');
  assert.equal(result.suggestedArea, 'Responsables Inscriptos / Empresas');
  assert.ok(SERVICE_AREAS.includes(result.suggestedArea));
  assert.ok(result.criticalFindings.some((f) => /SIRCREB/i.test(f)));
  assert.equal(result.actionPlan.length, 3);
  assert.match(result.prefillReason, /Puntos débiles detectados/);
  assert.equal(result.whatsappUrl, undefined);
});

runTest('deriva a Monotributistas / Impuestos o Procesos y RR.HH. según escala y foco', () => {
  const monoResult = calculateDiagnosticResult({
    stage: getOption('stage', 'monotributo'),
    fiscal: getOption('fiscal', 'cumplimiento_basico'),
    fiscal_detail: [getOption('fiscal_detail', 'tope_monotributo')],
    accounting: getOption('accounting', 'basico'),
    focus: getOption('focus', 'impuestos'),
  });
  assert.equal(monoResult.suggestedArea, 'Monotributistas / Impuestos');

  const rrhhResult = calculateDiagnosticResult({
    stage: getOption('stage', 'empresa'),
    fiscal: getOption('fiscal', 'planificado'),
    accounting: getOption('accounting', 'ordenado'),
    focus: getOption('focus', 'rrhh'),
    team_detail: getOption('team_detail', 'reclutamiento'),
  });
  assert.equal(rrhhResult.totalScore, 97);
  assert.equal(rrhhResult.suggestedLead, 'Lic. Sebastián Martínez');
  assert.equal(rrhhResult.suggestedArea, 'Procesos y RR.HH.');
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
