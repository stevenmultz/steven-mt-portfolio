'use client';

import React, { useRef, useState, useCallback, useMemo } from 'react';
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
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  // Extract clean domain for the address bar
  const domain = useMemo(() => {
    try {
      const parsed = new URL(link);
      return parsed.hostname.replace(/^www\./, '');
    } catch {
      return title.toLowerCase().replace(/\s+/g, '') + '.com';
    }
  }, [link, title]);

  // Subtle interactive 3D perspective tilt
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (isMobile || !cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Gentle tilt angle (-5 to +5 degrees)
      const rotX = -((y - centerY) / centerY) * 5;
      const rotY = ((x - centerX) / centerX) * 5;

      setRotate({ x: rotX, y: rotY });
    },
    [isMobile]
  );

  const handleMouseLeave = useCallback(() => {
    setRotate({ x: 0, y: 0 });
    setIsHovered(false);
  }, []);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '800px' }}
      className="w-full max-w-[240px] sm:max-w-[270px] md:max-w-[290px] mr-auto ml-0 md:ml-auto md:mr-0 py-1"
    >
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${title} live website`}
        className="group block relative w-full rounded-none overflow-hidden bg-[#111113] border border-white/15 transition-all duration-300 ease-out shadow-xl shadow-black/80 hover:border-white/40 hover:shadow-[0_12px_28px_-8px_rgba(255,255,255,0.12)] cursor-pointer"
        style={{
          transform: isMobile
            ? 'none'
            : `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
          transformStyle: 'preserve-3d',
          transition: isHovered
            ? 'transform 0.1s ease-out, border-color 0.3s ease, box-shadow 0.3s ease'
            : 'transform 0.4s ease-out, border-color 0.3s ease, box-shadow 0.3s ease',
        }}
      >
        {/* Monochrome Browser Chrome Header (B&W Minimalist, Sharp Corners) */}
        <div className="w-full h-6 px-2.5 bg-[#18181b] border-b border-white/10 flex items-center justify-between gap-1.5 select-none rounded-none">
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

        {/* Browser Content / Website Preview (Exact 900:411 aspect ratio, fully visible, non-cropped, B&W, Sharp, No Zoom) */}
        <div className="relative w-full aspect-[900/411] overflow-hidden bg-black rounded-none">
          <Image
            src={thumbnail}
            alt={`${title} Preview`}
            fill
            sizes="(max-width: 768px) 100vw, 290px"
            className="object-contain w-full h-full grayscale brightness-75 opacity-85 group-hover:grayscale-0 group-hover:brightness-100 group-hover:opacity-100 transition-all duration-500 ease-out"
            priority={false}
          />

          {/* Simple Visit Site Button on Hover (Thin transparent glass tint) */}
          <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center pointer-events-none rounded-none">
            <span
              className="px-3.5 py-1.5 bg-black/25 backdrop-blur-sm text-white font-switzer text-[9px] sm:text-[10px] font-bold uppercase tracking-widest shadow-lg border border-white/35 flex items-center gap-1.5 rounded-none"
              style={{ fontFamily: 'var(--font-switzer)', fontWeight: 700 }}
            >
              <span>Visit Site</span>
              <svg
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="7" y1="17" x2="17" y2="7" />
                <polyline points="7 7 17 7 17 17" />
              </svg>
            </span>
          </div>
        </div>
      </a>
    </div>
  );
}
