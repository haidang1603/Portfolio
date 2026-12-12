import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Code2, Sparkles } from 'lucide-react';
import { educationMilestones, uiCopy } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import { TiltCard } from '../components/ui/TiltCard';

export function Education() {
  const { lang, prefersReducedMotion } = usePortfolio();
  const containerRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 78%', 'end 68%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section id="journey" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="text-center"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            {uiCopy.journey.eyebrow[lang]}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            {uiCopy.journey.titleFirst[lang]}{' '}
            <span className="text-sky-400">{uiCopy.journey.titleSecond[lang]}</span>
          </h2>
        </motion.div>

        <div
          ref={containerRef}
          className="cyber-glass relative mt-10 overflow-hidden rounded-[2rem] border border-sky-400/20 p-6 sm:p-10"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 320"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          >
            <defs>
              <linearGradient id="edu-beam" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#2563EB" stopOpacity="0.25" />
                <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.45" />
              </linearGradient>
            </defs>
            <path
              d="M 40 245 C 240 245, 290 85, 500 160 C 710 235, 770 85, 960 85"
              fill="none"
              stroke="rgba(56, 189, 248, 0.14)"
              strokeWidth="2.5"
            />
            <motion.path
              d="M 40 245 C 240 245, 290 85, 500 160 C 710 235, 770 85, 960 85"
              fill="none"
              stroke="url(#edu-beam)"
              strokeWidth="3.5"
              strokeLinecap="round"
              pathLength={prefersReducedMotion ? 1 : undefined}
              style={
                prefersReducedMotion
                  ? { filter: 'drop-shadow(0 0 10px rgba(56, 189, 248, 0.7))' }
                  : {
                      pathLength: smoothProgress,
                      filter: 'drop-shadow(0 0 10px rgba(56, 189, 248, 0.7))',
                    }
              }
            />
          </svg>

          <div className="relative z-10 grid gap-6 md:grid-cols-2">
            {educationMilestones.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
              >
                <TiltCard maxTilt={5} className="h-full border border-sky-400/25 bg-[#040814]/85 p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 rounded-xl border border-sky-400/35 bg-sky-400/12 px-3 py-1 font-mono text-xs font-semibold text-sky-300">
                      {idx === 0 ? (
                        <Code2 className="h-4 w-4" />
                      ) : (
                        <Sparkles className="h-4 w-4" />
                      )}
                      {item.badge[lang]}
                    </span>
                    <span className="font-mono text-xs text-slate-400">{item.period[lang]}</span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-white">
                    {item.institution}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-sky-300">{item.title[lang]}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {item.description[lang]}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-sky-400/20 bg-sky-400/5 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
