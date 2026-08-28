'use client';

import { useEffect } from 'react';
import { ScrollTrigger } from '@/lib/gsap';
import dynamic from 'next/dynamic';

const SimpleHeroSection = dynamic(() => import('@/components/sections/SimpleHeroSection'));
const AboutSection = dynamic(() => import('@/components/sections/AboutSection'));
const ServicesSection = dynamic(() => import('@/components/sections/ServicesSection'));
const WorksSection = dynamic(() => import('@/components/sections/WorksSection'));
const HorseAsciiBackground = dynamic(() => import('@/components/3d/HorseAscii'), { ssr: false });

const MobileAura = dynamic(() => import('@/components/effects/MobileAura'));

export default function Home() {
  useEffect(() => {
    // ScrollTrigger is already registered in lib/gsap.ts
    // Scroll to top is already handled by LandingExperience and layout inline script

    // Force scroll to top just before page unloads/refreshes
    const handleBeforeUnload = () => window.scrollTo(0, 0);
    window.addEventListener('beforeunload', handleBeforeUnload);

    // Refresh ScrollTrigger after landing animation finishes
    // (ensures lazy-loaded images/fonts don't break trigger calculations)
    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', handleLoad);
    window.addEventListener('landing-animation-complete', handleLoad);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('load', handleLoad);
      window.removeEventListener('landing-animation-complete', handleLoad);
    };
  }, []);

  return (
    <div className="pb-0" style={{ position: 'relative', isolation: 'isolate' }}>
      <MobileAura />
      <HorseAsciiBackground />
      <SimpleHeroSection />
      <AboutSection />
      <ServicesSection />
      <WorksSection />
    </div>
  );
}
