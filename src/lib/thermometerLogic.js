// thermometerLogic.js — Motor puro de ramificación condicional, validación y diagnóstico PyME
import { DIAGNOSTIC_STEPS, MATURITY_LEVELS } from '../data/thermometerData.js';
import { buildWhatsAppUrl } from './contact.js';
import { validateName, validatePhone } from './validators.js';

/**
 * Devuelve la lista dinámica de pasos activos según las respuestas acumuladas.
 */
export function getActiveDiagnosticSteps(answers = {}) {
  return DIAGNOSTIC_STEPS.filter((step) => {
    if (typeof step.when !== 'function') return true;
    return Boolean(step.when(answers));
  });
}

/**
 * Devuelve las etiquetas de ramas condicionales actualmente activadas.
 */
export function getActiveBranchLabels(answers = {}) {
  return getActiveDiagnosticSteps(answers)
    .filter((step) => Boolean(step.branchLabel))
    .map((step) => step.branchLabel);
}

/**
 * Valida un paso específico (single, multi o profile) con mensajes claros en español rioplatense.
 */
export function validateDiagnosticStep(step, answers = {}, profile = {}) {
  if (!step) {
    return { valid: false, error: 'Paso de diagnóstico inválido.', fieldErrors: {} };
  }

  if (step.kind === 'single') {
    const selected = answers[step.id];
    const valid = Boolean(selected && selected.id);
    return {
      valid,
      error: valid ? null : 'Elegí una opción para continuar con tu diagnóstico.',
      fieldErrors: {},
    };
  }

  if (step.kind === 'multi') {
    const selectedList = answers[step.id];
    const valid = Array.isArray(selectedList) && selectedList.length > 0;
    return {
      valid,
      error: valid ? null : 'Seleccioná al menos una situación que aplique a tu negocio.',
      fieldErrors: {},
    };
  }

  if (step.kind === 'profile') {
    const nameCheck = validateName(profile.name);
    const phoneCheck = validatePhone(profile.phone, { required: true });
    const valid = nameCheck.valid && phoneCheck.valid;
    return {
      valid,
      error: valid ? null : 'Revisá los campos resaltados antes de emitir tu diagnóstico.',
      fieldErrors: {
        name: nameCheck.error,
        phone: phoneCheck.error,
      },
    };
  }

  return { valid: true, error: null, fieldErrors: {} };
}

/**
 * Verifica que todos los pasos activos del flujo estén completos y válidos.
 */
export function validateDiagnosticSubmission(answers = {}, profile = {}) {
  const activeSteps = getActiveDiagnosticSteps(answers);
  const missingSteps = [];

  for (const step of activeSteps) {
    const check = validateDiagnosticStep(step, answers, profile);
    if (!check.valid) {
      missingSteps.push({ stepId: step.id, pillar: step.pillar, error: check.error });
    }
  }

  return {
    valid: missingSteps.length === 0,
    missingSteps,
    activeStepsCount: activeSteps.length,
  };
}

function resolveMaturity(totalScore) {
  if (totalScore < MATURITY_LEVELS.reactive.maxExclusive) return MATURITY_LEVELS.reactive;
  if (totalScore < MATURITY_LEVELS.transition.maxExclusive) return MATURITY_LEVELS.transition;
  return MATURITY_LEVELS.ready;
}

function resolveRouting(answers) {
  const focusArea = answers.focus?.recommendedArea;
  const teamChoice = answers.team_detail?.id;

  let suggestedArea = focusArea || 'Impuestos';
  if (teamChoice === 'auditoria_interna') {
    suggestedArea = 'Balances/Auditoría';
  } else if (answers.fiscal?.id === 'reactivo' && !focusArea) {
    suggestedArea = 'Impuestos';
  }

  if (suggestedArea === 'Reclutamiento RR.HH.' || suggestedArea === 'Asesoramiento PyME') {
    return {
      suggestedArea,
      suggestedLead: 'Lic. Sebastián Martínez',
      supportTeam: 'María Laura Ugarte · Rocío Paz',
    };
  }

  return {
    suggestedArea,
    suggestedLead: 'CPN Nicolás Martínez',
    supportTeam: 'CPN Hebe Guerrero · CPN Gustavo Recupero · CPN María Lucía Dibi',
  };
}

function collectCriticalFindings(answers) {
  const findings = [];
  const pushUnique = (text) => {
    if (text && !findings.includes(text)) findings.push(text);
  };

  pushUnique(answers.fiscal?.finding);
  if (Array.isArray(answers.fiscal_detail)) {
    answers.fiscal_detail.forEach((opt) => pushUnique(opt.finding));
  }
  pushUnique(answers.accounting?.finding);
  pushUnique(answers.team_detail?.finding);
  pushUnique(answers.balances_detail?.finding);

  if (findings.length === 0) {
    findings.push(
      'Base operativa ordenada: oportunidad de pasar a planificación preventiva anual y tableros ejecutivos.'
    );
  }

  return findings.slice(0, 4);
}

function buildActionPlan(answers) {
  const steps = [];
  const pushUnique = (text) => {
    if (text && !steps.includes(text)) steps.push(text);
  };

  // Priorizar lo inmediato: fricción fiscal o detalle fiscal primero
  if (Array.isArray(answers.fiscal_detail) && answers.fiscal_detail.length > 0) {
    pushUnique(answers.fiscal_detail[0].actionStep);
  }
  pushUnique(answers.fiscal?.actionStep);
  pushUnique(answers.balances_detail?.actionStep);
  pushUnique(answers.team_detail?.actionStep);
  pushUnique(answers.accounting?.actionStep);
  pushUnique(answers.stage?.actionStep);

  const phases = [
    'Semana 1 · Orden inmediato',
    'Mes 1 · Implementación',
    'Trimestre 1 · Consolidación',
  ];

  return phases.map((phase, idx) => ({
    phase,
    detail:
      steps[idx] ||
      'Establecer reunión de seguimiento mensual con indicadores claros de impuestos, caja y equipo.',
  }));
}

export function calculateDiagnosticResult(answers = {}, profile = {}) {
  const activeSteps = getActiveDiagnosticSteps(answers);
  const nonProfileSteps = activeSteps.filter((step) => step.kind !== 'profile');

  for (const step of nonProfileSteps) {
    const check = validateDiagnosticStep(step, answers, profile);
    if (!check.valid) {
      throw new Error(`Falta completar el paso "${step.pillar}" para emitir el diagnóstico.`);
    }
  }

  const baseScore =
    (answers.stage?.score ?? 0) +
    (answers.fiscal?.score ?? 0) +
    (answers.accounting?.score ?? 0) +
    (answers.focus?.score ?? 0);

  const fiscalPenalty = Array.isArray(answers.fiscal_detail)
    ? answers.fiscal_detail.reduce((acc, opt) => acc + (opt.penalty ?? 0), 0)
    : 0;

  const totalScore = Math.max(15, Math.min(100, baseScore - fiscalPenalty));
  const maturity = resolveMaturity(totalScore);
  const routing = resolveRouting(answers);
  const criticalFindings = collectCriticalFindings(answers);
  const actionPlan = buildActionPlan(answers);
  const activeBranches = getActiveBranchLabels(answers);

  const pillars = nonProfileSteps.map((step) => {
    const val = answers[step.id];
    const summaryText = Array.isArray(val)
      ? val.map((item) => item.title).join(', ')
      : val?.tag || val?.title || '';
    return {
      id: step.id,
      pillar: step.pillar,
      value: summaryText,
      isBranch: Boolean(step.branchLabel),
    };
  });

  const cleanName = String(profile.name ?? '').trim();
  const cleanBusiness = String(profile.businessName ?? '').trim();
  const cleanPhone = String(profile.phone ?? '').trim();
  const cleanNotes = String(profile.extraNotes ?? '').trim();

  const headerLine = cleanName
    ? `Hola Martínez & Asociados, soy ${cleanName}${cleanBusiness ? ` (${cleanBusiness})` : ''}.`
    : 'Hola Martínez & Asociados.';

  const detailsParts = [
    `${headerLine} Completé el Diagnóstico PyME (${totalScore}/100 — ${maturity.label}).`,
    `Escala: ${answers.stage.answerText}.`,
    `Fiscal: ${answers.fiscal.answerText}${Array.isArray(answers.fiscal_detail) && answers.fiscal_detail.length > 0
      ? ` (${answers.fiscal_detail.map((d) => d.answerText).join('; ')})`
      : ''
    }.`,
    `Contable: ${answers.accounting.answerText}.`,
    `Prioridad: ${answers.focus.answerText}.`,
    answers.team_detail ? `Equipo/Procesos: ${answers.team_detail.answerText}.` : '',
    answers.balances_detail ? `Objetivo contable: ${answers.balances_detail.answerText}.` : '',
    cleanPhone ? `WhatsApp: ${cleanPhone}.` : '',
    cleanNotes ? `Nota: ${cleanNotes}.` : '',
    `Derivación sugerida: ${routing.suggestedLead} (${routing.suggestedArea}).`,
  ].filter(Boolean);

  const whatsappMessage = detailsParts.join(' ');

  return {
    totalScore,
    maturityLevel: maturity.label,
    maturitySummary: maturity.summary,
    criticalFindings,
    actionPlan,
    activeBranches,
    pillars,
    suggestedArea: routing.suggestedArea,
    suggestedLead: routing.suggestedLead,
    supportTeam: routing.supportTeam,
    profile: {
      name: cleanName,
      businessName: cleanBusiness,
      phone: cleanPhone,
      extraNotes: cleanNotes,
    },
    contactContextSummary: `${maturity.label} (${totalScore}/100) · ${answers.focus.answerText}${activeBranches.length > 0 ? ` · ${activeBranches.join(' + ')}` : ''
      }`,
    whatsappMessage,
    whatsappUrl: buildWhatsAppUrl(whatsappMessage),
  };
}
