import { useState } from 'react';
import { motion } from 'framer-motion';
import { circuitSkills, uiCopy } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import type { CircuitSkillItem } from '../types/portfolio';

const LEFT_PATHS = [
  'M 320 64 L 415 64 Q 430 64 430 79 L 430 198 Q 430 210 445 210 L 500 210',
  'M 320 162 L 395 162 Q 410 162 410 177 L 410 202 Q 410 215 425 215 L 500 215',
  'M 320 260 L 395 260 Q 410 260 410 245 L 410 232 Q 410 220 425 220 L 500 220',
  'M 320 358 L 415 358 Q 430 358 430 343 L 430 238 Q 430 225 445 225 L 500 225',
];

const RIGHT_PATHS = [
  'M 880 64 L 785 64 Q 770 64 770 79 L 770 198 Q 770 210 755 210 L 700 210',
  'M 880 162 L 805 162 Q 790 162 790 177 L 790 202 Q 790 215 775 215 L 700 215',
  'M 880 260 L 805 260 Q 790 260 790 245 L 790 232 Q 790 220 775 220 L 700 220',
  'M 880 358 L 785 358 Q 770 358 770 343 L 770 238 Q 770 225 755 225 L 700 225',
];

function SkillNodeCard({
  skill,
  lang,
  active,
  onHover,
  onLeave,
}: {
  skill: CircuitSkillItem;
  lang: 'vi' | 'en';
  active: boolean;
  onHover: () => void;
  onLeave: () => void;
}) {
  return (
    <div
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className={`cyber-glass group flex items-center gap-3.5 rounded-2xl px-4 py-3.5 transition-all duration-200 ${
        active
          ? 'border-sky-400/75 bg-[#0A1936]/90 shadow-[0_0_24px_rgba(56,189,248,0.22)]'
          : 'hover:border-sky-400/45'
      }`}
    >
      <span
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-[#040814] font-mono text-xs font-bold transition-transform group-hover:scale-105"
        style={{
          color: skill.accentColor,
          boxShadow: active ? `0 0 18px ${skill.accentColor}44` : undefined,
        }}
      >
        {skill.iconText}
      </span>
      <div className="min-w-0">
        <p className="truncate font-display text-sm font-bold text-white">{skill.name}</p>
        <p className="truncate font-mono text-[11px] text-slate-400">{skill.subtitle[lang]}</p>
      </div>
    </div>
  );
}

export function TechStack() {
  const { lang } = usePortfolio();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const leftSkills = circuitSkills.filter((s) => s.side === 'left');
  const rightSkills = circuitSkills.filter((s) => s.side === 'right');

  return (
    <section id="skills" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="text-center"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            {uiCopy.skills.eyebrow[lang]}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-5xl">
            {uiCopy.skills.titleFirst[lang]}{' '}
            <span className="text-sky-400">{uiCopy.skills.titleSecond[lang]}</span>
          </h2>
        </motion.div>

        <div className="relative mt-14 hidden min-h-[420px] items-center justify-between lg:flex">
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 420"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {leftSkills.map((skill, idx) => {
              const isActive = hoveredId === skill.id;
              return (
                <g key={skill.id}>
                  <path
                    d={LEFT_PATHS[idx]}
                    fill="none"
                    stroke={isActive ? '#38BDF8' : 'rgba(59, 130, 246, 0.28)'}
                    strokeWidth={isActive ? '2.5' : '1.75'}
                  />
                  <path
                    d={LEFT_PATHS[idx]}
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="2.5"
                    strokeOpacity={isActive ? 1 : 0.65}
                    className="animate-circuit-flow"
                  />
                </g>
              );
            })}

            {rightSkills.map((skill, idx) => {
              const isActive = hoveredId === skill.id;
              return (
                <g key={skill.id}>
                  <path
                    d={RIGHT_PATHS[idx]}
                    fill="none"
                    stroke={isActive ? '#38BDF8' : 'rgba(59, 130, 246, 0.28)'}
                    strokeWidth={isActive ? '2.5' : '1.75'}
                  />
                  <path
                    d={RIGHT_PATHS[idx]}
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth="2.5"
                    strokeOpacity={isActive ? 1 : 0.65}
                    className="animate-circuit-flow"
                  />
                </g>
              );
            })}
          </svg>

          <div className="relative z-10 flex w-[27%] flex-col gap-5">
            {leftSkills.map((skill) => (
              <SkillNodeCard
                key={skill.id}
                skill={skill}
                lang={lang}
                active={hoveredId === skill.id}
                onHover={() => setHoveredId(skill.id)}
                onLeave={() => setHoveredId(null)}
              />
            ))}
          </div>

          <div className="relative z-10 flex items-center justify-center">
            <div className="cyber-glass flex h-36 w-52 flex-col items-center justify-center rounded-3xl border border-sky-400/50 bg-[#07142C]/95 shadow-[0_0_50px_rgba(56,189,248,0.24)]">
              <span className="font-mono text-2xl font-bold text-sky-400">&lt;/&gt;</span>
              <span className="mt-1.5 font-display text-sm font-extrabold tracking-wider text-white">
                TECH STACK
              </span>
              <span className="mt-1 font-mono text-[10px] text-sky-300/75">
                WEB &amp; 3D CORE
              </span>
            </div>
          </div>

          <div className="relative z-10 flex w-[27%] flex-col gap-5">
            {rightSkills.map((skill) => (
              <SkillNodeCard
                key={skill.id}
                skill={skill}
                lang={lang}
                active={hoveredId === skill.id}
                onHover={() => setHoveredId(skill.id)}
                onLeave={() => setHoveredId(null)}
              />
            ))}
          </div>
        </div>

        <div className="mt-10 space-y-6 lg:hidden">
          <div className="mx-auto flex w-52 flex-col items-center justify-center rounded-2xl border border-sky-400/45 bg-[#07142C] py-4 shadow-[0_0_32px_rgba(56,189,248,0.2)]">
            <span className="font-mono text-xl font-bold text-sky-400">&lt;/&gt;</span>
            <span className="mt-1 font-display text-xs font-extrabold tracking-wider text-white">
              TECH STACK
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {circuitSkills.map((skill) => (
              <SkillNodeCard
                key={skill.id}
                skill={skill}
                lang={lang}
                active={hoveredId === skill.id}
                onHover={() => setHoveredId(skill.id)}
                onLeave={() => setHoveredId(null)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
