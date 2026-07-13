"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Detect if the device primarily uses touch (mobile/tablet)
    const checkTouch = () => {
      return (('ontouchstart' in window) || (navigator.maxTouchPoints > 0));
    };
    setIsTouchDevice(checkTouch());
  }, []);

  useEffect(() => {
    // Prevent browser from restoring scroll
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    
    // Force native scroll to top
    window.scrollTo(0, 0);

    // Completely disable Lenis on touch devices for maximum performance and native inertia scroll
    if (isTouchDevice) {
      return; 
    }

    const lenis = new Lenis({
      lerp: 0.1, // Increased from 0.05 to make it feel less "floaty" on Mac trackpads
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      syncTouch: false, 
      wheelMultiplier: 1.0, // Default 1.0 is better for Mac trackpad compatibility
      touchMultiplier: 0, // Disabled entirely for JS touch calculation
    });

    // Force Lenis to start at top immediately
    lenis.scrollTo(0, { immediate: true });

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0); // Important for Lenis + ScrollTrigger

    let timeoutId: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 200);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timeoutId);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, [isTouchDevice]); // Re-run if device type somehow changes, though rare

  return <>{children}</>;
}
