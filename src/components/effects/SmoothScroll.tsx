"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Prevent browser from restoring scroll
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    
    // Force native scroll to top
    window.scrollTo(0, 0);

    const lenis = new Lenis({
      lerp: 0.035, // Lower lerp for much smoother scroll
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      syncTouch: true, // Interpolates touch events (smooth on mobile)
      normalizeWheel: true, // Normalizes Mac trackpad and Windows mouse wheel
      wheelMultiplier: 0.4, // even slower mouse wheel
      touchMultiplier: 0.6, // slower touch
    });

    // Force Lenis to start at top immediately
    lenis.scrollTo(0, { immediate: true });

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0); // Important for Lenis + ScrollTrigger

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
