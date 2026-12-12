import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  Copy,
  Cpu,
  ExternalLink,
  FolderGit2,
  Globe,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { navItems, profileData, projectsData, uiCopy } from '../../data/portfolioData';
import { usePortfolio } from '../../context/PortfolioContext';

interface CommandItem {
  id: string;
  group: 'navigation' | 'projects' | 'actions';
  label: string;
  subtitle?: string;
  keywords: string;
  icon: 'nav' | 'project' | 'copy' | 'lite' | 'lang' | 'link';
  run: () => void;
}

export function CommandPalette() {
  const {
    lang,
    toggleLang,
    liteMode,
    toggleLiteMode,
    isCommandOpen,
    setIsCommandOpen,
    scrollToSection,
    setSelectedProject,
    showToast,
  } = usePortfolio();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const items = useMemo<CommandItem[]>(() => {
    const navCommands: CommandItem[] = navItems.map((item) => ({
      id: `nav-${item.id}`,
      group: 'navigation',
      label: item.label[lang],
      subtitle: `#${item.id}`,
      keywords: `${item.label.vi} ${item.label.en} ${item.id}`,
      icon: 'nav',
      run: () => scrollToSection(item.id),
    }));

    const projectCommands: CommandItem[] = projectsData.map((proj) => ({
      id: `proj-${proj.id}`,
      group: 'projects',
      label: proj.title,
      subtitle: proj.summary[lang],
      keywords: `${proj.title} ${proj.tags.join(' ')} ${proj.summary.vi} ${proj.summary.en}`,
      icon: 'project',
      run: () => {
        scrollToSection('projects');
        setSelectedProject(proj);
      },
    }));

    const actionCommands: CommandItem[] = [
      {
        id: 'action-copy-email',
        group: 'actions',
        label: lang === 'vi' ? `Sao chép Email (${profileData.email})` : `Copy Email (${profileData.email})`,
        keywords: 'copy email mail contact lien he',
        icon: 'copy',
        run: async () => {
          try {
            await navigator.clipboard.writeText(profileData.email);
          } catch {
            // ignore clipboard fallback
          }
          showToast(uiCopy.contact.copiedAction[lang], profileData.email);
        },
      },
      {
        id: 'action-toggle-lite',
        group: 'actions',
        label: liteMode
          ? lang === 'vi'
            ? 'Tắt 3D Lite Mode (Bật WebGL 60FPS)'
            : 'Disable 3D Lite Mode (Enable 60FPS WebGL)'
          : lang === 'vi'
            ? 'Bật 3D Lite Mode (Tiết kiệm GPU)'
            : 'Enable 3D Lite Mode (Save GPU)',
        keywords: '3d lite mode webgl performance gpu',
        icon: 'lite',
        run: () => toggleLiteMode(),
      },
      {
        id: 'action-toggle-lang',
        group: 'actions',
        label: lang === 'vi' ? 'Chuyển ngôn ngữ sang English (EN)' : 'Switch language to Tiếng Việt (VI)',
        keywords: 'language ngon ngu english vietnamese vi en',
        icon: 'lang',
        run: () => toggleLang(),
      },
      {
        id: 'action-guestbook',
        group: 'navigation',
        label: lang === 'vi' ? 'Bảng bình luận (Guestbook)' : 'Guestbook & Comments',
        subtitle: '#guestbook',
        keywords: 'comment guestbook binh luan',
        icon: 'nav',
        run: () => scrollToSection('guestbook'),
      },
      {
        id: 'action-github',
        group: 'actions',
        label: 'GitHub — haidang1603',
        subtitle: profileData.githubUrl,
        keywords: 'github code repo haidang1603',
        icon: 'link',
        run: () => window.open(profileData.githubUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'action-facebook',
        group: 'actions',
        label: 'Facebook — fb.com/hdang.1603',
        subtitle: 'https://www.facebook.com/hdang.1603',
        keywords: 'facebook fb hdang',
        icon: 'link',
        run: () => window.open('https://www.facebook.com/hdang.1603', '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'action-zalo',
        group: 'actions',
        label: `Zalo — ${profileData.zaloPhone}`,
        subtitle: 'https://zalo.me/0395095780',
        keywords: 'zalo chat message phone 0395095780',
        icon: 'link',
        run: () => window.open('https://zalo.me/0395095780', '_blank', 'noopener,noreferrer'),
      },
    ];

    return [...navCommands, ...projectCommands, ...actionCommands];
  }, [lang, liteMode, scrollToSection, setSelectedProject, showToast, toggleLang, toggleLiteMode]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q) ||
        (item.subtitle?.toLowerCase().includes(q) ?? false)
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, isCommandOpen]);

  useEffect(() => {
    if (isCommandOpen) {
      setQuery('');
      const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
      return () => window.clearTimeout(timer);
    }
  }, [isCommandOpen]);

  useEffect(() => {
    if (!isCommandOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setIsCommandOpen(false);
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length === 0 ? 0 : (prev + 1) % filtered.length));
        return;
      }
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length === 0 ? 0 : (prev - 1 + filtered.length) % filtered.length
        );
        return;
      }
      if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].run();
        setIsCommandOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [filtered, isCommandOpen, selectedIndex, setIsCommandOpen]);

  const renderIcon = (icon: CommandItem['icon']) => {
    switch (icon) {
      case 'nav':
        return <Compass className="h-4 w-4 text-sky-400" />;
      case 'project':
        return <FolderGit2 className="h-4 w-4 text-blue-400" />;
      case 'copy':
        return <Copy className="h-4 w-4 text-sky-400" />;
      case 'lite':
        return liteMode ? (
          <Sparkles className="h-4 w-4 text-sky-400" />
        ) : (
          <Cpu className="h-4 w-4 text-amber-400" />
        );
      case 'lang':
        return <Globe className="h-4 w-4 text-sky-300" />;
      case 'link':
        return <ExternalLink className="h-4 w-4 text-slate-300" />;
    }
  };

  return (
    <AnimatePresence>
      {isCommandOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={() => setIsCommandOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
          data-lenis-prevent
          className="fixed inset-0 z-[80] flex items-start justify-center bg-[#02040A]/82 px-4 pt-[12vh] backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="cyber-glass w-full max-w-xl overflow-hidden rounded-3xl border border-sky-400/25 shadow-[0_30px_90px_rgba(0,0,0,0.88)]"
          >
            <div className="flex items-center gap-3 border-b border-sky-400/15 px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-sky-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={uiCopy.commandPalette.placeholder[lang]}
                className="w-full bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setIsCommandOpen(false)}
                aria-label="Close Command Palette"
                className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[54vh] overflow-y-auto p-2" data-lenis-prevent>
              {filtered.length === 0 ? (
                <div className="px-4 py-10 text-center text-sm text-slate-400">
                  {uiCopy.commandPalette.empty[lang]}
                </div>
              ) : (
                <ul className="space-y-1">
                  {filtered.map((item, idx) => {
                    const active = idx === selectedIndex;
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onMouseEnter={() => setSelectedIndex(idx)}
                          onClick={() => {
                            item.run();
                            setIsCommandOpen(false);
                          }}
                          className={`flex w-full items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-left transition-colors ${
                            active
                              ? 'border border-sky-400/35 bg-sky-400/12 text-white'
                              : 'border border-transparent text-slate-300 hover:bg-white/[0.04]'
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-sky-400/20 bg-[#040814]">
                              {renderIcon(item.icon)}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate text-sm font-medium">{item.label}</p>
                              {item.subtitle && (
                                <p className="truncate text-xs text-slate-400">{item.subtitle}</p>
                              )}
                            </div>
                          </div>
                          <div className="flex shrink-0 items-center gap-2">
                            <span className="hidden rounded-full border border-sky-400/20 px-2 py-0.5 font-mono text-[10px] text-slate-400 sm:inline">
                              {uiCopy.commandPalette.groups[item.group][lang]}
                            </span>
                            <ArrowRight
                              className={`h-3.5 w-3.5 transition-transform ${
                                active ? 'translate-x-0.5 text-sky-300' : 'text-slate-600'
                              }`}
                            />
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-sky-400/15 bg-white/[0.02] px-4 py-2.5 font-mono text-[11px] text-slate-500">
              <div className="flex items-center gap-3">
                <span>↑↓ {lang === 'vi' ? 'chọn' : 'navigate'}</span>
                <span>↵ {lang === 'vi' ? 'thực thi' : 'select'}</span>
              </div>
              <span>ESC {lang === 'vi' ? 'đóng' : 'close'}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
