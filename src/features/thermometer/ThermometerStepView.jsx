// ThermometerStepView.jsx — Renderizado de pasos condicionales (single, multi y formulario validado)
import { motion } from 'framer-motion';
import { ArrowRight, Check, Phone, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import { EASE_EXECUTIVE } from '@/lib/motion';

export function ThermometerStepView({
  step,
  answers,
  profile,
  touchedProfile,
  profileFieldErrors,
  onSelectSingle,
  onToggleMulti,
  onChangeProfile,
  onBlurProfile,
  onNext,
}) {
  if (!step) return null;

  if (step.kind === 'single') {
    const selected = answers[step.id];

    return (
      <div className="space-y-4">
        <div
          className={`grid grid-cols-1 ${step.columns === 2 ? 'sm:grid-cols-2' : ''
            } gap-2.5`}
        >
          {step.options.map((option) => {
            const isPicked = selected?.id === option.id;
            return (
              <motion.button
                key={option.id}
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.14, ease: EASE_EXECUTIVE }}
                onClick={() => onSelectSingle(option)}
                className={`group text-left rounded-card p-3.5 sm:p-4 transition-colors duration-150 flex items-center justify-between gap-3 ${isPicked
                  ? 'bg-primary-light/55 border-2 border-primary'
                  : 'bg-surface border border-border-subtle hover:border-primary hover:bg-primary-light/20'
                  }`}
              >
                <div className="min-w-0">
                  <p className="font-sans text-sm sm:text-[15px] font-semibold text-text-primary leading-snug">
                    {option.title}
                  </p>
                  <p className="text-[13px] leading-relaxed text-text-secondary mt-0.5">
                    {option.description}
                  </p>
                </div>

                <span
                  aria-hidden="true"
                  className={`w-8 h-8 rounded-full inline-flex items-center justify-center shrink-0 transition-colors duration-150 ${isPicked
                    ? 'bg-primary text-on-primary'
                    : 'text-primary group-hover:translate-x-0.5 transition-transform'
                    }`}
                >
                  {isPicked ? <Check className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    );
  }

  if (step.kind === 'multi') {
    const selectedList = Array.isArray(answers[step.id]) ? answers[step.id] : [];

    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {step.options.map((option) => {
            const isChecked = selectedList.some((item) => item.id === option.id);
            return (
              <motion.button
                key={option.id}
                type="button"
                aria-pressed={isChecked}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.14, ease: EASE_EXECUTIVE }}
                onClick={() => onToggleMulti(option)}
                className={`text-left rounded-card p-3.5 sm:p-4 transition-colors duration-150 flex items-start gap-3 ${isChecked
                  ? 'bg-primary-light/55 border-2 border-primary'
                  : 'bg-surface border border-border-subtle hover:border-primary/60 hover:bg-primary-light/15'
                  }`}
              >
                <span
                  aria-hidden="true"
                  className={`w-5 h-5 rounded-md mt-0.5 inline-flex items-center justify-center shrink-0 transition-colors ${isChecked
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface border border-border-subtle'
                    }`}
                >
                  {isChecked && <Check className="w-3.5 h-3.5" />}
                </span>

                <div className="min-w-0">
                  <p className="font-sans text-sm font-semibold text-text-primary leading-snug">
                    {option.title}
                  </p>
                  <p className="text-xs leading-relaxed text-text-secondary mt-0.5">
                    {option.description}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-xs text-text-secondary tabular-nums">
            {selectedList.length === 0
              ? 'Seleccioná al menos 1 situación para continuar'
              : `${selectedList.length} ${selectedList.length === 1 ? 'situación seleccionada' : 'situaciones seleccionadas'
              }`}
          </p>
          <Button variant="primary" size="md" onClick={onNext}>
            <span>Continuar</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Button>
        </div>
      </div>
    );
  }

  // Paso de datos validados antes de emitir la respuesta diagnóstica
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        onNext();
      }}
      className="space-y-4"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field
          id="diag-name"
          label="Tu nombre y apellido"
          required
          autoComplete="name"
          placeholder="Ej: Martín González"
          value={profile.name}
          onChange={(event) => onChangeProfile('name', event.target.value)}
          onBlur={() => onBlurProfile('name')}
          touched={touchedProfile.name}
          valid={profile.name.trim().length >= 3 && !profileFieldErrors.name}
          error={profileFieldErrors.name}
        />

        <Field
          id="diag-business"
          label="Empresa o rubro (opcional)"
          autoComplete="organization"
          placeholder="Ej: Distribuidora Norte / Comercio"
          value={profile.businessName}
          onChange={(event) => onChangeProfile('businessName', event.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field
          id="diag-phone"
          label="WhatsApp (Tucumán 381)"
          required
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          placeholder="381 586-5561"
          icon={<Phone className="w-4 h-4" />}
          value={profile.phone}
          onChange={(event) => onChangeProfile('phone', event.target.value)}
          onBlur={() => onBlurProfile('phone')}
          touched={touchedProfile.phone}
          valid={profile.phone.trim().length > 0 && !profileFieldErrors.phone}
          error={profileFieldErrors.phone}
          className="tabular-nums"
        />

        <Field
          id="diag-notes"
          label="Contexto adicional (opcional)"
          placeholder="Ej: Quiero revisar SIRCREB o incorporar 2 vendedores"
          value={profile.extraNotes}
          onChange={(event) => onChangeProfile('extraNotes', event.target.value)}
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <p className="text-xs text-text-muted">
          Tus datos solo arman tu resumen personalizado y no se comparten con terceros.
        </p>
        <Button type="submit" variant="primary" size="md">
          <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Emitir diagnóstico completo</span>
        </Button>
      </div>
    </form>
  );
}
