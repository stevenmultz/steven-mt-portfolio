'use client';

import { useState, useEffect } from 'react';
import { BREAKPOINTS, isMobileNow } from '@/constants/breakpoints';

/**
 * Specifically for components wrapped in `dynamic(..., { ssr: false })` (like WebGL Canvas).
 * Bypasses hydration initial state matching, preventing double renders and phantom WebGL contexts.
 */
export function useClientIsMobile(breakpoint: number = BREAKPOINTS.MOBILE_CSS): boolean {
  // Initialize synchronously with the correct window state (bypassing the false default)
  const [isMobile, setIsMobile] = useState<boolean>(() => isMobileNow(breakpoint));

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const handleResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => setIsMobile(isMobileNow(breakpoint)), 300);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timer);
    };
  }, [breakpoint]);

  return isMobile;
}
