// ThermometerSection.jsx — Diagnóstico PyME condicional enfocado en detectar puntos débiles
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, GitBranch, RotateCcw } from 'lucide-react';
import { useThermometer } from '@/hooks/useThermometer';
import { Alert } from '@/components/ui/Alert';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ThermometerResult } from './ThermometerResult';
import { ThermometerStepView } from './ThermometerStepView';
import { EASE_EXECUTIVE } from '@/lib/motion';

export function ThermometerSection({ onApplyDiagnosticToContact }) {
  const {
    activeSteps,
    activeBranches,
    stepIndex,
    direction,
    currentStep,
    answers,
    stepError,
    isCompleted,
    completedQuestionsCount,
    remainingStepsCount,
    result,
    selectSingleOption,
    toggleMultiOption,
    goNext,
    goBack,
    jumpToStep,
    reset,
  } = useThermometer();

  const progressRatio = isCompleted
    ? 100
    : Math.round(((stepIndex + 1) / Math.max(1, activeSteps.length)) * 100);

  return (
    <section id="termometro" className="py-8 md:py-12 bg-transparent">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <SectionHeader
            align="center"
            eyebrow="Diagnóstico PyME Interactivo"
            title="Detectá los puntos débiles de tu negocio en 1 minuto"
            description="Respondé preguntas adaptativas sobre impuestos, caja, balances y equipo. Te mostramos los riesgos concretos y preparamos tu consulta sin pedirte datos dos veces."
          />
        </div>

        <div className="rounded-panel bg-surface border border-border-subtle p-4 sm:p-6 shadow-card-hover">
          {/* Cabecera de progreso dinámico */}
          <div className="pb-4 mb-5 border-b border-border-subtle space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
              <span className="text-primary uppercase tracking-[0.06em] tabular-nums">
                {isCompleted
                  ? `Diagnóstico completado · ${activeSteps.length} bloques evaluados`
                  : `Paso ${stepIndex + 1} de ${activeSteps.length} · ${currentStep?.pillar ?? ''}`}
              </span>

              <span className="text-text-secondary tabular-nums">
                {isCompleted
                  ? 'Puntos débiles identificados'
                  : remainingStepsCount === 0
                    ? 'Listo para emitir diagnóstico'
                    : `${completedQuestionsCount} de ${activeSteps.length} respondidos`}
              </span>
            </div>

            <div className="w-full h-1.5 bg-surface-alt rounded-full overflow-hidden">
              <motion.div
                initial={false}
                animate={{ width: `${progressRatio}%` }}
                transition={{ duration: 0.25, ease: EASE_EXECUTIVE }}
                className="h-full bg-primary rounded-full"
              />
            </div>

            {activeBranches.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                <span className="inline-flex items-center gap-1 font-semibold text-text-secondary">
                  <GitBranch className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  Ramas activadas:
                </span>
                {activeBranches.map((label) => (
                  <span
                    key={label}
                    className="px-2 py-0.5 rounded-full bg-primary-light text-on-primary-light font-semibold"
                  >
                    {label}
                  </span>
                ))}
              </div>
            )}

            {!isCompleted && (
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {activeSteps.map((step, idx) => {
                  const isCurrent = idx === stepIndex;
                  const answered = Boolean(
                    answers[step.id] &&
                      (!Array.isArray(answers[step.id]) || answers[step.id].length > 0)
                  );
                  const canJump = idx <= stepIndex || answered;
                  return (
                    <button
                      key={step.id}
                      type="button"
                      disabled={!canJump}
                      onClick={() => jumpToStep(idx)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${isCurrent
                        ? 'bg-primary text-on-primary'
                        : answered
                          ? 'bg-surface border border-primary/35 text-primary hover:bg-primary-light/40'
                          : 'bg-surface-alt text-text-muted opacity-70 cursor-not-allowed'
                        }`}
                    >
                      {idx + 1}. {step.pillar}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {stepError && !isCompleted && (
            <div className="mb-4">
              <Alert tone="error">{stepError}</Alert>
            </div>
          )}

          <AnimatePresence mode="wait" initial={false}>
            {!isCompleted && currentStep ? (
              <motion.div
                key={currentStep.id}
                initial={{ opacity: 0, x: direction > 0 ? 14 : -14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -12 : 12 }}
                transition={{ duration: 0.2, ease: EASE_EXECUTIVE }}
                className="space-y-4"
              >
                <div>
                  {currentStep.branchLabel && (
                    <p className="text-[11px] font-bold uppercase tracking-[0.09em] text-primary mb-1">
                      Seguimiento condicional · {currentStep.branchLabel}
                    </p>
                  )}
                  <h3 className="font-serif text-lg sm:text-xl font-semibold text-text-primary leading-snug">
                    {currentStep.question}
                  </h3>
                  <p className="text-[13.5px] text-text-secondary mt-1">{currentStep.helper}</p>
                </div>

                <ThermometerStepView
                  step={currentStep}
                  answers={answers}
                  isLastStep={stepIndex === activeSteps.length - 1}
                  onSelectSingle={selectSingleOption}
                  onToggleMulti={toggleMultiOption}
                  onNext={goNext}
                />

                {stepIndex > 0 && (
                  <div className="pt-2 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={goBack}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-secondary hover:text-primary min-h-[36px] px-2 rounded-lg transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Pregunta anterior</span>
                    </button>

                    <button
                      type="button"
                      onClick={reset}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-muted hover:text-text-primary min-h-[36px] px-2 rounded-lg transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Reiniciar</span>
                    </button>
                  </div>
                )}
              </motion.div>
            ) : (
              result && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.24, ease: EASE_EXECUTIVE }}
                >
                  <ThermometerResult
                    result={result}
                    onEditAnswers={goBack}
                    onReset={reset}
                    onApplyToContact={onApplyDiagnosticToContact}
                  />
                </motion.div>
              )
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
