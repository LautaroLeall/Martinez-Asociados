// ContactTopicPicker.jsx — Selector adaptativo de motivos/consultas según el área elegida
import { AnimatePresence, motion } from 'framer-motion';
import { Check, UserCheck } from 'lucide-react';
import { EASE_EXECUTIVE } from '@/lib/motion';

export function ContactTopicPicker({ area, areaConfig, selectedTopicIds, onToggleTopic }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={area}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.18, ease: EASE_EXECUTIVE }}
        className="rounded-card bg-surface-canvas border border-border-subtle p-3.5 sm:p-4 space-y-2.5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-text-primary">{areaConfig.prompt}</span>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary">
            <UserCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{areaConfig.lead}</span>
          </span>
        </div>

        <div
          role="group"
          aria-label={`Temas específicos de ${area}`}
          className="flex flex-wrap gap-2"
        >
          {areaConfig.topics.map((topic) => {
            const active = selectedTopicIds.includes(topic.id);
            return (
              <button
                key={topic.id}
                type="button"
                aria-pressed={active}
                onClick={() => onToggleTopic(topic.id)}
                className={`inline-flex items-center gap-1.5 rounded-btn px-3 py-1.5 min-h-[36px] text-xs font-semibold transition-colors duration-150 ${active
                  ? 'bg-primary-light border border-primary text-primary'
                  : 'bg-surface border border-border-subtle text-text-secondary hover:border-primary/60 hover:text-text-primary'
                  }`}
              >
                {active && <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />}
                <span>{topic.label}</span>
              </button>
            );
          })}
        </div>

        <p className="text-[11px] text-text-muted">
          Opcional: podés marcar uno o varios temas para que tu mensaje de WhatsApp salga todavía
          más claro.
        </p>
      </motion.div>
    </AnimatePresence>
  );
}
