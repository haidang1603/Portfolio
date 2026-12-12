import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Heart, ImagePlus, Send, Trash2 } from 'lucide-react';
import { initialGuestbookComments, profileData, uiCopy } from '../data/portfolioData';
import { usePortfolio } from '../context/PortfolioContext';
import type { GuestbookComment } from '../types/portfolio';

const COMMENTS_STORAGE_KEY = 'lehaidang-blue-guestbook-v1';

export function GuestbookFooter() {
  const { lang, showToast, scrollToSection } = usePortfolio();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [comments, setComments] = useState<GuestbookComment[]>(() => {
    if (typeof window === 'undefined') return initialGuestbookComments;
    try {
      const saved = window.localStorage.getItem(COMMENTS_STORAGE_KEY);
      if (!saved) return initialGuestbookComments;
      const parsed = JSON.parse(saved) as GuestbookComment[];
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : initialGuestbookComments;
    } catch {
      return initialGuestbookComments;
    }
  });

  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const [touched, setTouched] = useState({ name: false, message: false });
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(COMMENTS_STORAGE_KEY, JSON.stringify(comments));
    } catch {
      // Ignore storage quota errors
    }
  }, [comments]);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const errors = {
    name: name.trim().length < 2 ? uiCopy.guestbook.errors.name[lang] : '',
    message: message.trim().length < 4 ? uiCopy.guestbook.errors.message[lang] : '',
  };

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1_500_000) {
      showToast(lang === 'vi' ? 'Ảnh quá lớn (>1.5MB)' : 'Image too large (>1.5MB)');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, message: true });
    if (errors.name || errors.message) return;

    const trimmedName = name.trim();
    const initials = trimmedName
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('');

    const now = new Date();
    const formattedDate = `${String(now.getDate()).padStart(2, '0')}/${String(
      now.getMonth() + 1
    ).padStart(2, '0')}/${now.getFullYear()}`;

    const newComment: GuestbookComment = {
      id: `cmt-${Date.now()}`,
      name: trimmedName,
      message: message.trim(),
      avatarType: photoDataUrl ? 'image' : 'initial',
      avatarValue: photoDataUrl ?? (initials || 'U'),
      createdAt: formattedDate,
      likes: 1,
    };

    setComments((prev) => [newComment, ...prev]);
    setName('');
    setMessage('');
    setPhotoDataUrl(null);
    setTouched({ name: false, message: false });
    if (fileInputRef.current) fileInputRef.current.value = '';
    showToast(uiCopy.guestbook.postedToast[lang], trimmedName);
  };

  const handleLikeComment = (id: string) => {
    setComments((prev) =>
      prev.map((item) => (item.id === id ? { ...item, likes: item.likes + 1 } : item))
    );
  };

  const currentInitial =
    name.trim().length > 0
      ? name
          .trim()
          .split(/\s+/)
          .slice(0, 2)
          .map((p) => p[0]?.toUpperCase() ?? '')
          .join('')
      : 'HĐ';

  return (
    <section id="guestbook" className="relative pt-14 pb-12 sm:pt-20 sm:pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.45 }}
        >
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
            {uiCopy.guestbook.titleFirst[lang]}{' '}
            <span className="text-sky-400">{uiCopy.guestbook.titleSecond[lang]}</span>
          </h2>
          <p className="mt-2 text-sm text-slate-400 sm:text-base">
            {uiCopy.guestbook.subtitle[lang]}
          </p>
        </motion.div>

        <div className="cyber-glass mt-8 grid gap-6 rounded-[2rem] border border-sky-400/20 p-5 sm:p-7 lg:grid-cols-12">
          <div className="rounded-2xl border border-sky-400/15 bg-[#040814]/75 p-5 lg:col-span-5">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-sky-400">
              {uiCopy.guestbook.formHeader[lang]}
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-4 space-y-4">
              <div>
                <label
                  htmlFor="guestbook-name"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  {uiCopy.guestbook.nameLabel[lang]}
                </label>
                <input
                  id="guestbook-name"
                  type="text"
                  maxLength={60}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onBlur={() => setTouched((prev) => ({ ...prev, name: true }))}
                  placeholder={uiCopy.guestbook.namePlaceholder[lang]}
                  className={`w-full rounded-xl border bg-[#071124] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors ${
                    touched.name && errors.name
                      ? 'border-rose-400/70'
                      : 'border-sky-400/20 focus:border-sky-400'
                  }`}
                />
                {touched.name && errors.name && (
                  <p className="mt-1 text-xs text-rose-300">{errors.name}</p>
                )}
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label
                    htmlFor="guestbook-comment"
                    className="text-xs font-medium text-slate-300"
                  >
                    {uiCopy.guestbook.commentLabel[lang]}
                  </label>
                  <span className="font-mono text-[11px] text-slate-500">
                    {message.length}/500
                  </span>
                </div>
                <textarea
                  id="guestbook-comment"
                  rows={4}
                  maxLength={500}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onBlur={() => setTouched((prev) => ({ ...prev, message: true }))}
                  placeholder={uiCopy.guestbook.commentPlaceholder[lang]}
                  className={`w-full resize-none rounded-xl border bg-[#071124] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none transition-colors ${
                    touched.message && errors.message
                      ? 'border-rose-400/70'
                      : 'border-sky-400/20 focus:border-sky-400'
                  }`}
                />
                {touched.message && errors.message && (
                  <p className="mt-1 text-xs text-rose-300">{errors.message}</p>
                )}
              </div>

              <div className="rounded-xl border border-sky-400/15 bg-[#071124] p-3">
                <div className="flex items-center gap-3">
                  {photoDataUrl ? (
                    <img
                      src={photoDataUrl}
                      alt="Selected avatar"
                      className="h-11 w-11 shrink-0 rounded-full border border-sky-400/50 object-cover"
                    />
                  ) : (
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-sky-400/40 bg-sky-400/15 font-mono text-xs font-bold text-sky-300">
                      {currentInitial}
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-slate-200">
                      {uiCopy.guestbook.avatarLabel[lang]}{' '}
                      <span className="text-slate-500">{uiCopy.guestbook.avatarOptional[lang]}</span>
                    </p>
                    <div className="mt-1.5 flex items-center gap-2">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoChange}
                        className="hidden"
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/25 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-slate-200 transition-colors hover:border-sky-400 hover:text-sky-300"
                      >
                        <ImagePlus className="h-3.5 w-3.5" />
                        <span>{uiCopy.guestbook.pickPhoto[lang]}</span>
                      </button>
                      {photoDataUrl && (
                        <button
                          type="button"
                          onClick={() => {
                            setPhotoDataUrl(null);
                            if (fileInputRef.current) fileInputRef.current.value = '';
                          }}
                          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] text-rose-300 hover:bg-rose-400/10"
                        >
                          <Trash2 className="h-3 w-3" />
                          <span>{uiCopy.guestbook.removePhoto[lang]}</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-400 to-blue-500 px-5 py-3 text-sm font-bold text-[#040814] shadow-[0_0_24px_rgba(56,189,248,0.3)] transition-all hover:scale-[1.01] hover:brightness-110"
              >
                <Send className="h-4 w-4" />
                <span>{uiCopy.guestbook.submit[lang]}</span>
              </button>
            </form>
          </div>

          <div className="flex flex-col rounded-2xl border border-sky-400/15 bg-[#040814]/75 p-5 lg:col-span-7">
            <div className="flex items-center justify-between">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-sky-400">
                {uiCopy.guestbook.listHeader[lang]} ({comments.length})
              </p>
              <span className="font-mono text-[11px] text-slate-500">LIVE BOARD</span>
            </div>

            <div className="mt-4 max-h-[380px] space-y-3 overflow-y-auto pr-1" data-lenis-prevent>
              <AnimatePresence initial={false}>
                {comments.map((comment) => (
                  <motion.div
                    key={comment.id}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24 }}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-sky-400/15 bg-[#081124]/90 p-4 transition-colors hover:border-sky-400/35"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      {comment.avatarType === 'image' ? (
                        <img
                          src={comment.avatarValue}
                          alt={comment.name}
                          className="h-9 w-9 shrink-0 rounded-full border border-sky-400/40 object-cover"
                        />
                      ) : (
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-sky-400/35 bg-sky-400/12 font-mono text-xs font-bold text-sky-300">
                          {comment.avatarValue}
                        </span>
                      )}

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-sm font-semibold text-white">{comment.name}</p>
                          <span className="font-mono text-[10px] text-slate-500">
                            {comment.createdAt}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-300 sm:text-sm">
                          {comment.message}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleLikeComment(comment.id)}
                      aria-label={`Like comment from ${comment.name}`}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full border border-sky-400/20 bg-[#040814] px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors hover:border-sky-400 hover:text-sky-300"
                    >
                      <Heart className="h-3 w-3 text-sky-400" />
                      <span>{comment.likes}</span>
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <footer className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-sky-400/15 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/30 bg-[#08152C] font-mono text-[11px] font-bold text-sky-400">
              &lt;/&gt;
            </span>
            <div>
              <p className="font-display text-sm font-bold text-white">
                {profileData.brandFirst}
                <span className="text-sky-400">{profileData.brandSecond}</span>
              </p>
              <p className="text-[11px] text-slate-500">{uiCopy.footer.tagline[lang]}</p>
            </div>
          </div>

          <p className="text-xs text-slate-500">
            © 2026 {profileData.fullName}. All rights reserved.
          </p>
        </footer>
      </div>

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.2 }}
            onClick={() => scrollToSection('home')}
            aria-label={uiCopy.footer.backToTop[lang]}
            className="fixed right-5 bottom-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-500 text-[#040814] shadow-[0_0_24px_rgba(56,189,248,0.45)] transition-transform hover:scale-110 sm:right-7 sm:bottom-7"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </section>
  );
}
