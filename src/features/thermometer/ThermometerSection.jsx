// ThermometerSection.jsx — Diagnóstico PyME interactivo y ramificado con avance dinámico
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, GitBranch } from 'lucide-react';
import { useThermometer } from '@/hooks/useThermometer';
import { Alert } from '@/components/ui/Alert';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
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
    profile,
    touchedProfile,
    profileFieldErrors,
    stepError,
    isCompleted,
    remainingStepsCount,
    result,
    copied,
    selectSingleOption,
    toggleMultiOption,
    updateProfileField,
    markProfileTouched,
    goNext,
    goBack,
    jumpToStep,
    reset,
    copySummary,
  } = useThermometer();

  const totalActive = activeSteps.length;
  const barRatio = isCompleted ? 100 : Math.round(((stepIndex + 1) / totalActive) * 100);

  return (
    <section
      id="termometro"
      className="scroll-mt-16 py-12 md:py-16 bg-surface/95 border-b border-border-subtle"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <SectionHeader
            align="center"
            eyebrowTone="gold"
            eyebrow="Diagnóstico Interactivo · Preguntas Dinámicas"
            title="Termómetro de Gestión PyME"
            description="El cuestionario se adapta según tus respuestas sobre ARCA/AFIP, DGR Tucumán, balances, procesos y equipo para devolverte un plan concreto."
            className="mb-7"
          />
        </ScrollReveal>

        <ScrollReveal delay={0.05}>
          <div className="bg-surface-canvas border border-border-subtle rounded-panel p-5 sm:p-6 lg:p-7 shadow-card-hover">
            {/* Indicador dinámico de paso, ramas activas y estado */}
            <div className="mb-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-primary tabular-nums">
                  {isCompleted
                    ? `Diagnóstico emitido · ${totalActive} pasos evaluados`
                    : `Paso ${stepIndex + 1} de ${totalActive} · ${currentStep?.pillar}`}
                </span>
                <span className="text-xs font-medium text-text-secondary tabular-nums">
                  {isCompleted
                    ? 'Listo para enviar al estudio'
                    : remainingStepsCount === 0
                      ? 'Listo para diagnosticar'
                      : `Faltan ${remainingStepsCount} ${remainingStepsCount === 1 ? 'paso activo' : 'pasos activos'
                      }`}
                </span>
              </div>

              <div className="w-full h-1.5 bg-primary-light rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-primary rounded-full"
                  animate={{ width: `${barRatio}%` }}
                  transition={{ duration: 0.28, ease: EASE_EXECUTIVE }}
                />
              </div>

              {/* Chips de ramas condicionales activadas */}
              {activeBranches.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-text-muted mr-1">
                    <GitBranch className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                    <span>Ramas activas:</span>
                  </span>
                  {activeBranches.map((label) => (
                    <span
                      key={label}
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-primary-light text-primary"
                    >
                      {label}
                    </span>
                  ))}
                </div>
              )}

              {/* Navegación rápida entre pasos ya recorridos */}
              {!isCompleted && (
                <div className="flex flex-wrap items-center gap-1.5">
                  {activeSteps.map((step, idx) => {
                    const isCurrent = idx === stepIndex;
                    const canJump = idx < stepIndex;
                    return (
                      <button
                        key={step.id}
                        type="button"
                        disabled={!canJump && !isCurrent}
                        onClick={() => canJump && jumpToStep(idx)}
                        className={`px-2 py-0.5 rounded-md text-[11px] font-semibold transition-colors ${isCurrent
                          ? 'bg-primary text-on-primary'
                          : canJump
                            ? 'bg-surface border border-border-subtle text-text-secondary hover:border-primary hover:text-primary'
                            : 'bg-surface-alt text-text-muted/70 cursor-default'
                          }`}
                      >
                        {idx + 1}. {step.pillar}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {stepError && (
              <div className="mb-4">
                <Alert tone="error">{stepError}</Alert>
              </div>
            )}

            <AnimatePresence mode="wait" initial={false}>
              {!isCompleted && currentStep ? (
                <motion.div
                  key={currentStep.id}
                  initial={{ opacity: 0, x: direction > 0 ? 16 : -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction > 0 ? -12 : 12 }}
                  transition={{ duration: 0.2, ease: EASE_EXECUTIVE }}
                  className="space-y-4"
                >
                  <div>
                    {currentStep.branchLabel && (
                      <p className="text-[11px] font-bold uppercase tracking-[0.09em] text-accent-gold mb-1">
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
                    profile={profile}
                    touchedProfile={touchedProfile}
                    profileFieldErrors={profileFieldErrors}
                    onSelectSingle={selectSingleOption}
                    onToggleMulti={toggleMultiOption}
                    onChangeProfile={updateProfileField}
                    onBlurProfile={markProfileTouched}
                    onNext={goNext}
                  />

                  {stepIndex > 0 && (
                    <button
                      type="button"
                      onClick={goBack}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-secondary hover:text-primary min-h-[38px] px-1 rounded-lg transition-colors"
                    >
                      <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Volver al paso anterior</span>
                    </button>
                  )}
                </motion.div>
              ) : result ? (
                <motion.div
                  key="diagnostic-result"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: EASE_EXECUTIVE }}
                >
                  <ThermometerResult
                    result={result}
                    copied={copied}
                    onCopySummary={copySummary}
                    onEditAnswers={goBack}
                    onReset={reset}
                    onApplyToContact={onApplyDiagnosticToContact}
                  />
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
