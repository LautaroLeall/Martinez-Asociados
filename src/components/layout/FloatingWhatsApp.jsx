// FloatingWhatsApp.jsx — Acceso flotante discreto hacia Consulta / Contacto (sin saltear el embudo de pago)
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CalendarCheck2 } from 'lucide-react';
import { CONSULTATION_POLICY } from '@/data/studioConfig';
import { EASE_EXECUTIVE } from '@/lib/motion';

export function FloatingWhatsApp({ hidden = false, onGoToContactForm }) {
  const [drawerActive, setDrawerActive] = useState(false);

  // Ocultar automáticamente si se abre cualquier modal/drawer
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;

    const checkDrawers = () => {
      const hasOpenModal = Boolean(
        document.querySelector('[role="dialog"][aria-modal="true"]')
      );
      setDrawerActive(hasOpenModal);
    };

    checkDrawers();
    const observer = new MutationObserver(checkDrawers);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  const visible = !hidden && !drawerActive;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          transition={{ duration: 0.18, ease: EASE_EXECUTIVE }}
          className="fixed right-4 z-40"
          style={{ bottom: 'max(1rem, env(safe-area-inset-bottom))' }}
        >
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.15, ease: EASE_EXECUTIVE }}
            onClick={onGoToContactForm}
            aria-label={`Ir a Consulta y Contacto (${CONSULTATION_POLICY.feeDisplay})`}
            className="h-12 px-4 rounded-full bg-primary hover:bg-primary-hover text-on-primary shadow-cta hover:shadow-cta-hover inline-flex items-center gap-2 font-semibold text-sm transition-colors duration-200 ease-executive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <CalendarCheck2 className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
            <span>Agendar consulta</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-85" aria-hidden="true" />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
