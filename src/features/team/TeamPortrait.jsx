// TeamPortrait.jsx — Retrato real del integrante o monograma editorial sobrio (sin fotos falsas)
import { useState } from 'react';

export function TeamPortrait({ member, size = 'md' }) {
  const [failed, setFailed] = useState(false);

  const textSize = size === 'lg' ? 'text-2xl' : 'text-xl';

  if (member.photo && !failed) {
    return (
      <img
        src={member.photo}
        alt={`${member.name} — ${member.title}`}
        width={512}
        height={512}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover object-top rounded-full"
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`Monograma de ${member.name}`}
      className="w-full h-full rounded-full bg-primary text-on-primary flex items-center justify-center ring-1 ring-inset ring-accent-gold/50"
    >
      <span className={`font-serif font-semibold tracking-wide ${textSize}`}>
        {member.initials}
      </span>
    </div>
  );
}
