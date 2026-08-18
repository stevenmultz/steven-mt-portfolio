"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export default function SmoothScroll({ children }: { children: ReactNode }) {

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    let lenis: Lenis | null = null;

    const initLenis = () => {
      if (window.innerWidth <= 991) {
        if (lenis) {
          lenis.destroy();
          lenis = null;
          gsap.ticker.lagSmoothing(500, 33); // Re-enable for mobile native scroll
        }
        return;
      }

      if (!lenis) {
        lenis = new Lenis({
          duration: 2.0,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
          orientation: 'vertical',
          gestureOrientation: 'vertical',
          smoothWheel: true,
          wheelMultiplier: 0.8,
          syncTouch: false,
          touchMultiplier: 1.5,
        });

        lenis.on('scroll', ScrollTrigger.update);
        lenis.scrollTo(0, { immediate: true });
        gsap.ticker.lagSmoothing(0); // Disable lag smoothing for Lenis sync
      }
    };

    initLenis();

    const handleResize = () => {
      initLenis();
    };

    window.addEventListener('resize', handleResize);

    // Sync Lenis RAF with GSAP Ticker for perfect synchronization
    const rafCallback = (time: number) => {
      if (lenis) lenis.raf(time * 1000);
    };
    gsap.ticker.add(rafCallback);
    


    return () => {
      window.removeEventListener('resize', handleResize);
      gsap.ticker.remove(rafCallback);
      if (lenis) lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}

