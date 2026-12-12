import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';
import { useIsDesktopPointer } from '../../hooks/useMediaQuery';

export function CustomCursor() {
  const isDesktopPointer = useIsDesktopPointer();
  const { prefersReducedMotion } = usePortfolio();
  const enabled = isDesktopPointer && !prefersReducedMotion;

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springX = useSpring(cursorX, { stiffness: 360, damping: 32, mass: 0.45 });
  const springY = useSpring(cursorY, { stiffness: 360, damping: 32, mass: 0.45 });

  const [visible, setVisible] = useState(false);
  const [domCursorLabel, setDomCursorLabel] = useState<string | null>(null);
  const [overrideLabel, setOverrideLabel] = useState<string | null>(null);
  const [isPointerHover, setIsPointerHover] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (event: MouseEvent) => {
      cursorX.set(event.clientX);
      cursorY.set(event.clientY);
      setVisible(true);
    };

    const onOver = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const labelTarget = target.closest<HTMLElement>('[data-cursor]');
      if (labelTarget) {
        const label = labelTarget.getAttribute('data-cursor');
        setDomCursorLabel(label && label.trim().length > 0 ? label : null);
        setIsPointerHover(true);
        return;
      }

      const interactive = target.closest('a, button, input, textarea, select, [role="button"]');
      setDomCursorLabel(null);
      setIsPointerHover(Boolean(interactive));
    };

    const onCustomCursor = (event: Event) => {
      const custom = event as CustomEvent<string | null>;
      setOverrideLabel(custom.detail ?? null);
    };

    const onClearOverride = () => {
      setOverrideLabel(null);
    };

    const onLeave = () => {
      setVisible(false);
      setOverrideLabel(null);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver, { passive: true });
    window.addEventListener('portfolio-cursor', onCustomCursor);
    window.addEventListener('pointerup', onClearOverride);
    window.addEventListener('blur', onClearOverride);
    document.documentElement.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      window.removeEventListener('portfolio-cursor', onCustomCursor);
      window.removeEventListener('pointerup', onClearOverride);
      window.removeEventListener('blur', onClearOverride);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, [cursorX, cursorY, enabled]);

  if (!enabled || !visible) return null;

  const activeLabel = overrideLabel || domCursorLabel;
  const hasLabel = Boolean(activeLabel);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      <motion.div
        style={{ x: springX, y: springY }}
        animate={{
          width: hasLabel ? 'auto' : isPointerHover ? 48 : 32,
          height: hasLabel ? 34 : isPointerHover ? 48 : 32,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full border backdrop-blur-md transition-colors duration-200 ${
          hasLabel
            ? 'border-sky-400/65 bg-[#081124]/92 px-3.5 shadow-[0_0_24px_rgba(56,189,248,0.32)]'
            : isPointerHover
              ? 'border-sky-400/60 bg-sky-400/12 shadow-[0_0_22px_rgba(56,189,248,0.24)]'
              : 'border-sky-400/30 bg-sky-400/[0.03]'
        }`}
      >
        {hasLabel ? (
          <span className="whitespace-nowrap font-mono text-[11px] font-medium tracking-wide text-sky-300">
            {activeLabel}
          </span>
        ) : (
          <span className="h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_10px_#38BDF8]" />
        )}
      </motion.div>
    </div>
  );
}
