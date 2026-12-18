// thermometerLogic.js — Motor puro de ramificación condicional enfocado en puntos débiles PyME (sin doble carga)
import { DIAGNOSTIC_STEPS, MATURITY_LEVELS } from '../data/thermometerData.js';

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
 * Valida un paso específico (single o multi) con mensajes claros en español rioplatense.
 */
export function validateDiagnosticStep(step, answers = {}) {
  if (!step) {
    return { valid: false, error: 'Paso de diagnóstico inválido.' };
  }

  if (step.kind === 'single') {
    const selected = answers[step.id];
    const valid = Boolean(selected && selected.id);
    return {
      valid,
      error: valid ? null : 'Elegí una opción para continuar con tu diagnóstico.',
    };
  }

  if (step.kind === 'multi') {
    const selectedList = answers[step.id];
    const valid = Array.isArray(selectedList) && selectedList.length > 0;
    return {
      valid,
      error: valid ? null : 'Seleccioná al menos una situación que aplique a tu negocio.',
    };
  }

  return { valid: true, error: null };
}

/**
 * Verifica que todos los pasos activos del flujo estén completos y válidos.
 */
export function validateDiagnosticSubmission(answers = {}) {
  const activeSteps = getActiveDiagnosticSteps(answers);
  const missingSteps = [];

  for (const step of activeSteps) {
    const check = validateDiagnosticStep(step, answers);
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
  const isMono = answers.stage?.id === 'monotributo';

  let suggestedArea = focusArea || (isMono ? 'Monotributistas / Impuestos' : 'Responsables Inscriptos / Empresas');

  if (focusArea === 'Monotributistas / Impuestos' && !isMono) {
    suggestedArea = 'Responsables Inscriptos / Empresas';
  }
  if (teamChoice === 'auditoria_interna') {
    suggestedArea = 'Balances y Auditoría';
  }

  if (suggestedArea === 'Procesos y RR.HH.') {
    return {
      suggestedArea,
      suggestedLead: 'Lic. Sebastián Martínez',
      supportTeam: 'María Laura Ugarte · Rocío Paz',
    };
  }

  if (suggestedArea === 'Balances y Auditoría') {
    return {
      suggestedArea,
      suggestedLead: 'CPN Hebe Guerrero · CPN Gustavo Recupero',
      supportTeam: 'CPN Nicolás Martínez',
    };
  }

  return {
    suggestedArea,
    suggestedLead: 'CPN Nicolás Martínez',
    supportTeam: 'CPN María Lucía Dibi · CPN Gustavo Recupero',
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
      'Base operativa ordenada, con oportunidad de blindar rentabilidad mediante planificación tributaria anual y tableros ejecutivos.'
    );
  }

  return findings.slice(0, 4);
}

function buildActionPlan(answers) {
  const steps = [];
  const pushUnique = (text) => {
    if (text && !steps.includes(text)) steps.push(text);
  };

  if (Array.isArray(answers.fiscal_detail) && answers.fiscal_detail.length > 0) {
    pushUnique(answers.fiscal_detail[0].actionStep);
  }
  pushUnique(answers.fiscal?.actionStep);
  pushUnique(answers.balances_detail?.actionStep);
  pushUnique(answers.team_detail?.actionStep);
  pushUnique(answers.accounting?.actionStep);
  pushUnique(answers.stage?.actionStep);

  const phases = [
    'Semana 1 · Frenar riesgos inmediatos',
    'Mes 1 · Orden fiscal y contable',
    'Trimestre 1 · Control y escalabilidad',
  ];

  return phases.map((phase, idx) => ({
    phase,
    detail:
      steps[idx] ||
      'Establecer reunión de seguimiento mensual con indicadores claros de impuestos, caja y equipo.',
  }));
}

export function calculateDiagnosticResult(answers = {}) {
  const activeSteps = getActiveDiagnosticSteps(answers);

  for (const step of activeSteps) {
    const check = validateDiagnosticStep(step, answers);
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

  const pillars = activeSteps.map((step) => {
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

  const weakPointsBrief = criticalFindings.slice(0, 2).join(' | ');
  const contactContextSummary = `${maturity.label} (${totalScore}/100) · Puntos débiles: ${weakPointsBrief}`;
  const prefillReason = `Diagnóstico PyME (${maturity.label}, ${totalScore}/100). Prioridad: ${answers.focus.answerText}. Puntos débiles detectados: ${weakPointsBrief}`;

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
    contactContextSummary,
    prefillReason,
  };
}
