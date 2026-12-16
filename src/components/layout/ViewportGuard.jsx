// ViewportGuard.jsx — Corrige corrimientos horizontales residuales tras teclado virtual móvil
import { useEffect } from 'react';

const FORM_TAGS = new Set(['INPUT', 'SELECT', 'TEXTAREA']);

export function ViewportGuard() {
  useEffect(() => {
    let settleTimer = null;

    const resetHorizontalDrift = () => {
      if (window.scrollX !== 0 || document.documentElement.scrollLeft !== 0) {
        window.scrollTo({ left: 0, top: window.scrollY, behavior: 'auto' });
        document.documentElement.scrollLeft = 0;
        if (document.body) document.body.scrollLeft = 0;
      }
    };

    const onFocusOut = (event) => {
      if (!FORM_TAGS.has(event.target?.tagName)) return;
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        const activeTag = document.activeElement?.tagName;
        if (!FORM_TAGS.has(activeTag)) {
          resetHorizontalDrift();
        }
      }, 140);
    };

    const onViewportResize = () => {
      resetHorizontalDrift();
    };

    resetHorizontalDrift();
    document.addEventListener('focusout', onFocusOut, true);
    window.addEventListener('orientationchange', onViewportResize);
    window.visualViewport?.addEventListener('resize', onViewportResize);

    return () => {
      window.clearTimeout(settleTimer);
      document.removeEventListener('focusout', onFocusOut, true);
      window.removeEventListener('orientationchange', onViewportResize);
      window.visualViewport?.removeEventListener('resize', onViewportResize);
    };
  }, []);

  return null;
}
