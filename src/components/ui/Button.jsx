// Button.jsx — Botón polimórfico institucional calibrado y sin sheen decorativo

const VARIANT_CLASSES = {
  primary:
    'bg-primary text-on-primary shadow-cta hover:bg-primary-hover hover:shadow-cta-hover hover:-translate-y-0.5 focus-visible:ring-primary',
  secondary:
    'bg-surface text-text-primary border border-border-subtle hover:border-primary hover:bg-primary-light/40 hover:text-primary focus-visible:ring-primary',
  accent:
    'bg-accent text-on-accent hover:bg-accent-hover hover:-translate-y-0.5 focus-visible:ring-accent focus-visible:ring-offset-dark-section',
  gold:
    'bg-accent text-on-accent hover:bg-accent-hover hover:-translate-y-0.5 focus-visible:ring-accent focus-visible:ring-offset-dark-section',
  ghost:
    'bg-transparent text-text-secondary hover:bg-primary-light/45 hover:text-primary focus-visible:ring-primary',
};

const SIZE_CLASSES = {
  sm: 'min-h-[38px] px-3.5 py-2 text-[13px]',
  md: 'min-h-[44px] sm:min-h-[42px] px-4 sm:px-5 py-2.5 text-sm',
  lg: 'min-h-[46px] sm:min-h-[44px] px-5 py-2.5 text-sm sm:text-[14.5px]',
};

export function Button({
  as: Component = 'button',
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  type,
  children,
  ...rest
}) {
  const variantCls = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary;
  const sizeCls = SIZE_CLASSES[size] ?? SIZE_CLASSES.md;
  const resolvedType = Component === 'button' ? (type ?? 'button') : undefined;

  return (
    <Component
      type={resolvedType}
      className={`max-w-full inline-flex items-center justify-center gap-2 rounded-btn font-semibold leading-snug text-center whitespace-normal sm:whitespace-nowrap select-none transition-[background-color,border-color,color,transform,box-shadow] duration-200 ease-executive active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${variantCls} ${sizeCls} ${fullWidth ? 'w-full' : ''
        } ${className}`.trim()}
      {...rest}
    >
      {children}
    </Component>
  );
}
