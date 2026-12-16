// Field.jsx — Campo de formulario accesible (input, select, textarea) con blindaje anti-zoom móvil
import { useId } from 'react';
import { CheckCircle2 } from 'lucide-react';

export function Field({
  as = 'input',
  id,
  label,
  hint,
  error,
  touched = false,
  valid = false,
  shake = false,
  required = false,
  icon = null,
  inputRef = null,
  className = '',
  children,
  ...rest
}) {
  const autoId = useId();
  const fieldId = id || autoId;
  const errorId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;

  const showError = Boolean(touched && error);
  const showValid = Boolean(valid && !showError && as !== 'select' && as !== 'textarea');

  const describedBy =
    [hint ? hintId : null, showError ? errorId : null].filter(Boolean).join(' ') ||
    undefined;

  const baseInputClasses = [
    'w-full rounded-btn bg-surface border text-base text-text-primary placeholder:text-text-muted',
    'min-h-[46px] py-2.5 transition-colors duration-200 ease-executive',
    'focus:outline-none focus:ring-2 focus:ring-primary/20',
    icon ? 'pl-10' : 'px-3.5',
    showValid ? 'pr-10' : 'pr-3.5',
    showError
      ? 'border-error focus:border-error focus:ring-error/20'
      : 'border-border-subtle focus:border-primary',
    shake ? 'animate-shake' : '',
    as === 'textarea' ? 'resize-y min-h-[88px] py-3' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className="flex flex-col gap-1.5 min-w-0">
      {label && (
        <label htmlFor={fieldId} className="text-sm font-semibold text-text-primary">
          {label}
          {required && (
            <span className="text-primary ml-0.5" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      {hint && (
        <p id={hintId} className="text-xs leading-relaxed text-text-secondary">
          {hint}
        </p>
      )}

      <div className="relative flex items-center">
        {icon && (
          <span
            className="absolute left-3.5 text-text-muted pointer-events-none flex items-center"
            aria-hidden="true"
          >
            {icon}
          </span>
        )}

        {as === 'select' ? (
          <select
            ref={inputRef}
            id={fieldId}
            aria-invalid={showError || undefined}
            aria-describedby={describedBy}
            className={baseInputClasses}
            {...rest}
          >
            {children}
          </select>
        ) : as === 'textarea' ? (
          <textarea
            ref={inputRef}
            id={fieldId}
            aria-invalid={showError || undefined}
            aria-describedby={describedBy}
            className={baseInputClasses}
            {...rest}
          />
        ) : (
          <input
            ref={inputRef}
            id={fieldId}
            aria-invalid={showError || undefined}
            aria-describedby={describedBy}
            className={baseInputClasses}
            {...rest}
          />
        )}

        {showValid && (
          <CheckCircle2
            className="w-5 h-5 text-success absolute right-3 pointer-events-none"
            aria-hidden="true"
          />
        )}
      </div>

      {showError && (
        <p id={errorId} role="alert" className="text-sm text-error leading-snug">
          {error}
        </p>
      )}
    </div>
  );
}
