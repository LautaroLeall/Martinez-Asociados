// AmbientGridBackground.jsx — Fondo arquitectónico global con monograma oficial grande animado al scroll
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

export function AmbientGridBackground() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.4,
  });

  const gridShiftY = useTransform(smoothProgress, [0, 1], [0, -48]);
  const accentShiftY = useTransform(smoothProgress, [0, 1], [0, 36]);
  const monogramY = useTransform(smoothProgress, [0, 1], [-18, 96]);
  const monogramRotate = useTransform(smoothProgress, [0, 1], [-5, 9]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Malla geométrica contable ultra-sutil (#08565E) */}
      <motion.div
        style={{
          y: gridShiftY,
          backgroundImage:
            'linear-gradient(to right, rgba(8, 86, 94, 0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(8, 86, 94, 0.032) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
        className="absolute -inset-y-16 inset-x-0 opacity-75"
      />

      {/* Capas tonales institucionales suaves (#7794A2 y #81BD96) sin saturar contraste */}
      <motion.div
        style={{
          y: accentShiftY,
          background:
            'radial-gradient(520px circle at 88% 14%, rgba(119, 148, 162, 0.11), transparent 68%)',
        }}
        className="hidden sm:block absolute inset-0"
      />

      <motion.div
        style={{
          y: gridShiftY,
          background:
            'radial-gradient(460px circle at 8% 76%, rgba(129, 189, 150, 0.095), transparent 68%)',
        }}
        className="hidden sm:block absolute inset-0"
      />

      {/* Monograma oficial global grande que acompaña en todas las vistas y sigue al scroll */}
      <motion.div
        style={{ y: monogramY, rotate: monogramRotate }}
        className="fixed top-[12vh] -right-16 sm:-right-10 lg:right-4 w-[320px] sm:w-[440px] lg:w-[540px] aspect-square will-change-transform"
      >
        <motion.img
          src="/images/brand/monogram-slate.png"
          alt=""
          width={256}
          height={256}
          decoding="async"
          draggable={false}
          animate={{
            scale: [1, 1.035, 1],
            y: [0, -10, 0],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-full h-full object-contain opacity-[0.085]"
        />
      </motion.div>
    </div>
  );
}
