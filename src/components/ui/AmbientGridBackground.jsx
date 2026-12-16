// AmbientGridBackground.jsx — Fondo arquitectónico sutil con parallax al scroll (respetando 60-30-10)
import { motion, useScroll, useTransform } from 'framer-motion';

export function AmbientGridBackground() {
  const { scrollYProgress } = useScroll();
  const gridShiftY = useTransform(scrollYProgress, [0, 1], [0, -48]);
  const accentShiftY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Malla geométrica contable ultra-sutil */}
      <motion.div
        style={{
          y: gridShiftY,
          backgroundImage:
            'linear-gradient(to right, rgba(13, 82, 87, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(13, 82, 87, 0.035) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
        className="absolute -inset-y-16 inset-x-0 opacity-75"
      />

      {/* Capas tonales institucionales suaves sin saturar contraste ni lectura */}
      <motion.div
        style={{
          y: accentShiftY,
          background:
            'radial-gradient(520px circle at 88% 12%, rgba(91, 146, 150, 0.11), transparent 68%)',
        }}
        className="hidden sm:block absolute inset-0"
      />

      <motion.div
        style={{
          y: gridShiftY,
          background:
            'radial-gradient(460px circle at 8% 72%, rgba(197, 155, 71, 0.075), transparent 68%)',
        }}
        className="hidden sm:block absolute inset-0"
      />
    </div>
  );
}
