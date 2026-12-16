// InteractiveTilt3D.jsx — Inclinación 3D exclusiva para pantallas grandes (>= 1024px) y puntero fino
import { useEffect, useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';

const SPRING_CONFIG = { stiffness: 210, damping: 24, mass: 0.6 };

export function InteractiveTilt3D({
  children,
  maxTilt = 5,
  enableTilt = true,
  className = '',
}) {
  const containerRef = useRef(null);
  const [desktopTiltEnabled, setDesktopTiltEnabled] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, SPRING_CONFIG);
  const rotateY = useSpring(rawRotateY, SPRING_CONFIG);
  const smoothOpacity = useSpring(glareOpacity, { stiffness: 180, damping: 26 });

  const glareBackground = useMotionTemplate`radial-gradient(280px circle at ${glareX}% ${glareY}%, rgba(197, 155, 71, 0.11), rgba(91, 146, 150, 0.06) 45%, transparent 72%)`;

  useEffect(() => {
    if (typeof window === 'undefined' || !enableTilt) {
      setDesktopTiltEnabled(false);
      return undefined;
    }

    const mqDesktop = window.matchMedia('(min-width: 1024px)');
    const mqFinePointer = window.matchMedia('(pointer: fine)');
    const mqReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const evaluate = () => {
      const canTilt =
        enableTilt && mqDesktop.matches && mqFinePointer.matches && !mqReducedMotion.matches;
      setDesktopTiltEnabled(canTilt);
      if (!canTilt) {
        rawRotateX.set(0);
        rawRotateY.set(0);
        glareOpacity.set(0);
      }
    };

    evaluate();
    mqDesktop.addEventListener?.('change', evaluate);
    mqFinePointer.addEventListener?.('change', evaluate);
    mqReducedMotion.addEventListener?.('change', evaluate);

    return () => {
      mqDesktop.removeEventListener?.('change', evaluate);
      mqFinePointer.removeEventListener?.('change', evaluate);
      mqReducedMotion.removeEventListener?.('change', evaluate);
    };
  }, [enableTilt, rawRotateX, rawRotateY, glareOpacity]);

  const handlePointerMove = (event) => {
    if (!desktopTiltEnabled || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rawRotateY.set((px - 0.5) * (maxTilt * 2));
    rawRotateX.set((0.5 - py) * (maxTilt * 2));
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    glareOpacity.set(0);
  };

  if (!desktopTiltEnabled) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: 1100 }}
      className={className}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative will-change-transform"
      >
        {children}
        <motion.div
          aria-hidden="true"
          style={{
            background: glareBackground,
            opacity: smoothOpacity,
          }}
          className="pointer-events-none absolute inset-0 rounded-panel z-20"
        />
      </motion.div>
    </div>
  );
}
