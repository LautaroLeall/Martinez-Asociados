// useFocusTrap.js — Focus trap accesible, cierre con Escape, bloqueo real de scroll y restauración de foco
import { useEffect, useRef } from 'react';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

function getFocusableElements(container) {
  if (!container) return [];
  return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
    (el) => el.offsetParent !== null || el.getClientRects().length > 0
  );
}

export function useFocusTrap({
  open,
  containerRef,
  scrollContainerRef = null,
  initialFocusRef = null,
  onClose,
}) {
  const previousFocusRef = useRef(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open || typeof document === 'undefined' || typeof window === 'undefined') {
      return undefined;
    }

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const html = document.documentElement;
    const body = document.body;

    // Guardar estilos previos para restaurar exactamente el estado original al cerrar/desmontar
    const prevHtmlOverflow = html.style.overflow;
    const prevHtmlOverscroll = html.style.overscrollBehavior;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyOverscroll = body.style.overscrollBehavior;
    const prevBodyPaddingRight = body.style.paddingRight;

    const scrollbarWidth = window.innerWidth - html.clientWidth;
    html.style.overflow = 'hidden';
    html.style.overscrollBehavior = 'none';
    body.style.overflow = 'hidden';
    body.style.overscrollBehavior = 'none';
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    const focusTimer = window.setTimeout(() => {
      const target =
        initialFocusRef?.current || getFocusableElements(containerRef?.current)[0];
      if (target && typeof target.focus === 'function') {
        target.focus({ preventScroll: true });
      }
    }, 20);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current?.();
        return;
      }

      if (event.key !== 'Tab') return;
      const focusables = getFocusableElements(containerRef?.current);
      if (focusables.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !containerRef?.current?.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !containerRef?.current?.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    // Bloquea wheel y touchmove fuera del contenedor scrollable del drawer (incluye iOS/WebViews)
    const blockOutsideScroll = (event) => {
      const scrollEl = scrollContainerRef?.current;
      if (scrollEl && scrollEl.contains(event.target)) {
        const canScroll = scrollEl.scrollHeight > scrollEl.clientHeight;
        if (canScroll) return;
      }
      event.preventDefault();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('wheel', blockOutsideScroll, { passive: false });
    document.addEventListener('touchmove', blockOutsideScroll, { passive: false });

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('wheel', blockOutsideScroll);
      document.removeEventListener('touchmove', blockOutsideScroll);

      html.style.overflow = prevHtmlOverflow;
      html.style.overscrollBehavior = prevHtmlOverscroll;
      body.style.overflow = prevBodyOverflow;
      body.style.overscrollBehavior = prevBodyOverscroll;
      body.style.paddingRight = prevBodyPaddingRight;

      const prevEl = previousFocusRef.current;
      if (prevEl && document.contains(prevEl)) {
        prevEl.focus({ preventScroll: true });
      }
    };
  }, [open, containerRef, scrollContainerRef, initialFocusRef]);
}
