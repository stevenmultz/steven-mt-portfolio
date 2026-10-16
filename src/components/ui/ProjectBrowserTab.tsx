'use client';

import React, { useRef, useCallback, useMemo, useEffect } from 'react';
import Image from 'next/image';

interface ProjectBrowserTabProps {
  thumbnail: string;
  link: string;
  title: string;
  isMobile?: boolean;
}

export default function ProjectBrowserTab({
  thumbnail,
  link,
  title,
  isMobile = false,
}: ProjectBrowserTabProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const rafRef = useRef<number | null>(null);

  // Extract clean domain for the address bar
  const domain = useMemo(() => {
    try {
      const parsed = new URL(link);
      return parsed.hostname.replace(/^www\./, '');
    } catch {
      return title.toLowerCase().replace(/\s+/g, '') + '.com';
    }
  }, [link, title]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  // Zero-rerender 3D perspective tilt via direct DOM manipulation in rAF
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (isMobile || !cardRef.current || !linkRef.current) return;
      const clientX = e.clientX;
      const clientY = e.clientY;

      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }

      rafRef.current = requestAnimationFrame(() => {
        if (!cardRef.current || !linkRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = clientX - rect.left;
        const y = clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotX = -((y - centerY) / centerY) * 5;
        const rotY = ((x - centerX) / centerX) * 5;

        linkRef.current.style.transition =
          'transform 0.1s ease-out, border-color 0.3s ease, box-shadow 0.3s ease';
        linkRef.current.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
        rafRef.current = null;
      });
    },
    [isMobile]
  );

  const handleMouseLeave = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (!linkRef.current) return;
    linkRef.current.style.transition =
      'transform 0.4s ease-out, border-color 0.3s ease, box-shadow 0.3s ease';
    linkRef.current.style.transform = 'none';
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '800px' }}
      className="w-full max-w-[240px] sm:max-w-[270px] md:max-w-[290px] mr-auto ml-0 md:ml-auto md:mr-0 py-1"
    >
      <a
        ref={linkRef}
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${title} live website`}
        className="group block relative w-full rounded-none overflow-hidden bg-[var(--color-bg)] border border-white/15 transition-all duration-300 ease-out shadow-xl shadow-black/80 hover:border-white/40 hover:shadow-[0_12px_28px_-8px_rgba(255,255,255,0.12)] cursor-pointer"
        style={{
          transform: 'none',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Monochrome Browser Chrome Header (B&W Minimalist, Sharp Corners) */}
        <div className="w-full h-6 px-2.5 bg-white/[0.04] border-b border-white/10 flex items-center justify-between gap-1.5 select-none rounded-none">
          {/* Monochrome Square Window Markers (Zero border radius) */}
          <div className="flex items-center gap-1 shrink-0">
            <span className="w-1.5 h-1.5 rounded-none bg-white/35 group-hover:bg-white/65 transition-colors" />
            <span className="w-1.5 h-1.5 rounded-none bg-white/25 group-hover:bg-white/50 transition-colors" />
            <span className="w-1.5 h-1.5 rounded-none bg-white/15 group-hover:bg-white/35 transition-colors" />
          </div>

          {/* Minimalist Monochrome URL Bar (Sharp, Switzer font) */}
          <div className="flex-1 max-w-[130px] sm:max-w-[160px] h-3.5 px-2 rounded-none bg-black/60 border border-white/10 flex items-center justify-center gap-1 text-white/50 group-hover:text-white/80 transition-colors">
            <svg
              width="8"
              height="8"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="opacity-50 shrink-0"
            >
              <rect x="3" y="11" width="18" height="11" rx="0" ry="0" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <span className="text-[8px] sm:text-[9px] font-switzer uppercase tracking-wider truncate leading-none">
              {domain}
            </span>
          </div>

          {/* External Link Indicator */}
          <div className="w-6 flex justify-end shrink-0">
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-white/40 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
            >
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </div>
        </div>

        {/* Browser Content / Website Preview */}
        <div className="relative w-full aspect-[900/411] overflow-hidden bg-black rounded-none">
          <Image
            src={thumbnail}
            alt={`${title} Preview`}
            fill
            sizes="(max-width: 768px) 100vw, 290px"
            className="object-contain w-full h-full grayscale brightness-75 opacity-85 group-hover:grayscale-0 group-hover:brightness-100 group-hover:opacity-100 transition-all duration-500 ease-out"
            priority={false}
          />
        </div>
      </a>
    </div>
  );
}
