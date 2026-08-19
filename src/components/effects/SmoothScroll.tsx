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
    // rafCallback didefinisikan satu kali — ditambah/hapus dari ticker sesuai kebutuhan
    const rafCallback = (time: number) => {
      if (lenis) lenis.raf(time * 1000);
    };

    const initLenis = () => {
      // Deteksi touch device — bukan hanya ukuran layar
      const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
      const isSmallScreen = window.innerWidth <= 991;
      const isMobileDevice = isTouch || isSmallScreen;

      if (!lenis) {
        lenis = new Lenis({
          duration: isMobileDevice ? 1.2 : 2.0,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: 'vertical',
          gestureOrientation: 'vertical',
          smoothWheel: true,
          wheelMultiplier: isMobileDevice ? 1.0 : 0.8,
          // syncTouch: true — aktifkan smooth scroll di touch device.
          // Lenis akan "menyinkronkan" dengan native touch scrolling iOS/Android
          // memberikan feel yang lebih cinematic dengan deceleration yang terkontrol.
          syncTouch: isMobileDevice,
          // touchMultiplier hanya relevan ketika syncTouch: true
          touchMultiplier: 1.0,
        });

        lenis.on('scroll', ScrollTrigger.update);
        lenis.scrollTo(0, { immediate: true });
        gsap.ticker.lagSmoothing(0);
        // Pasang ticker hanya setelah Lenis dibuat
        gsap.ticker.add(rafCallback);
      }
    };

    initLenis();

    const handleResize = () => {
      // Destroy dan re-init Lenis ketika berpindah antara mobile/desktop
      // agar konfigurasi duration/syncTouch yang benar diterapkan
      if (lenis) {
        lenis.destroy();
        lenis = null;
        gsap.ticker.remove(rafCallback);
      }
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
