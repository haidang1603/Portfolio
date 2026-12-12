import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type Lenis from 'lenis';
import { useIsMobile, usePrefersReducedMotion } from '../hooks/useMediaQuery';
import type { Language, ProjectItem, ToastMessage } from '../types/portfolio';

interface PortfolioContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  liteMode: boolean;
  setLiteMode: (value: boolean) => void;
  toggleLiteMode: () => void;
  prefersReducedMotion: boolean;
  isMobile: boolean;
  isCommandOpen: boolean;
  setIsCommandOpen: (open: boolean) => void;
  selectedProject: ProjectItem | null;
  setSelectedProject: (project: ProjectItem | null) => void;
  customCursorOverride: string | null;
  setCustomCursorOverride: (label: string | null) => void;
  toast: ToastMessage | null;
  showToast: (title: string, description?: string) => void;
  dismissToast: () => void;
  lenisRef: React.MutableRefObject<Lenis | null>;
  scrollToSection: (sectionId: string) => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

const LITE_STORAGE_KEY = 'haidang-portfolio-lite-mode';
const LANG_STORAGE_KEY = 'haidang-portfolio-lang';

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const isMobile = useIsMobile();
  const prefersReducedMotion = usePrefersReducedMotion();

  const [lang, setLangState] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'vi';
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'en' || saved === 'vi' ? saved : 'vi';
  });

  const [liteMode, setLiteModeState] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const saved = window.localStorage.getItem(LITE_STORAGE_KEY);
    if (saved === 'true') return true;
    if (saved === 'false') return false;
    return !detectWebGLSupport();
  });

  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [customCursorOverride, setCustomCursorOverride] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const lenisRef = useRef<Lenis | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const setLang = useCallback((nextLang: Language) => {
    setLangState(nextLang);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
      document.documentElement.lang = nextLang;
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'vi' ? 'en' : 'vi');
  }, [lang, setLang]);

  const setLiteMode = useCallback((value: boolean) => {
    setLiteModeState(value);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(LITE_STORAGE_KEY, String(value));
    }
  }, []);

  const showToast = useCallback((title: string, description?: string) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    const id = Date.now();
    setToast({ id, title, description });
    toastTimerRef.current = window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 3200);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast(null);
  }, []);

  const toggleLiteMode = useCallback(() => {
    const next = !liteMode;
    setLiteMode(next);
    showToast(
      next
        ? lang === 'vi'
          ? 'Đã bật 3D Lite Mode'
          : '3D Lite Mode Enabled'
        : lang === 'vi'
          ? 'Đã bật chế độ 3D WebGL 60FPS'
          : '60FPS 3D WebGL Enabled',
      next
        ? lang === 'vi'
          ? 'Giảm tải GPU và tối ưu pin cho thiết bị.'
          : 'GPU shaders paused for battery efficiency.'
        : lang === 'vi'
          ? 'Đã kích hoạt lại thẻ ID 3D tương tác.'
          : 'Interactive 3D Lanyard card restored.'
    );
  }, [lang, liteMode, setLiteMode, showToast]);

  const scrollToSection = useCallback(
    (sectionId: string) => {
      const target = document.getElementById(sectionId);
      if (!target) return;

      if (lenisRef.current && !prefersReducedMotion) {
        lenisRef.current.scrollTo(target, {
          offset: sectionId === 'home' ? 0 : -72,
          duration: 1.05,
        });
      } else {
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    },
    [prefersReducedMotion]
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        liteMode,
        setLiteMode,
        toggleLiteMode,
        prefersReducedMotion,
        isMobile,
        isCommandOpen,
        setIsCommandOpen,
        selectedProject,
        setSelectedProject,
        customCursorOverride,
        setCustomCursorOverride,
        toast,
        showToast,
        dismissToast,
        lenisRef,
        scrollToSection,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used inside PortfolioProvider');
  }
  return ctx;
}
