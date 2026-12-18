// HeroEmblem3D.jsx — Monograma 3D con seguimiento global del mouse, brillo dinámico y flotación suave
import { useEffect, useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';

const SPRING_TILT = { stiffness: 150, damping: 20, mass: 0.5 };
const SPRING_GLARE = { stiffness: 170, damping: 24, mass: 0.45 };

export function HeroEmblem3D() {
  const ref = useRef(null);
  const [interactive, setInteractive] = useState(false);

  const rawX = useMotionValue(-6);
  const rawY = useMotionValue(10);
  const rawGlareX = useMotionValue(35);
  const rawGlareY = useMotionValue(30);

  const rotateX = useSpring(rawX, SPRING_TILT);
  const rotateY = useSpring(rawY, SPRING_TILT);
  const glareX = useSpring(rawGlareX, SPRING_GLARE);
  const glareY = useSpring(rawGlareY, SPRING_GLARE);

  const dynamicSheen = useMotionTemplate`radial-gradient(64px circle at ${glareX}% ${glareY}%, rgba(129, 189, 150, 0.38), rgba(255, 255, 255, 0.14) 45%, transparent 78%)`;

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    const mqFine = window.matchMedia?.('(pointer: fine)');
    const mqReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const canTrack = Boolean(mqFine?.matches) && !mqReduced?.matches;
    setInteractive(canTrack);

    if (!canTrack) return undefined;

    const handleGlobalMove = (event) => {
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      // Normaliza distancia relativa al viewport para seguimiento fluido en toda la pantalla
      const normX = Math.max(-1, Math.min(1, (event.clientX - cx) / (window.innerWidth * 0.55)));
      const normY = Math.max(-1, Math.min(1, (event.clientY - cy) / (window.innerHeight * 0.55)));

      rawY.set(normX * 26);
      rawX.set(-normY * 24);
      rawGlareX.set(50 + normX * 36);
      rawGlareY.set(50 + normY * 36);
    };

    const handleMouseLeaveWindow = () => {
      rawX.set(-6);
      rawY.set(10);
      rawGlareX.set(35);
      rawGlareY.set(30);
    };

    window.addEventListener('pointermove', handleGlobalMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeaveWindow);

    return () => {
      window.removeEventListener('pointermove', handleGlobalMove);
      document.removeEventListener('mouseleave', handleMouseLeaveWindow);
    };
  }, [rawGlareX, rawGlareY, rawX, rawY]);

  return (
    <div
      ref={ref}
      style={{ perspective: 820 }}
      aria-hidden="true"
      className="hidden sm:flex items-center justify-center w-16 h-16 shrink-0 select-none"
    >
      <motion.div
        animate={{ y: [0, -3.5, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 cursor-default"
      >
        <motion.div
          style={{
            rotateX: interactive ? rotateX : 0,
            rotateY: interactive ? rotateY : 0,
            transformStyle: 'preserve-3d',
          }}
          className="relative w-full h-full will-change-transform"
        >
          {/* Plano posterior profundo (#053D43) */}
          <span
            style={{ transform: 'translateZ(-12px)' }}
            className="absolute inset-0 rounded-2xl bg-dark-section/95 border border-secondary/50 shadow-card-hover"
          />

          {/* Plano intermedio (#08565E) */}
          <span
            style={{ transform: 'translateZ(0px)' }}
            className="absolute inset-0 rounded-2xl bg-primary border border-secondary/60 shadow-cta"
          />

          {/* Reflejo sutil dinámico acorde a la inclinación */}
          <motion.span
            style={{
              transform: 'translateZ(6px)',
              background: dynamicSheen,
            }}
            className="absolute inset-0 rounded-2xl pointer-events-none"
          />

          {/* Plano frontal elevado con monograma oficial blanco + detalle salvia */}
          <span
            style={{ transform: 'translateZ(16px)' }}
            className="absolute inset-0 rounded-2xl p-2.5 flex flex-col items-center justify-center"
          >
            <img
              src="/images/brand/monogram-white.png"
              alt=""
              width={36}
              height={36}
              decoding="async"
              draggable={false}
              className="w-full h-full object-contain select-none drop-shadow-sm"
            />
            <span className="w-4 h-[2px] rounded-full bg-accent mt-0.5 shrink-0" />
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}
