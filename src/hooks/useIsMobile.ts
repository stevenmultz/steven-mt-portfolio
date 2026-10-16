'use client';

import { useSyncExternalStore } from 'react';
import { BREAKPOINTS, isMobileNow } from '@/constants/breakpoints';

const listeners = new Set<() => void>();

let resizeTimer: ReturnType<typeof setTimeout> | null = null;
function notifyListeners() {
  if (resizeTimer) clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    listeners.forEach((listener) => listener());
  }, 100);
}

let mediaQuery: MediaQueryList | null = null;

function subscribe(callback: () => void) {
  if (listeners.size === 0 && typeof window !== 'undefined') {
    window.addEventListener('resize', notifyListeners, { passive: true });
    mediaQuery = window.matchMedia('(hover: none) and (pointer: coarse)');
    mediaQuery.addEventListener('change', notifyListeners);
  }
  listeners.add(callback);

  return () => {
    listeners.delete(callback);
    if (listeners.size === 0 && typeof window !== 'undefined') {
      window.removeEventListener('resize', notifyListeners);
      if (mediaQuery) {
        mediaQuery.removeEventListener('change', notifyListeners);
        mediaQuery = null;
      }
      if (resizeTimer) clearTimeout(resizeTimer);
    }
  };
}

/**
 * Centralized, high-performance mobile detection hook.
 * Uses useSyncExternalStore for tear-free, hydration-safe responsive state.
 */
export function useIsMobile(breakpoint: number = BREAKPOINTS.MOBILE_CSS): boolean {
  return useSyncExternalStore(
    subscribe,
    () => isMobileNow(breakpoint),
    () => false
  );
}
