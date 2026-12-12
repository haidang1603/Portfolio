import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Mail } from 'lucide-react';
import { profileData, uiCopy } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import { LanyardCard3D } from '../components/canvas/LanyardCard3D';

export function Hero() {
  const { lang, scrollToSection, showToast } = usePortfolio();
  const heroRef = useRef<HTMLElement | null>(null);

  const handleDownloadCv = () => {
    const link = document.createElement('a');
    link.href = profileData.cvPath;
    link.download = 'CV-Le-Hai-Dang.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(
      lang === 'vi' ? 'Đang tải xuống CV (PDF)' : 'Downloading CV (PDF)',
      'CV-Le-Hai-Dang.pdf'
    );
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="cyber-grid-bg relative flex min-h-[980px] items-start overflow-hidden pt-28 pb-16 sm:pt-32 lg:min-h-screen lg:items-center lg:pt-24"
    >
      {/* Ambient Cyber-Blue Glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-blue-600/16 blur-[140px]" />
        <div className="absolute right-0 bottom-0 h-[440px] w-[440px] rounded-full bg-sky-400/12 blur-[150px]" />
      </div>

      {/* Full-Screen Interactive 3D Lanyard Overlay */}
      <LanyardCard3D heroRef={heroRef} />

      {/* Left Foreground Copy & Controls */}
      <div className="relative z-20 mx-auto grid w-full max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="w-full min-w-0 select-none lg:col-span-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-[#081124]/90 px-3.5 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
            </span>
            <span className="font-mono text-[11px] font-medium text-sky-300 sm:text-xs">
              {profileData.availability[lang]}
            </span>
          </div>

          <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
            {profileData.roleBadge}
          </p>

          <h1 className="mt-2 font-display text-5xl leading-[0.94] font-extrabold tracking-[-0.04em] sm:text-7xl xl:text-[80px]">
            <span className="block text-white">{profileData.firstName}</span>
            <span className="outline-display-text block">{profileData.lastName}</span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {profileData.heroTagline[lang]}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => scrollToSection('projects')}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-blue-500 px-6 py-3.5 text-sm font-bold text-[#040814] shadow-[0_0_32px_rgba(56,189,248,0.35)] transition-all hover:scale-[1.02] hover:brightness-110"
            >
              <span>{uiCopy.hero.primaryCta[lang]}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="inline-flex items-center gap-2 rounded-xl border border-sky-400/35 bg-[#081124]/85 px-6 py-3.5 text-sm font-semibold text-slate-100 transition-colors hover:border-sky-400 hover:bg-sky-400/10"
            >
              <Mail className="h-4 w-4 text-sky-400" />
              <span>{uiCopy.hero.secondaryCta[lang]}</span>
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleDownloadCv}
              className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400 underline decoration-sky-400/40 underline-offset-4 transition-colors hover:text-sky-300"
            >
              <Download className="h-3.5 w-3.5 text-sky-400" />
              <span>{uiCopy.hero.downloadCv[lang]}</span>
            </button>
            <span className="text-slate-700">•</span>
            <span className="font-mono text-xs text-slate-400">
              {profileData.location[lang]}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Right Drag Hint Pill */}
      <div className="pointer-events-none absolute right-4 bottom-5 z-20 sm:right-8 sm:bottom-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-[#081124]/85 px-3.5 py-1.5 font-mono text-[11px] text-slate-300 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
          {uiCopy.hero.dragHint[lang]}
        </span>
      </div>
    </section>
  );
}
