// HeroEmblem3D.jsx — Pieza 3D interactiva por planos en perspectiva del sello "X" institucional
import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const SPRING_CFG = { stiffness: 190, damping: 22, mass: 0.55 };

export function HeroEmblem3D() {
  const ref = useRef(null);
  const [interactive, setInteractive] = useState(false);

  const rawX = useMotionValue(-8);
  const rawY = useMotionValue(12);
  const rotateX = useSpring(rawX, SPRING_CFG);
  const rotateY = useSpring(rawY, SPRING_CFG);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const coarse = window.matchMedia?.('(pointer: coarse)')?.matches ?? false;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
    setInteractive(!coarse && !reduced);
  }, []);

  const handlePointerMove = (event) => {
    if (!interactive || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    rawY.set((px - 0.5) * 32);
    rawX.set((0.5 - py) * 32);
  };

  const handlePointerLeave = () => {
    rawX.set(-8);
    rawY.set(12);
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: 720 }}
      aria-hidden="true"
      title="Sello geométrico 3D · Martínez & Asociados"
      className="hidden sm:flex items-center justify-center w-14 h-14 shrink-0 select-none"
    >
      <motion.div
        style={{
          rotateX: interactive ? rotateX : 0,
          rotateY: interactive ? rotateY : 0,
          transformStyle: 'preserve-3d',
        }}
        className="relative w-12 h-12"
      >
        {/* Plano posterior profundo (#073539) */}
        <span
          style={{ transform: 'translateZ(-8px)' }}
          className="absolute inset-0 rounded-xl bg-dark-section/85 border border-secondary/40"
        />

        {/* Plano intermedio (#0D5257) */}
        <span
          style={{ transform: 'translateZ(0px)' }}
          className="absolute inset-0 rounded-xl bg-primary border border-secondary/50 shadow-cta"
        />

        {/* Plano frontal elevado con trazo "X" y núcleo dorado */}
        <span
          style={{ transform: 'translateZ(10px)' }}
          className="absolute inset-0 rounded-xl flex items-center justify-center"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M5.5 5.5L18.5 18.5M18.5 5.5L5.5 18.5"
              stroke="#FFFFFF"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="12" cy="12" r="2.6" fill="#C59B47" />
          </svg>
        </span>
      </motion.div>
    </div>
  );
}
