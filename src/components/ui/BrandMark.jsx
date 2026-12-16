// BrandMark.jsx — Isotipo geométrico en "X" con punto dorado institucional (#C59B47)

const SIZE_MAP = {
  sm: { box: 'w-8 h-8 rounded-lg', icon: 16 },
  md: { box: 'w-9 h-9 rounded-btn', icon: 18 },
  lg: { box: 'w-11 h-11 rounded-xl', icon: 22 },
};

const VARIANT_MAP = {
  default: 'bg-primary text-on-primary',
  inverted: 'bg-surface text-primary ring-1 ring-white/15',
};

export function BrandMark({ size = 'md', variant = 'default', className = '' }) {
  const { box, icon } = SIZE_MAP[size] ?? SIZE_MAP.md;
  const colorClasses = VARIANT_MAP[variant] ?? VARIANT_MAP.default;

  return (
    <span
      className={`${box} ${colorClasses} inline-flex items-center justify-center shrink-0 transition-colors duration-200 ease-executive ${className}`.trim()}
      aria-hidden="true"
    >
      <svg width={icon} height={icon} viewBox="0 0 24 24" fill="none">
        <path
          d="M5.5 5.5L18.5 18.5M18.5 5.5L5.5 18.5"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="2.3" fill="#C59B47" />
      </svg>
    </span>
  );
}
