// useScrollSpy.js — Seguimiento determinístico de sección activa y estado de scroll con rAF
import { useCallback, useEffect, useRef, useState } from 'react';

const DEFAULT_HEADER_OFFSET = 72;
const DEFAULT_SCROLL_THRESHOLD = 40;

export function useScrollSpy({
  sectionIds = [],
  aliasMap = { servicios: 'etapas' },
  headerOffset = DEFAULT_HEADER_OFFSET,
  scrollThreshold = DEFAULT_SCROLL_THRESHOLD,
} = {}) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? 'inicio');
  const [isScrolled, setIsScrolled] = useState(false);
  const lockUntilRef = useRef(0);

  const idsKey = sectionIds.join('|');

  useEffect(() => {
    if (typeof window === 'undefined' || sectionIds.length === 0) return undefined;
    let rafId = 0;

    const evaluateScroll = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > scrollThreshold);

      if (Date.now() < lockUntilRef.current) return;

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0 && scrollY >= docHeight - 64) {
        const lastId = sectionIds[sectionIds.length - 1];
        setActiveSection(aliasMap[lastId] ?? lastId);
        return;
      }

      if (scrollY < 100) {
        setActiveSection(sectionIds[0]);
        return;
      }

      const probeY = scrollY + headerOffset + 64;
      let current = sectionIds[0];

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + scrollY;
        if (top <= probeY) {
          current = aliasMap[id] ?? id;
        }
      }

      setActiveSection(current);
    };

    const scheduleCheck = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(evaluateScroll);
    };

    evaluateScroll();
    window.addEventListener('scroll', scheduleCheck, { passive: true });
    window.addEventListener('resize', scheduleCheck, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', scheduleCheck);
      window.removeEventListener('resize', scheduleCheck);
    };
  }, [idsKey, headerOffset, scrollThreshold]);

  const scrollToSection = useCallback(
    (sectionId) => {
      if (typeof window === 'undefined') return;
      const target = document.getElementById(sectionId);
      if (!target) return;

      const prefersReduced =
        window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
      const normalized = aliasMap[sectionId] ?? sectionId;

      setActiveSection(normalized);
      lockUntilRef.current = prefersReduced ? 0 : Date.now() + 650;

      const top =
        sectionId === 'inicio'
          ? 0
          : Math.max(0, target.getBoundingClientRect().top + window.scrollY - headerOffset);

      window.scrollTo({
        top,
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
    },
    [headerOffset, aliasMap]
  );

  return { activeSection, isScrolled, scrollToSection };
}
