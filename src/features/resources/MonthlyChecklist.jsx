// MonthlyChecklist.jsx — Checklist operativo mensual interactivo con descarga en .txt
import { AnimatePresence, motion } from 'framer-motion';
import { CheckSquare, Download, Square } from 'lucide-react';
import { MONTHLY_CHECKLIST_ITEMS, TAX_DEADLINES } from '@/data/resourcesData';
import { buildChecklistText } from '@/lib/contact';
import { Button } from '@/components/ui/Button';
import { EASE_EXECUTIVE } from '@/lib/motion';

export function MonthlyChecklist({ open, checkedIds, onToggleItem }) {
  const completedCount = MONTHLY_CHECKLIST_ITEMS.filter((item) => checkedIds[item.id]).length;

  const handleDownloadTxt = () => {
    const text = buildChecklistText(MONTHLY_CHECKLIST_ITEMS, checkedIds, TAX_DEADLINES);
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'checklist-mensual-pyme-martinez-asociados.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.22, ease: EASE_EXECUTIVE }}
          className="overflow-hidden"
        >
          <div className="rounded-card bg-surface-canvas border border-primary/25 p-4 sm:p-5 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-text-primary">
                  Checklist de cierre mensual PyME
                </p>
                <p className="text-xs text-text-secondary tabular-nums">
                  {completedCount} de {MONTHLY_CHECKLIST_ITEMS.length} tareas marcadas
                </p>
              </div>
              <Button variant="secondary" size="sm" onClick={handleDownloadTxt}>
                <Download className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>Descargar (.txt)</span>
              </Button>
            </div>

            <ul className="space-y-1">
              {MONTHLY_CHECKLIST_ITEMS.map((item) => {
                const checked = Boolean(checkedIds[item.id]);
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onToggleItem(item.id)}
                      aria-pressed={checked}
                      className="w-full text-left flex items-start gap-2.5 p-2 rounded-lg hover:bg-surface transition-colors duration-150"
                    >
                      {checked ? (
                        <CheckSquare
                          className="w-4 h-4 text-success shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      ) : (
                        <Square
                          className="w-4 h-4 text-text-muted shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                      )}
                      <span className="flex-1 min-w-0 text-[13.5px] leading-snug">
                        <span
                          className={
                            checked ? 'line-through text-text-muted' : 'text-text-primary'
                          }
                        >
                          {item.label}
                        </span>
                        <span className="block text-xs text-text-muted tabular-nums mt-0.5">
                          Sugerido: {item.timing}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
