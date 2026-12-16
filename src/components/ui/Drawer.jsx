// Drawer.jsx — Panel slide-over accesible (portal al body, estado global de apertura y bloqueo real de scroll)
import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { EASE_EXECUTIVE } from '@/lib/motion';

// Registro liviano para ocultar controles flotantes (como FloatingWhatsApp) mientras haya un Drawer abierto
let openDrawerCount = 0;
const drawerListeners = new Set();

function notifyDrawerChange() {
  const hasOpen = openDrawerCount > 0;
  drawerListeners.forEach((listener) => listener(hasOpen));
}

export function useAnyDrawerOpen() {
  const [hasOpen, setHasOpen] = useState(() => openDrawerCount > 0);

  useEffect(() => {
    drawerListeners.add(setHasOpen);
    setHasOpen(openDrawerCount > 0);
    return () => {
      drawerListeners.delete(setHasOpen);
    };
  }, []);

  return hasOpen;
}

export function Drawer({
  open,
  onClose,
  eyebrow,
  title,
  subtitle,
  icon = null,
  widthClass = 'max-w-[540px]',
  headerExtra = null,
  footer = null,
  initialFocusRef = null,
  children,
}) {
  const panelRef = useRef(null);
  const scrollRef = useRef(null);
  const closeBtnRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    if (!open) return undefined;
    openDrawerCount += 1;
    notifyDrawerChange();
    return () => {
      openDrawerCount = Math.max(0, openDrawerCount - 1);
      notifyDrawerChange();
    };
  }, [open]);

  useFocusTrap({
    open,
    containerRef: panelRef,
    scrollContainerRef: scrollRef,
    initialFocusRef: initialFocusRef ?? closeBtnRef,
    onClose,
  });

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end overscroll-none"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
        >
          <motion.div
            aria-hidden="true"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="fixed inset-0 bg-dark-section/55 touch-none"
          />

          <motion.aside
            ref={panelRef}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: EASE_EXECUTIVE }}
            className={`relative z-10 w-full ${widthClass} h-full bg-surface border-l border-border-subtle shadow-drawer flex flex-col`}
          >
            <header
              className="px-5 sm:px-7 pt-6 sm:pt-7 pb-4 border-b border-border-subtle bg-surface shrink-0"
              style={{ paddingTop: 'calc(1.625rem + env(safe-area-inset-top))' }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 min-w-0">
                  {icon && (
                    <span className="w-10 h-10 rounded-btn bg-primary-light text-primary inline-flex items-center justify-center shrink-0 mt-0.5">
                      {icon}
                    </span>
                  )}
                  <div className="min-w-0">
                    {eyebrow && (
                      <p className="text-[11px] font-bold uppercase tracking-[0.09em] text-primary leading-snug">
                        {eyebrow}
                      </p>
                    )}
                    <h3
                      id={titleId}
                      className="font-serif text-xl sm:text-[22px] font-semibold text-text-primary leading-snug mt-0.5"
                    >
                      {title}
                    </h3>
                    {subtitle && (
                      <p className="text-sm leading-relaxed text-text-secondary mt-1">
                        {subtitle}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={onClose}
                  aria-label={`Cerrar panel: ${title}`}
                  className="w-10 h-10 rounded-btn border border-border-subtle bg-surface inline-flex items-center justify-center text-text-secondary hover:text-primary hover:border-primary hover:bg-primary-light/40 transition-colors duration-150 ease-executive shrink-0"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {headerExtra && <div className="mt-3.5">{headerExtra}</div>}
            </header>

            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-7 pt-5 pb-7"
            >
              {children}
            </div>

            {footer && (
              <footer
                className="px-5 sm:px-7 pt-4 border-t border-border-subtle bg-surface-canvas shrink-0"
                style={{
                  paddingBottom: 'max(1.25rem, calc(env(safe-area-inset-bottom) + 0.875rem))',
                }}
              >
                {footer}
              </footer>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
}
