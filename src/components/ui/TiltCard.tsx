import { useCallback, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { usePortfolio } from '../../context/PortfolioContext';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  preserve3d?: boolean;
  cursorLabel?: string;
  onClick?: () => void;
}

export function TiltCard({
  children,
  className = '',
  maxTilt = 6,
  preserve3d = false,
  cursorLabel,
  onClick,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const { prefersReducedMotion, isMobile } = usePortfolio();
  const [tiltStyle, setTiltStyle] = useState<{
    rx: number;
    ry: number;
    gx: number;
    gy: number;
    hovered: boolean;
  }>({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });

  const tiltDisabled = prefersReducedMotion || isMobile;

  const handleMouseMove = useCallback(
    (e: MouseEvent<HTMLDivElement>) => {
      const el = cardRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      el.style.setProperty('--mouse-x', `${(px * 100).toFixed(2)}%`);
      el.style.setProperty('--mouse-y', `${(py * 100).toFixed(2)}%`);

      if (tiltDisabled) return;

      const ry = (px - 0.5) * (maxTilt * 2);
      const rx = (0.5 - py) * (maxTilt * 2);

      setTiltStyle({
        rx,
        ry,
        gx: px * 100,
        gy: py * 100,
        hovered: true,
      });
    },
    [maxTilt, tiltDisabled]
  );

  const handleMouseLeave = useCallback(() => {
    setTiltStyle({ rx: 0, ry: 0, gx: 50, gy: 50, hovered: false });
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      data-cursor={cursorLabel}
      style={{
        transform: tiltDisabled
          ? undefined
          : `perspective(1100px) rotateX(${tiltStyle.rx.toFixed(2)}deg) rotateY(${tiltStyle.ry.toFixed(2)}deg) scale3d(${tiltStyle.hovered ? 1.01 : 1}, ${tiltStyle.hovered ? 1.01 : 1}, 1)`,
        transformStyle: preserve3d ? 'preserve-3d' : undefined,
        transition: tiltStyle.hovered
          ? 'transform 0.14s cubic-bezier(0.22, 1, 0.36, 1)'
          : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`cyber-glass spotlight-card relative rounded-3xl ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-3xl transition-opacity duration-300"
        style={{
          opacity: tiltStyle.hovered && !tiltDisabled ? 1 : 0,
          background: `radial-gradient(360px circle at ${tiltStyle.gx}% ${tiltStyle.gy}%, rgba(56, 189, 248, 0.11), rgba(59, 130, 246, 0.05) 45%, transparent 72%)`,
        }}
      />
      {children}
    </div>
  );
}
