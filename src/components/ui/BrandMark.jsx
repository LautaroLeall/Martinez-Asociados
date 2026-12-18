// BrandMark.jsx — Monograma circular oficial de Martínez & Asoc. (recortado al bounding box real)

const SIZE_MAP = {
  sm: { box: 'w-8 h-8 rounded-lg p-1.5', px: 20 },
  md: { box: 'w-9 h-9 rounded-btn p-1.5', px: 24 },
  lg: { box: 'w-11 h-11 rounded-xl p-2', px: 28 },
};

const VARIANT_MAP = {
  default: {
    container: 'bg-primary ring-1 ring-primary-hover/30',
    src: '/images/brand/monogram-white.png',
  },
  inverted: {
    container: 'bg-surface ring-1 ring-white/20',
    src: '/images/brand/monogram-slate.png',
  },
  cream: {
    container: 'bg-primary ring-1 ring-secondary/40',
    src: '/images/brand/monogram-cream.png',
  },
};

export function BrandMark({ size = 'md', variant = 'default', className = '' }) {
  const { box, px } = SIZE_MAP[size] ?? SIZE_MAP.md;
  const theme = VARIANT_MAP[variant] ?? VARIANT_MAP.default;

  return (
    <span
      className={`${box} ${theme.container} inline-flex items-center justify-center shrink-0 transition-colors duration-200 ease-executive ${className}`.trim()}
      aria-hidden="true"
    >
      <img
        src={theme.src}
        alt=""
        width={px}
        height={px}
        decoding="async"
        draggable={false}
        className="w-full h-full object-contain select-none"
      />
    </span>
  );
}
