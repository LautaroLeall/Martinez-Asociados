// SectionHeader.jsx — Encabezado editorial compacto calibrado al 100% de zoom

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  eyebrowTone = 'primary',
  className = '',
}) {
  const centered = align === 'center';
  const eyebrowColor = eyebrowTone === 'dark-accent' ? 'text-accent' : 'text-primary';

  return (
    <div
      className={`flex flex-col gap-2 ${centered ? 'items-center text-center mx-auto max-w-2xl' : 'max-w-2xl'
        } ${className}`.trim()}
    >
      {eyebrow && (
        <p className={`text-[11px] font-bold uppercase tracking-[0.09em] ${eyebrowColor}`}>
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-[clamp(1.5rem,2.3vw,2.05rem)] font-semibold leading-[1.2] tracking-[-0.015em] text-text-primary">
        {title}
      </h2>
      {description && (
        <p className="text-sm sm:text-[15px] leading-relaxed text-text-secondary">
          {description}
        </p>
      )}
    </div>
  );
}
