'use client';

import { useEffect } from 'react';
import type { ReactNode } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { BREAKPOINTS } from '@/constants/breakpoints';

export default function SmoothScroll({ children }: { children: ReactNode }) {

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    let lenis: Lenis | null = null;
    let currentIsMobile: boolean | null = null;

    const rafCallback = (time: number) => {
      if (lenis) lenis.raf(time * 1000);
    };

    const isMobileDevice = () => {
      const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
      const isSmallScreen = window.innerWidth <= BREAKPOINTS.TABLET;
      return isTouch || isSmallScreen;
    };

    const initLenis = () => {
      const mobile = isMobileDevice();

      // Only re-init if device type actually changed (mobile ↔ desktop).
      // This prevents Lenis from being destroyed and recreated every time the
      // iOS/Android address bar shows/hides (which fires a resize event).
      if (currentIsMobile === mobile) return;
      currentIsMobile = mobile;

      if (mobile) {
        // MOBILE: disable Lenis, use native scroll.
        // Lenis intercepts touch events and moves scroll via JS (rAF/scrollTo).
        // iOS Safari & Android Chrome detect address bar auto-hide ONLY from
        // native touch gesture velocity — not from JS-driven scroll position.
        // With Lenis active on mobile, the address bar never auto-hides.
        // Native iOS scroll already has momentum & rubber-band — no need for Lenis.
        if (lenis) {
          lenis.destroy();
          lenis = null;
          gsap.ticker.remove(rafCallback);
          gsap.ticker.lagSmoothing(500, 33);
        }
        return;
      }

      // DESKTOP: enable Lenis with smooth wheel scroll
      if (!lenis) {
        lenis = new Lenis({
          duration: 2.0,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: 'vertical',
          gestureOrientation: 'vertical',
          smoothWheel: true,
          wheelMultiplier: 0.8,
          syncTouch: false,
        });

        lenis.on('scroll', ScrollTrigger.update);
        lenis.scrollTo(0, { immediate: true });
        gsap.ticker.lagSmoothing(0);
        gsap.ticker.add(rafCallback);
      }
    };

    initLenis();

    // Debounce resize so address bar toggle (very frequent on mobile) does
    // not spam initLenis calls.
    let resizeTimer: ReturnType<typeof setTimeout>;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        initLenis();
      }, 300);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimer);
      gsap.ticker.remove(rafCallback);
      if (lenis) lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
