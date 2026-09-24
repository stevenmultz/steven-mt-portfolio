'use client';

import { useState, useEffect } from 'react';
import { BREAKPOINTS } from '@/constants/breakpoints';

function detectMobile(breakpoint: number): boolean {
  const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  const isSmallScreen = window.innerWidth <= breakpoint;
  return isTouch || isSmallScreen;
}

/**
 * Centralized mobile detection hook � single implementation for the entire codebase.
 *
 * Detects mobile using BOTH pointer capability (touch) AND screen width,
 * matching the logic previously duplicated across SmoothScroll, WorksSection,
 * HorseSculptureAscii, and GlobalCursor.
 *
 * Debounces resize events (300ms) to avoid spam from iOS address bar show/hide.
 *
 * @param breakpoint - Width threshold in px.
 *   - BREAKPOINTS.TABLET (991, default) � for feature-gating: Lenis, hover effects, 3D scroll animations
 *   - BREAKPOINTS.MOBILE_CSS (768) � to match Tailwind `md:` breakpoint
 */
export function useIsMobile(breakpoint: number = BREAKPOINTS.MOBILE_CSS): boolean {
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    // Defer initial detection to avoid calling setState synchronously in the effect body.
    // The 0ms timer schedules it as a macrotask, just after the effect runs.
    const initTimer = setTimeout(() => setIsMobile(detectMobile(breakpoint)), 0);

    let timer: ReturnType<typeof setTimeout>;
    const handleResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => setIsMobile(detectMobile(breakpoint)), 300);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timer);
      clearTimeout(initTimer);
    };
  }, [breakpoint]);

  return isMobile;
}
