'use client';

import { useEffect } from 'react';
import type { ReactNode } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { BREAKPOINTS, isMobileNow } from '@/constants/breakpoints';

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
    // MOBILE PERFORMANCE FIX: Disable Lenis entirely on mobile to restore native scrolling.
    const isMobile = isMobileNow(BREAKPOINTS.MOBILE_CSS);
    if (isMobile) {
      // Ensure page starts at top on mobile (Lenis handles this on desktop via scrollTo(0))
      window.scrollTo(0, 0);
      return;
    }

    // Enable Lenis smooth scroll for desktop only
    // Desktop-only Lenis config — mobile sudah return lebih awal di atas.
    const isTablet = isMobileNow(BREAKPOINTS.TABLET);
    const lenis = new Lenis({
      duration: isTablet ? 1.0 : 1.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.8,
    });

    const rafCallback = (time: number) => lenis.raf(time * 1000);

    lenis.on('scroll', ScrollTrigger.update);
    lenis.scrollTo(0, { immediate: true });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    gsap.ticker.lagSmoothing(1000, 16);
    gsap.ticker.add(rafCallback);

    return () => {
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
      gsap.ticker.remove(rafCallback);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
