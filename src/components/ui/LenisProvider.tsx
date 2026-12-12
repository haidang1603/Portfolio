import { useEffect, type ReactNode } from 'react';
import Lenis from 'lenis';
import { usePortfolio } from '../../context/PortfolioContext';

export function LenisProvider({ children }: { children: ReactNode }) {
  const { lenisRef, prefersReducedMotion, isCommandOpen, selectedProject } = usePortfolio();

  useEffect(() => {
    if (prefersReducedMotion) {
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [lenisRef, prefersReducedMotion]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    if (isCommandOpen || selectedProject) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [isCommandOpen, lenisRef, selectedProject]);

  return <>{children}</>;
}
