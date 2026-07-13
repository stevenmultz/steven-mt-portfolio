"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  // Force native touch scroll events onto the main thread to prevent GSAP desync glitches on mobile
  ScrollTrigger.normalizeScroll(true);
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    // Initialize Lenis with default settings which are highly optimized 
    // for Mac trackpads and provide native-feeling inertia on mobile
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Industry standard easing
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      syncTouch: false, // Let mobile use native touch scrolling physics
      touchMultiplier: 2,
    });

    lenis.scrollTo(0, { immediate: true });

    // Sync GSAP ScrollTrigger with Lenis scroll events
    lenis.on('scroll', ScrollTrigger.update);

    // Sync Lenis RAF with GSAP Ticker for perfect synchronization
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    
    // Prevent GSAP from introducing lag to Lenis
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove((time) => lenis.raf(time * 1000));
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
