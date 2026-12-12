import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Command, Cpu, Globe, Menu, Sparkles, X } from 'lucide-react';
import { navItems, profileData, uiCopy } from '../../data/portfolioData';
import { usePortfolio } from '../../context/PortfolioContext';

export function Navbar() {
  const {
    lang,
    toggleLang,
    liteMode,
    toggleLiteMode,
    setIsCommandOpen,
    scrollToSection,
  } = usePortfolio();

  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-sky-400/15 bg-[#040814]/82 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="group flex items-center gap-2.5 rounded-xl py-1 pr-2 transition-colors hover:bg-sky-400/5"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-sky-400/35 bg-[#08152C] font-mono text-xs font-bold text-sky-400 shadow-[0_0_16px_rgba(56,189,248,0.22)] transition-transform group-hover:scale-105">
            &lt;/&gt;
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-white">
            {profileData.brandFirst}
            <span className="text-sky-400">{profileData.brandSecond}</span>
          </span>
        </button>

        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  isActive ? 'text-sky-300' : 'text-slate-300 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="cyber-nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-sky-400/35 bg-sky-400/12"
                  />
                )}
                <span className="relative z-10">{item.label[lang]}</span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleLiteMode}
            title={uiCopy.navbar.liteTooltip[lang]}
            aria-pressed={liteMode}
            className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 font-mono text-[11px] font-medium transition-all ${
              liteMode
                ? 'border-amber-400/40 bg-amber-400/12 text-amber-200 hover:bg-amber-400/20'
                : 'border-sky-400/30 bg-sky-400/10 text-sky-300 hover:border-sky-400/50 hover:bg-sky-400/15'
            }`}
          >
            {liteMode ? (
              <Cpu className="h-3.5 w-3.5 text-amber-300" />
            ) : (
              <Sparkles className="h-3.5 w-3.5 text-sky-300" />
            )}
            <span className="hidden sm:inline">
              {liteMode ? uiCopy.navbar.liteOn[lang] : uiCopy.navbar.liteOff[lang]}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setIsCommandOpen(true)}
            aria-label="Open Command Palette"
            className="flex items-center gap-1.5 rounded-xl border border-sky-400/20 bg-white/[0.04] px-2.5 py-1.5 text-xs text-slate-300 transition-colors hover:border-sky-400/45 hover:bg-sky-400/10 hover:text-white"
          >
            <Command className="h-3.5 w-3.5 text-sky-400" />
            <kbd className="hidden rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-slate-300 sm:inline">
              Ctrl+K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleLang}
            aria-label="Switch Language"
            className="flex items-center gap-1.5 rounded-xl border border-sky-400/25 bg-[#08152C] px-2.5 py-1.5 font-mono text-[11px] font-semibold text-slate-200 transition-colors hover:border-sky-400/50"
          >
            <Globe className="h-3.5 w-3.5 text-sky-400" />
            <span className={lang === 'vi' ? 'text-sky-300' : 'text-slate-400'}>VI</span>
            <span className="text-slate-600">/</span>
            <span className={lang === 'en' ? 'text-sky-300' : 'text-slate-400'}>EN</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-sky-400/25 bg-[#08152C] text-slate-200 transition-colors hover:border-sky-400/50 lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-sky-400/15 bg-[#040814]/95 px-4 pb-4 lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2 pt-3">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-colors ${
                      isActive
                        ? 'border border-sky-400/45 bg-sky-400/12 text-sky-300'
                        : 'border border-sky-400/15 bg-[#081124] text-slate-300 hover:text-white'
                    }`}
                  >
                    {item.label[lang]}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
