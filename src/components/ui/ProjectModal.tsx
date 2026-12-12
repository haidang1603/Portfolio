import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FolderGit2,
  Layers,
  X,
} from 'lucide-react';
import { projectsData, uiCopy } from '../../data/portfolioData';
import { usePortfolio } from '../../context/PortfolioContext';
import { ProjectMockup } from './ProjectMockup';

export function ProjectModal() {
  const { lang, selectedProject, setSelectedProject, showToast } = usePortfolio();

  const currentIndex = selectedProject
    ? projectsData.findIndex((p) => p.id === selectedProject.id)
    : -1;

  const goPrev = () => {
    if (currentIndex === -1) return;
    const prevIdx = (currentIndex - 1 + projectsData.length) % projectsData.length;
    setSelectedProject(projectsData[prevIdx]);
  };

  const goNext = () => {
    if (currentIndex === -1) return;
    const nextIdx = (currentIndex + 1) % projectsData.length;
    setSelectedProject(projectsData[nextIdx]);
  };

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (e.key === 'ArrowRight') {
        goNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleLinkClick = (url: string, label: string) => {
    showToast(label, `${url}`);
  };

  return (
    <AnimatePresence>
      {selectedProject && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          data-lenis-prevent
          className="fixed inset-0 z-[75] flex items-center justify-center bg-[#02040A]/85 p-3 backdrop-blur-lg sm:p-6"
        >
          <motion.div
            key={selectedProject.id}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="cyber-glass relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-sky-400/25 shadow-[0_32px_100px_rgba(0,0,0,0.9)]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-sky-400/15 px-5 py-4 sm:px-7">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
                  <span
                    className="inline-block h-2 w-2 rounded-full"
                    style={{ backgroundColor: selectedProject.accentColor }}
                  />
                  <span>{selectedProject.year}</span>
                  <span>•</span>
                  <span>{selectedProject.role[lang]}</span>
                </div>
                <h3 className="mt-1 truncate font-display text-xl font-bold text-white sm:text-2xl">
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label={uiCopy.projects.modal.close[lang]}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-sky-400/25 bg-[#040814] text-slate-300 transition-colors hover:border-sky-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto px-5 py-6 sm:px-7" data-lenis-prevent>
              <div className="grid gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <ProjectMockup
                    variant={selectedProject.mockupVariant}
                    accentColor={selectedProject.accentColor}
                    secondaryColor={selectedProject.secondaryColor}
                    title={selectedProject.title}
                    previewImage={selectedProject.previewImage}
                    className="aspect-[16/10] w-full"
                  />
                </div>

                <div className="flex flex-col justify-between gap-4 lg:col-span-5">
                  <div>
                    <p className="text-sm leading-relaxed text-slate-300">
                      {selectedProject.summary[lang]}
                    </p>

                    <div className="mt-4">
                      <p className="mb-2 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        <Layers className="h-3.5 w-3.5 text-sky-400" />
                        {uiCopy.projects.modal.stack[lang]}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedProject.caseStudy.architecture.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-sky-400/20 bg-sky-400/5 px-2.5 py-1 font-mono text-[11px] text-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5 pt-2">
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleLinkClick(selectedProject.liveUrl, uiCopy.projects.liveDemo[lang])}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-400 to-blue-500 px-4 py-2.5 text-xs font-bold text-[#040814] transition-transform hover:scale-[1.02]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      {uiCopy.projects.liveDemo[lang]}
                    </a>
                    <a
                      href={selectedProject.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleLinkClick(selectedProject.sourceUrl, 'GitHub')}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-sky-400/25 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-100 transition-colors hover:border-sky-400 hover:bg-sky-400/10"
                    >
                      <FolderGit2 className="h-3.5 w-3.5 text-sky-400" />
                      {uiCopy.projects.sourceCode[lang]}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl border border-sky-400/15 bg-[#040814]/75 p-5">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-rose-300">
                    {uiCopy.projects.modal.problem[lang]}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {selectedProject.caseStudy.problem[lang]}
                  </p>
                </div>

                <div className="rounded-2xl border border-sky-400/15 bg-[#040814]/75 p-5">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-300">
                    {uiCopy.projects.modal.solution[lang]}
                  </h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {selectedProject.caseStudy.solution[lang]}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {selectedProject.caseStudy.solutionPoints[lang].map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-xs leading-relaxed text-slate-300">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6">
                <h4 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-sky-300">
                  {uiCopy.projects.modal.impact[lang]}
                </h4>
                <div className="grid gap-3 sm:grid-cols-3">
                  {selectedProject.caseStudy.impact.map((kpi) => (
                    <div
                      key={kpi.label.en}
                      className="rounded-2xl border border-sky-400/20 bg-sky-400/[0.04] p-4"
                    >
                      <p className="font-display text-2xl font-bold text-sky-300 sm:text-3xl">
                        {kpi.value}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">{kpi.label[lang]}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between border-t border-sky-400/15 bg-[#040814]/60 px-5 py-3 sm:px-7">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 px-3.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-sky-400 hover:text-white"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                {uiCopy.projects.modal.prev[lang]}
              </button>
              <span className="font-mono text-xs text-slate-500">
                {currentIndex + 1} / {projectsData.length}
              </span>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 px-3.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-sky-400 hover:text-white"
              >
                {uiCopy.projects.modal.next[lang]}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
