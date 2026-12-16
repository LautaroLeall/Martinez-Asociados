// Alert.jsx — Avisos semánticos sobrios con roles ARIA apropiados (alert / status)
import { AlertCircle, AlertTriangle, CheckCircle2, Info } from 'lucide-react';

const TONE_MAP = {
  info: {
    container: 'bg-primary-light/60 border-primary/25 text-text-primary',
    iconClass: 'text-primary',
    Icon: Info,
    role: 'status',
  },
  success: {
    container: 'bg-success-bg/80 border-success/30 text-on-success-bg',
    iconClass: 'text-success',
    Icon: CheckCircle2,
    role: 'status',
  },
  warning: {
    container: 'bg-warning-bg/80 border-warning/30 text-on-warning-bg',
    iconClass: 'text-warning',
    Icon: AlertTriangle,
    role: 'status',
  },
  error: {
    container: 'bg-error-bg/80 border-error/30 text-on-error-bg',
    iconClass: 'text-error',
    Icon: AlertCircle,
    role: 'alert',
  },
};

export function Alert({
  tone = 'info',
  title,
  children,
  action = null,
  className = '',
}) {
  const config = TONE_MAP[tone] ?? TONE_MAP.info;
  const Icon = config.Icon;

  return (
    <div
      role={config.role}
      className={`rounded-card border p-4 flex items-start justify-between gap-3 ${config.container} ${className}`.trim()}
    >
      <div className="flex items-start gap-3 min-w-0">
        <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${config.iconClass}`} aria-hidden="true" />
        <div className="min-w-0 text-sm leading-relaxed space-y-1">
          {title && <p className="font-semibold">{title}</p>}
          <div>{children}</div>
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
