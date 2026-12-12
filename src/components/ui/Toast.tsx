import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';

export function Toast() {
  const { toast, dismissToast } = usePortfolio();

  return (
    <div className="pointer-events-none fixed right-4 bottom-20 z-[85] flex max-w-sm flex-col gap-2 sm:right-6 sm:bottom-24">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            role="status"
            aria-live="polite"
            className="cyber-glass pointer-events-auto flex items-start gap-3 rounded-2xl border border-sky-400/35 px-4 py-3 shadow-[0_12px_40px_rgba(56,189,248,0.18)]"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-sky-400" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-slate-100">{toast.title}</p>
              {toast.description && (
                <p className="mt-0.5 text-xs leading-relaxed text-slate-400">{toast.description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Dismiss notification"
              className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
