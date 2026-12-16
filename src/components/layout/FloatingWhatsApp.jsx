// FloatingWhatsApp.jsx — Botón flotante discreto que se oculta automáticamente al abrir cualquier Drawer
import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ExternalLink, X } from 'lucide-react';
import { QUICK_WHATSAPP_OPTIONS, STUDIO_INFO } from '@/data/studioConfig';
import { buildWhatsAppUrl, openExternalInNewTab } from '@/lib/contact';
import { useAnyDrawerOpen } from '@/components/ui/Drawer';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';
import { EASE_EXECUTIVE } from '@/lib/motion';

export function FloatingWhatsApp({ open, onToggle, onClose, onGoToContactForm }) {
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const isAnyDrawerOpen = useAnyDrawerOpen();

  // Si se abre algún Drawer mientras el popover estaba desplegado, cerrarlo limpiamente
  useEffect(() => {
    if (isAnyDrawerOpen && open) {
      onClose();
    }
  }, [isAnyDrawerOpen, open, onClose]);

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        triggerRef.current?.focus();
      }
    };

    const handlePointerDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handlePointerDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handlePointerDown);
    };
  }, [open, onClose]);

  const handleOpenWhatsAppOption = (option) => {
    const url = buildWhatsAppUrl(option.message);
    openExternalInNewTab(url);
    onClose();
  };

  return (
    <AnimatePresence>
      {!isAnyDrawerOpen && (
        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, y: 10, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.96 }}
          transition={{ duration: 0.18, ease: EASE_EXECUTIVE }}
          className="fixed right-4 sm:right-5 z-40 flex flex-col items-end gap-2.5"
          style={{ bottom: 'max(1rem, env(safe-area-inset-bottom))' }}
        >
          <AnimatePresence>
            {open && (
              <motion.div
                role="dialog"
                aria-label="Opciones rápidas de WhatsApp"
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.98 }}
                transition={{ duration: 0.18, ease: EASE_EXECUTIVE }}
                className="w-[min(calc(100vw-2rem),340px)] bg-surface border border-border-subtle rounded-panel shadow-card-hover overflow-hidden origin-bottom-right"
              >
                <div className="px-4 py-3 bg-dark-section text-on-dark-section flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.08em] text-accent-gold">
                      WhatsApp Oficina
                    </p>
                    <p className="text-sm font-semibold truncate tabular-nums">
                      {STUDIO_INFO.whatsappDisplay}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      triggerRef.current?.focus();
                    }}
                    aria-label="Cerrar menú rápido de WhatsApp"
                    className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-on-dark-section/80 hover:text-on-dark-section hover:bg-white/10 transition-colors"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="p-2.5 divide-y divide-border-subtle">
                  {QUICK_WHATSAPP_OPTIONS.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handleOpenWhatsAppOption(option)}
                      className="w-full text-left px-2.5 py-3 rounded-lg hover:bg-surface-canvas transition-colors duration-150 flex items-start justify-between gap-2.5 group"
                    >
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-text-primary group-hover:text-primary transition-colors">
                          {option.title}
                        </span>
                        <span className="block text-xs text-text-secondary mt-0.5 leading-snug">
                          {option.lead}
                        </span>
                      </span>
                      <ExternalLink
                        className="w-4 h-4 text-whatsapp shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>

                <div className="px-3 py-2.5 bg-surface-canvas border-t border-border-subtle">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onGoToContactForm?.();
                    }}
                    className="w-full min-h-[40px] px-3 rounded-btn text-sm font-semibold text-primary hover:bg-primary-light/50 transition-colors duration-150 inline-flex items-center justify-between"
                  >
                    <span>Completar consulta estructurada</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            ref={triggerRef}
            type="button"
            onClick={onToggle}
            aria-expanded={open}
            aria-haspopup="dialog"
            aria-label={
              open ? 'Cerrar menú rápido de WhatsApp' : 'Abrir menú rápido de WhatsApp del estudio'
            }
            className="inline-flex items-center gap-2 rounded-full bg-whatsapp text-on-primary px-4 py-2.5 min-h-[44px] shadow-cta hover:bg-whatsapp-hover hover:-translate-y-0.5 active:scale-[0.98] transition-[background-color,transform,box-shadow] duration-200 ease-executive"
          >
            <WhatsAppIcon className="w-[18px] h-[18px] shrink-0" />
            <span className="text-sm font-semibold whitespace-nowrap">
              Consultar
              <span className="hidden sm:inline"> por WhatsApp</span>
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
