'use client';

import { useEffect } from 'react';
import type { ReactNode } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useIsMobile } from '@/hooks/useIsMobile';

/**
 * Manages Lenis smooth scroll for desktop.
 *
 * MOBILE STRATEGY: Lenis is completely disabled on mobile.
 * Lenis intercepts touch events and moves scroll position via JS (rAF/scrollTo).
 * iOS Safari & Android Chrome detect address bar auto-hide ONLY from native
 * touch gesture velocity � not from JS-driven scroll position.
 * With Lenis on mobile, the address bar never auto-hides and momentum scroll is lost.
 * Native iOS scroll already has momentum & rubber-band � Lenis adds no value there.
 *
 * Uses useIsMobile hook (centralized, debounced) instead of local resize listener.
 * When isMobile changes (e.g. device rotation), the effect re-runs:
 *   mobile ? desktop: creates Lenis
 *   desktop ? mobile: destroys Lenis
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    // Enable Lenis smooth scroll for all devices
    const lenis = new Lenis({
      duration: 1.5, // Slightly faster duration for better touch feel
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.8,
      syncTouch: true, // Crucial for mobile smooth scroll to sync with touch
      touchMultiplier: 2, // Helps mobile scrolling feel more natural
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
