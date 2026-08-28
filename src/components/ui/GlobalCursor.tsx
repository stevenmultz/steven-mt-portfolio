'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useIsMobile } from '@/hooks/useIsMobile';
import { BREAKPOINTS } from '@/constants/breakpoints';

export default function GlobalCursor() {
  const containerRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  // Match BREAKPOINTS.MOBILE_CSS since the container is hidden via `hidden md:block` (768px)
  const isMobile = useIsMobile(BREAKPOINTS.MOBILE_CSS);

  useEffect(() => {
    if (isMobile) return;

    const container = containerRef.current;
    if (!container) return;

    const ghosts = gsap.utils.toArray('.global-cursor-ghost') as Element[];

    // Position offset to align the SVG arrow tip with the actual cursor tip
    gsap.set(ghosts, { xPercent: -20, yPercent: -20, opacity: 0 });

    // Tracking functions with increasing durations for the echo effect
    const xTos = ghosts.map((g, i) => gsap.quickTo(g, 'x', { duration: 0.15 + i * 0.15, ease: 'power3.out' }));
    const yTos = ghosts.map((g, i) => gsap.quickTo(g, 'y', { duration: 0.15 + i * 0.15, ease: 'power3.out' }));

    let ticking = false;
    let currentlyShowing = false;

    const showGhosts = () => {
      if (!currentlyShowing) {
        currentlyShowing = true;
        ghosts.forEach((g, i) => gsap.to(g, { opacity: 0.5 - (i * 0.15), duration: 0.2, overwrite: 'auto' }));
      }
    };

    const hideGhosts = () => {
      if (currentlyShowing) {
        currentlyShowing = false;
        gsap.to(ghosts, { opacity: 0, duration: 0.4, overwrite: 'auto' });
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isHoveringCard = !!target.closest('.sticky-card');
      const isLoadingScreen = !!target.closest('#landing-experience');

      if (isHoveringCard || isLoadingScreen) {
        hideGhosts();
      } else {
        showGhosts();
      }

      if (timeoutRef.current) clearTimeout(timeoutRef.current);

      if (!isHoveringCard && !isLoadingScreen) {
        timeoutRef.current = setTimeout(() => {
          hideGhosts();
        }, 150);
      }

      if (!ticking) {
        requestAnimationFrame(() => {
          xTos.forEach(fn => fn(e.clientX));
          yTos.forEach(fn => fn(e.clientY));
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('mousemove', onMouseMove);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [isMobile]);

  return (
    <div ref={containerRef} className="pointer-events-none fixed top-0 left-0 w-full h-full z-[99999] hidden md:block mix-blend-difference">
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="global-cursor-ghost absolute top-0 left-0 will-change-transform"
        >
          {/* Windows-style Pointer Cursor SVG */}
          <svg width="22" height="22" viewBox="0 0 32 32" fill="white" stroke="black" strokeWidth="1" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg" style={{ filter: 'drop-shadow(0px 2px 4px rgba(0,0,0,0.5))' }}>
            <path d="M 6.4,2.5 6.4,26.2 12.1,20.5 17.5,31.4 22.1,29.1 16.7,18.1 23.5,18.1 Z" />
          </svg>
        </div>
      ))}
    </div>
  );
}
