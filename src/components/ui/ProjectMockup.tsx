import { useState } from 'react';
import type { MockupVariant } from '../../types/portfolio';

interface ProjectMockupProps {
  variant: MockupVariant;
  accentColor: string;
  secondaryColor: string;
  title: string;
  previewImage?: string;
  className?: string;
}

export function ProjectMockup({
  variant,
  accentColor,
  secondaryColor,
  title,
  previewImage,
  className = '',
}: ProjectMockupProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (previewImage && !imgFailed) {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl border border-sky-400/25 bg-[#050C1C] ${className}`}
      >
        <img
          src={previewImage}
          alt={`${title} preview`}
          onError={() => setImgFailed(true)}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#040814]/80 to-transparent"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-sky-400/20 bg-[#050C1C] ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full opacity-35 blur-3xl"
        style={{ background: accentColor }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 h-36 w-36 rounded-full opacity-25 blur-3xl"
        style={{ background: secondaryColor }}
      />

      <svg
        viewBox="0 0 480 280"
        className="relative z-10 h-full w-full"
        role="img"
        aria-label={`${title} interface preview`}
      >
        <defs>
          <linearGradient id={`grad-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.9" />
            <stop offset="100%" stopColor={secondaryColor} stopOpacity="0.75" />
          </linearGradient>
        </defs>
        <rect
          x="14"
          y="14"
          width="452"
          height="252"
          rx="16"
          fill="#071124"
          fillOpacity="0.9"
          stroke="rgba(56,189,248,0.2)"
        />
        <rect x="44" y="54" width="392" height="32" rx="10" fill={`url(#grad-${variant})`} fillOpacity="0.22" />
        <rect x="44" y="106" width="240" height="128" rx="12" fill="rgba(255,255,255,0.04)" stroke="rgba(56,189,248,0.16)" />
        <rect x="300" y="106" width="136" height="128" rx="12" fill="rgba(56,189,248,0.08)" stroke="rgba(56,189,248,0.24)" />
      </svg>
    </div>
  );
}
