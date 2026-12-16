// useCopyFeedback.js — Copiado seguro al portapapeles con confirmación temporal y limpieza al desmontar
import { useCallback, useEffect, useRef, useState } from 'react';

export function useCopyFeedback(durationMs = 2000) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => window.clearTimeout(timerRef.current);
  }, []);

  const copyText = useCallback(
    (text) => {
      if (!text) return;
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(String(text)).catch(() => { });
      }
      setCopied(true);
      window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), durationMs);
    },
    [durationMs]
  );

  const resetCopied = useCallback(() => {
    window.clearTimeout(timerRef.current);
    setCopied(false);
  }, []);

  return { copied, copyText, resetCopied };
}
