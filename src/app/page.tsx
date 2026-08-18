"use client";

import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import dynamic from 'next/dynamic';

const SimpleHeroSection = dynamic(() => import('@/components/sections/SimpleHeroSection'));
const AboutSection = dynamic(() => import('@/components/sections/AboutSection'));
const ServicesSection = dynamic(() => import('@/components/sections/ServicesSection'));
const WorksSection = dynamic(() => import('@/components/sections/WorksSection'));
// 3D canvas hanya di-load di desktop untuk menjaga scroll performance di mobile
const HorseAsciiBackground = dynamic(() => import('@/components/3d/HorseAscii'), { ssr: false });


export default function Home() {
  // Deteksi mobile dengan matchMedia — lebih reliable dari window.innerWidth
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 992px)');
    setIsDesktop(mq.matches);

    const handleChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    // Register GSAP plugins safely on client-side
    gsap.registerPlugin(ScrollTrigger);

    // Explicitly scroll to top on mount
    window.scrollTo(0, 0);

    // Force scroll to top just before page unloads/refreshes
    const handleBeforeUnload = () => window.scrollTo(0, 0);
    window.addEventListener('beforeunload', handleBeforeUnload);

    // Global GSAP Refresh: ensures that lazy-loaded images or fonts
    // don't break the trigger calculations (the 'frozen horse' bug).
    const handleLoad = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('load', handleLoad);

    // Also trigger refresh when landing animation finishes
    window.addEventListener('landing-animation-complete', handleLoad);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('load', handleLoad);
      window.removeEventListener('landing-animation-complete', handleLoad);
    };
  }, []);

  return (
    <div className="pb-0" style={{ position: 'relative', isolation: 'isolate' }}>
      {/* 3D WebGL canvas hanya dirender di desktop (≥992px).
          Di mobile, canvas ini bersaing dengan scroll untuk GPU resources,
          menyebabkan jank. Halaman tetap terlihat bagus tanpa background 3D. */}
      {isDesktop && <HorseAsciiBackground />}
      <SimpleHeroSection />
      <AboutSection />
      <ServicesSection />
      <WorksSection />
    </div>
  );
}
