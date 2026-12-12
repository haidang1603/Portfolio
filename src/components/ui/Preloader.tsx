import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { preloaderBadges } from '../../data/portfolioData';
import { usePortfolio } from '../../context/PortfolioContext';

export function Preloader() {
  const { prefersReducedMotion } = usePortfolio();
  const [visible, setVisible] = useState(() => !prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 1500);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.03 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => setVisible(false)}
          role="presentation"
          className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center overflow-hidden bg-[#040814]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-blue-500/20 blur-[120px]"
          />

          <div className="relative flex h-[320px] w-full max-w-lg items-center justify-center">
            {preloaderBadges.map((badge, idx) => (
              <motion.div
                key={badge.label}
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                style={{
                  transform: `translate(${badge.x}, ${badge.y})`,
                  left: `calc(50% + ${badge.x})`,
                  top: `calc(50% + ${badge.y})`,
                  ['--badge-rot' as string]: badge.rot,
                }}
                className="animate-float-badge cyber-glass absolute -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-sky-400/25 px-3.5 py-2 shadow-[0_12px_30px_rgba(0,0,0,0.65)]"
              >
                <span className="font-mono text-xs font-bold" style={{ color: badge.color }}>
                  {badge.label}
                </span>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="relative z-10 text-center"
            >
              <p className="font-display text-5xl font-bold tracking-tight text-white sm:text-6xl">
                Port
                <span
                  className="ml-0.5 italic font-normal text-sky-400"
                  style={{
                    fontFamily: 'var(--font-serif-italic)',
                    textShadow: '0 0 28px rgba(56, 189, 248, 0.55)',
                  }}
                >
                  folio
                </span>
              </p>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.26em] text-sky-300/75">
                Loading Experience
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
