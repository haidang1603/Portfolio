import { motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, FolderGit2 } from 'lucide-react';
import { projectsData, uiCopy } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import { TiltCard } from '../components/ui/TiltCard';
import { ProjectMockup } from '../components/ui/ProjectMockup';

export function Projects() {
  const { lang, setSelectedProject, showToast } = usePortfolio();

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            {uiCopy.projects.eyebrow[lang]}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            {uiCopy.projects.titleFirst[lang]}{' '}
            <span className="text-sky-400">{uiCopy.projects.titleSecond[lang]}</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            {uiCopy.projects.subtitle[lang]}
          </p>
        </motion.div>

        {/* 2-Column Showcase of the 2 Web Projects */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {projectsData.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-70px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="group"
            >
              <TiltCard
                preserve3d
                maxTilt={5}
                cursorLabel={uiCopy.projects.cursorLabel[lang]}
                className="flex h-full flex-col justify-between p-5 sm:p-6"
              >
                <div>
                  <div
                    onClick={() => setSelectedProject(project)}
                    className="cursor-pointer transition-transform duration-300 ease-out group-hover:[transform:translateZ(24px)_scale(1.015)]"
                  >
                    <ProjectMockup
                      variant={project.mockupVariant}
                      accentColor={project.accentColor}
                      secondaryColor={project.secondaryColor}
                      title={project.title}
                      previewImage={project.previewImage}
                      className="aspect-[16/10] w-full shadow-lg"
                    />
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-slate-400">
                      {project.year} • {project.role[lang]}
                    </span>
                    <span
                      className="rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold"
                      style={{
                        borderColor: `${project.accentColor}55`,
                        backgroundColor: `${project.accentColor}16`,
                        color: project.accentColor,
                      }}
                    >
                      {project.highlightMetric.value}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="mt-2.5 text-left font-display text-xl font-bold text-white transition-colors group-hover:text-sky-300"
                  >
                    {project.title}
                  </button>

                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {project.summary[lang]}
                  </p>
                </div>

                <div className="mt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-sky-400/20 bg-sky-400/5 px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-sky-400/15 pt-3.5">
                    <div className="flex items-center gap-2">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          e.stopPropagation();
                          showToast(uiCopy.projects.liveDemo[lang], project.liveUrl);
                        }}
                        className="inline-flex items-center gap-1 rounded-full border border-sky-400/20 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-200 transition-colors hover:border-sky-400 hover:text-sky-300"
                      >
                        <ExternalLink className="h-3 w-3" />
                        {uiCopy.projects.liveDemo[lang]}
                      </a>
                      <a
                        href={project.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          e.stopPropagation();
                          showToast('GitHub', project.sourceUrl);
                        }}
                        className="inline-flex items-center gap-1 rounded-full border border-sky-400/20 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-200 transition-colors hover:border-sky-400 hover:text-sky-300"
                      >
                        <FolderGit2 className="h-3 w-3" />
                        {uiCopy.projects.sourceCode[lang]}
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-sky-400 transition-colors hover:text-white"
                    >
                      <span>{uiCopy.projects.details[lang]}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </TiltCard>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
