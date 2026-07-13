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

    // Adjusting parameters for a slower, more buttery global scroll experience
    const lenis = new Lenis({
      duration: 2.0, // Increased duration for a slower, smoother settling effect (was 1.2)
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.8, // Decreased to make each scroll wheel tick move less distance (slower feel)
      syncTouch: true, // Enabled so mobile (iOS/Android) also gets this exact same smooth/slow physics
      touchMultiplier: 1.5, // Slightly lower than default to make mobile swiping feel heavier/slower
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
