// ScrollReveal.jsx — Animaciones de entrada al hacer scroll con Framer Motion (viewport once)
import { motion } from 'framer-motion';
import { EASE_EXECUTIVE } from '@/lib/motion';

export function ScrollReveal({
  children,
  delay = 0,
  y = 16,
  className = '',
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.28, delay, ease: EASE_EXECUTIVE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, index = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.24,
        delay: Math.min(index * 0.05, 0.25),
        ease: EASE_EXECUTIVE,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
