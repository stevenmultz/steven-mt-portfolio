"use client";

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import dynamic from 'next/dynamic';

const SimpleHeroSection = dynamic(() => import('@/components/sections/SimpleHeroSection'));
const AboutSection = dynamic(() => import('@/components/sections/AboutSection'));
const ServicesSection = dynamic(() => import('@/components/sections/ServicesSection'));
const WorksSection = dynamic(() => import('@/components/sections/WorksSection'));
const JournalSection = dynamic(() => import('@/components/sections/JournalSection'));

const HorseAsciiBackground = dynamic(() => import('@/components/3d/HorseAscii'), { ssr: false });

import './home.css';

export default function Home() {
  useEffect(() => {
    // Register GSAP plugins safely on client-side
    gsap.registerPlugin(ScrollTrigger);

    // Explicitly scroll to top on mount
    window.scrollTo(0, 0);

    // Force scroll to top just before page unloads/refreshes
    window.onbeforeunload = function () {
      window.scrollTo(0, 0);
    };

    // Global GSAP Refresh: ensures that lazy-loaded images or fonts
    // don't break the trigger calculations (the 'frozen horse' bug).
    const handleLoad = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener('load', handleLoad);
    
    // Also trigger refresh when landing animation finishes
    window.addEventListener('landing-animation-complete', handleLoad);

    return () => {
      window.removeEventListener('load', handleLoad);
      window.removeEventListener('landing-animation-complete', handleLoad);
    };
  }, []);

  return (
    <div className="home-fluid-body" style={{ position: 'relative', isolation: 'isolate' }}>
      <HorseAsciiBackground />
      <SimpleHeroSection />
      <AboutSection />
      <ServicesSection />
      <WorksSection />
      {/* <JournalSection /> */}
    </div>
  );
}
