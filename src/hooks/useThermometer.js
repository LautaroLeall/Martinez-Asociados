// useThermometer.js — Hook de diagnóstico condicional ramificado con validaciones reales
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  calculateDiagnosticResult,
  getActiveBranchLabels,
  getActiveDiagnosticSteps,
  validateDiagnosticStep,
} from '@/lib/thermometerLogic';
import { formatTucumanPhone } from '@/lib/validators';
import { useCopyFeedback } from './useCopyFeedback';

const INITIAL_PROFILE = {
  name: '',
  businessName: '',
  phone: '',
  extraNotes: '',
};

export function useThermometer() {
  const [stepIndex, setStepIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [answers, setAnswers] = useState({});
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [touchedProfile, setTouchedProfile] = useState({ name: false, phone: false });
  const [stepError, setStepError] = useState(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const { copied, copyText, resetCopied } = useCopyFeedback();

  const advanceTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      window.clearTimeout(advanceTimerRef.current);
    };
  }, []);

  const activeSteps = useMemo(() => getActiveDiagnosticSteps(answers), [answers]);
  const activeBranches = useMemo(() => getActiveBranchLabels(answers), [answers]);

  const safeStepIndex = Math.min(stepIndex, Math.max(0, activeSteps.length - 1));
  const currentStep = isCompleted ? null : activeSteps[safeStepIndex];

  const completedQuestionsCount = useMemo(() => {
    return activeSteps.filter((step) => {
      if (step.kind === 'profile') {
        return validateDiagnosticStep(step, answers, profile).valid;
      }
      return validateDiagnosticStep(step, answers, profile).valid;
    }).length;
  }, [activeSteps, answers, profile]);

  const remainingStepsCount = Math.max(0, activeSteps.length - completedQuestionsCount);
  const profileValidation = useMemo(() => {
    const profileStep = activeSteps.find((s) => s.kind === 'profile');
    return profileStep ? validateDiagnosticStep(profileStep, answers, profile) : { valid: true, fieldErrors: {} };
  }, [activeSteps, answers, profile]);

  const result = useMemo(() => {
    if (!isCompleted) return null;
    try {
      return calculateDiagnosticResult(answers, profile);
    } catch {
      return null;
    }
  }, [isCompleted, answers, profile]);

  const selectSingleOption = useCallback(
    (option) => {
      if (!currentStep || currentStep.kind !== 'single') return;
      window.clearTimeout(advanceTimerRef.current);
      setStepError(null);

      const nextAnswers = { ...answers, [currentStep.id]: option };
      const nextActiveSteps = getActiveDiagnosticSteps(nextAnswers);
      // Limpia respuestas de ramas que dejaron de aplicar al cambiar una decisión previa
      const validIds = new Set(nextActiveSteps.map((s) => s.id));
      Object.keys(nextAnswers).forEach((key) => {
        if (!validIds.has(key)) delete nextAnswers[key];
      });

      setAnswers(nextAnswers);
      setDirection(1);

      const nextIdx = nextActiveSteps.findIndex((s) => s.id === currentStep.id) + 1;
      advanceTimerRef.current = window.setTimeout(() => {
        if (nextIdx < nextActiveSteps.length) {
          setStepIndex(nextIdx);
        }
      }, 150);
    },
    [answers, currentStep]
  );

  const toggleMultiOption = useCallback(
    (option) => {
      if (!currentStep || currentStep.kind !== 'multi') return;
      setStepError(null);
      setAnswers((prev) => {
        const currentList = Array.isArray(prev[currentStep.id]) ? prev[currentStep.id] : [];
        const exists = currentList.some((item) => item.id === option.id);
        const updated = exists
          ? currentList.filter((item) => item.id !== option.id)
          : [...currentList, option];
        return { ...prev, [currentStep.id]: updated };
      });
    },
    [currentStep]
  );

  const updateProfileField = useCallback((field, rawValue) => {
    setStepError(null);
    const value = field === 'phone' ? formatTucumanPhone(rawValue) : rawValue;
    setProfile((prev) => ({ ...prev, [field]: value }));
  }, []);

  const markProfileTouched = useCallback((field) => {
    setTouchedProfile((prev) => ({ ...prev, [field]: true }));
  }, []);

  const goNext = useCallback(() => {
    if (!currentStep) return;
    const check = validateDiagnosticStep(currentStep, answers, profile);

    if (currentStep.kind === 'profile') {
      setTouchedProfile({ name: true, phone: true });
    }

    if (!check.valid) {
      setStepError(check.error);
      return;
    }

    setStepError(null);
    setDirection(1);

    if (safeStepIndex + 1 < activeSteps.length) {
      setStepIndex(safeStepIndex + 1);
    } else {
      setIsCompleted(true);
    }
  }, [activeSteps.length, answers, currentStep, profile, safeStepIndex]);

  const goBack = useCallback(() => {
    window.clearTimeout(advanceTimerRef.current);
    setStepError(null);
    setDirection(-1);
    if (isCompleted) {
      setIsCompleted(false);
      setStepIndex(Math.max(0, activeSteps.length - 1));
    } else {
      setStepIndex((prev) => Math.max(0, prev - 1));
    }
  }, [activeSteps.length, isCompleted]);

  const jumpToStep = useCallback(
    (targetIdx) => {
      if (targetIdx < 0 || targetIdx >= activeSteps.length) return;
      setStepError(null);
      setDirection(targetIdx >= safeStepIndex ? 1 : -1);
      setIsCompleted(false);
      setStepIndex(targetIdx);
    },
    [activeSteps.length, safeStepIndex]
  );

  const reset = useCallback(() => {
    window.clearTimeout(advanceTimerRef.current);
    setAnswers({});
    setProfile(INITIAL_PROFILE);
    setTouchedProfile({ name: false, phone: false });
    setStepError(null);
    resetCopied();
    setIsCompleted(false);
    setDirection(-1);
    setStepIndex(0);
  }, [resetCopied]);

  const copySummary = useCallback(() => {
    if (!result) return;
    copyText(result.whatsappMessage);
  }, [copyText, result]);

  return {
    activeSteps,
    activeBranches,
    stepIndex: safeStepIndex,
    direction,
    currentStep,
    answers,
    profile,
    touchedProfile,
    profileFieldErrors: profileValidation.fieldErrors ?? {},
    stepError,
    isCompleted,
    completedQuestionsCount,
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
  };
}
