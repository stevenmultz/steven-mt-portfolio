"use client";

import { useEffect } from "react";
import type { ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  // ignoreMobileResize: true = jangan refresh semua trigger saat addressbar mobile muncul/hilang.
  // Ini critical untuk mencegah scroll jank — setiap scroll di mobile memicu resize event.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export default function SmoothScroll({ children }: { children: ReactNode }) {

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    let lenis: Lenis | null = null;
    const rafCallback = (time: number) => {
      if (lenis) lenis.raf(time * 1000);
    };

    const initLenis = () => {
      // Deteksi touch device — bukan hanya ukuran layar
      const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
      const isSmallScreen = window.innerWidth <= 991;
      const isMobileDevice = isTouch || isSmallScreen;

      if (isMobileDevice) {
        // MOBILE: matikan Lenis, biarkan native scroll sepenuhnya.
        //
        // Alasan: Lenis dengan syncTouch:true mengambil alih touch events dan
        // menggerakkan scroll via JS (requestAnimationFrame/scrollTo).
        // iOS Safari & Android Chrome mendeteksi address bar auto-hide HANYA dari
        // native touch gesture velocity — bukan dari scroll position yang diubah JS.
        // Dengan Lenis aktif di mobile, browser tidak pernah "melihat" native gesture
        // → address bar tidak pernah auto-hide saat scroll ke bawah.
        //
        // Native iOS scroll sudah sangat smooth (momentum, rubber-band) —
        // tidak perlu Lenis di mobile.
        if (lenis) {
          lenis.destroy();
          lenis = null;
          gsap.ticker.remove(rafCallback);
          gsap.ticker.lagSmoothing(500, 33);
        }
        return;
      }

      // DESKTOP: aktifkan Lenis dengan smooth wheel scroll
      if (!lenis) {
        lenis = new Lenis({
          duration: 2.0,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: 'vertical',
          gestureOrientation: 'vertical',
          smoothWheel: true,
          wheelMultiplier: 0.8,
          syncTouch: false, // Desktop tidak perlu syncTouch
        });

        lenis.on('scroll', ScrollTrigger.update);
        lenis.scrollTo(0, { immediate: true });
        gsap.ticker.lagSmoothing(0);
        gsap.ticker.add(rafCallback);
      }
    };

    initLenis();

    const handleResize = () => {
      initLenis();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      gsap.ticker.remove(rafCallback);
      if (lenis) lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
