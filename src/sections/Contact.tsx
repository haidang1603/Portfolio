import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Video,
} from 'lucide-react';
import { contactChannels, profileData, uiCopy } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import type { ContactChannelItem } from '../types/portfolio';

export function Contact() {
  const { lang, showToast } = usePortfolio();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
    } catch {
      // Fallback handled by toast
    }
    setCopied(true);
    showToast(uiCopy.contact.copiedAction[lang], profileData.email);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const renderChannelIcon = (id: ContactChannelItem['id']) => {
    switch (id) {
      case 'github':
        return (
          <svg className="h-5 w-5 text-sky-400" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.02c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.82 1.1.82 2.22v3.29c0 .32.22.7.82.58A12 12 0 0 0 12 .5Z" />
          </svg>
        );
      case 'email':
        return <Mail className="h-5 w-5 text-sky-400" />;
      case 'facebook':
        return (
          <svg className="h-5 w-5 text-sky-400" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02Z" />
          </svg>
        );
      case 'tiktok':
        return <Video className="h-5 w-5 text-sky-400" />;
      case 'zalo':
        return <MessageCircle className="h-5 w-5 text-sky-400" />;
    }
  };

  return (
    <section id="contact" className="relative py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
        >
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            {uiCopy.contact.eyebrow[lang]}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            {uiCopy.contact.titleFirst[lang]}{' '}
            <span className="text-sky-400">{uiCopy.contact.titleSecond[lang]}</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="cyber-glass mt-8 rounded-[2rem] border border-sky-400/20 p-5 sm:p-8"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-sky-400/15 pb-4">
            <h3 className="font-display text-lg font-bold text-white sm:text-xl">
              {uiCopy.contact.cardHeading[lang]}
            </h3>
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-3 py-1 font-mono text-[11px] text-sky-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-sky-400" />
              {profileData.availability[lang]}
            </span>
          </div>

          <div className="space-y-3">
            {contactChannels.map((channel) => {
              if (channel.copyable) {
                return (
                  <button
                    key={channel.id}
                    type="button"
                    onClick={handleCopyEmail}
                    data-cursor={uiCopy.contact.cursorCopy[lang]}
                    className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-sky-400/15 bg-[#040814]/80 px-4 py-4 text-left transition-all hover:border-sky-400/55 hover:bg-sky-400/[0.06] sm:px-5"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-[#08152C]">
                        {renderChannelIcon(channel.id)}
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-white">{channel.label[lang]}</p>
                        <p className="truncate font-mono text-xs text-sky-300">{channel.value}</p>
                        <p className="mt-0.5 text-xs text-slate-400">{channel.subtitle[lang]}</p>
                      </div>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-sky-400/35 bg-sky-400/12 px-3 py-1.5 font-mono text-xs font-semibold text-sky-300 transition-colors group-hover:bg-sky-400 group-hover:text-[#040814]">
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>{uiCopy.contact.copiedAction[lang]}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>{uiCopy.contact.copyAction[lang]}</span>
                        </>
                      )}
                    </span>
                  </button>
                );
              }

              return (
                <a
                  key={channel.id}
                  href={channel.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-sky-400/15 bg-[#040814]/80 px-4 py-4 transition-all hover:border-sky-400/55 hover:bg-sky-400/[0.06] sm:px-5"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-[#08152C]">
                      {renderChannelIcon(channel.id)}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-white">{channel.label[lang]}</p>
                      <p className="truncate font-mono text-xs text-sky-300/90">
                        {channel.value}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-400">{channel.subtitle[lang]}</p>
                    </div>
                  </div>

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sky-400/20 bg-[#08152C] text-slate-300 transition-colors group-hover:border-sky-400 group-hover:text-sky-300">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
