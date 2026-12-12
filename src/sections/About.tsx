import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin } from 'lucide-react';
import { profileData, uiCopy } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';

export function About() {
  const { lang } = usePortfolio();
  const [timeString, setTimeString] = useState('--:--:--');
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Ho_Chi_Minh',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setTimeString(formatted);
      } catch {
        setTimeString(new Date().toTimeString().slice(0, 8));
      }
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
          className="min-w-0 lg:col-span-7"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            {uiCopy.about.eyebrow[lang]}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            {uiCopy.about.titleFirst[lang]}{' '}
            <span className="text-sky-400">{uiCopy.about.titleSecond[lang]}</span>
          </h2>
          <p className="mt-2 font-mono text-xs text-sky-300/85 sm:text-sm">
            {profileData.aboutSubtitle[lang]}
          </p>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
            {profileData.aboutParagraphs[lang].map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <div className="cyber-glass inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs text-slate-200">
              <MapPin className="h-3.5 w-3.5 text-sky-400" />
              <span>{profileData.location[lang]}</span>
            </div>
            <div className="cyber-glass inline-flex items-center gap-2 rounded-full px-3.5 py-2 font-mono text-xs text-slate-200">
              <Clock className="h-3.5 w-3.5 text-sky-400" />
              <span className="text-slate-400">{uiCopy.about.localTime[lang]}:</span>
              <span className="font-semibold text-sky-300">{timeString}</span>
              <span className="text-slate-400">({profileData.timezoneLabel})</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="flex justify-center lg:col-span-5"
        >
          <div className="relative flex h-72 w-72 items-center justify-center sm:h-88 sm:w-88">
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full bg-sky-400/16 blur-3xl"
            />

            <div className="animate-spin-slow absolute inset-0 rounded-full border border-dashed border-sky-400/35">
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-sky-400 shadow-[0_0_14px_#38BDF8]" />
            </div>

            <div className="animate-spin-reverse absolute inset-5 rounded-full border border-blue-400/25">
              <span className="absolute top-1/2 -right-1.5 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-blue-400 shadow-[0_0_12px_#60A5FA]" />
            </div>

            <div className="relative h-52 w-52 overflow-hidden rounded-full border-2 border-sky-400/70 bg-gradient-to-b from-[#0D1E3D] to-[#040814] shadow-[0_0_40px_rgba(56,189,248,0.24)] sm:h-64 sm:w-64">
              {!imgError ? (
                <img
                  src={profileData.avatarPath}
                  alt={profileData.fullName}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-display text-4xl font-bold text-sky-400">
                  LHĐ
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
