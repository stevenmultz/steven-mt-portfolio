'use client';

import { useEffect } from 'react';
import type { ReactNode } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { BREAKPOINTS } from '@/constants/breakpoints';

/**
 * Manages Lenis smooth scroll for desktop.
 *
 * MOBILE STRATEGY: Lenis is completely disabled on mobile.
 * Lenis intercepts touch events and moves scroll position via JS (rAF/scrollTo).
 * iOS Safari & Android Chrome detect address bar auto-hide ONLY from native
 * touch gesture velocity  not from JS-driven scroll position.
 * With Lenis on mobile, the address bar never auto-hides and momentum scroll is lost.
 * Native iOS scroll already has momentum & rubber-band  Lenis adds no value there.
 *
 * Uses window.matchMedia to detect mobile and disable Lenis.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    // MOBILE PERFORMANCE FIX: Disable Lenis entirely on mobile to restore native scrolling.
    // Uses window.matchMedia here (not useIsMobile hook) because this runs imperatively
    // inside useEffect — outside the React render cycle where hooks cannot be called.
    const isMobile = window.matchMedia(`(max-width: ${BREAKPOINTS.MOBILE_CSS}px)`).matches;
    if (isMobile) return;

    // Enable Lenis smooth scroll for desktop only
    // Desktop-only Lenis config — mobile sudah return lebih awal di atas.
    const lenis = new Lenis({
      duration: 1.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.8,
    });

    const rafCallback = (time: number) => lenis.raf(time * 1000);

    lenis.on('scroll', ScrollTrigger.update);
    lenis.scrollTo(0, { immediate: true });
    gsap.ticker.lagSmoothing(0);
    gsap.ticker.add(rafCallback);

    return () => {
      gsap.ticker.remove(rafCallback);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
