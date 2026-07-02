"use client";

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import ServicesSection from '@/components/sections/ServicesSection';
import WorksSection from '@/components/sections/WorksSection';
import FeaturesSection from '@/components/sections/FeaturesSection';
import SkillsSection from '@/components/sections/SkillsSection';

import './home.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

import { useGSAP } from '@gsap/react';
import React, { useRef } from 'react';

export default function Home() {
  const masterPinRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!masterPinRef.current) return;
    ScrollTrigger.create({
      trigger: masterPinRef.current,
      start: 'top top',
      end: '+=1000%', // Sync with HeroSection to keep pinned during entire timeline
      pin: true,
      pinSpacing: true,
      refreshPriority: 10, 
    });
  });

  useEffect(() => {
    // Prevent browser from remembering previous scroll position on reload
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    // Force scroll to top just before page unloads/refreshes
    window.onbeforeunload = function () {
      window.scrollTo(0, 0);
    };

    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 2.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.8,
      touchMultiplier: 1.2,
    });

    // Aggressive scroll to top instantly on mount to beat Next.js caching and mobile browsers
    window.scrollTo(0, 0);
    lenis.scrollTo(0, { immediate: true });
    
    const scrollTimeout = setTimeout(() => {
      window.scrollTo(0, 0);
      lenis.scrollTo(0, { immediate: true });
    }, 150);

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="home-fluid-body">
      <div className="portal-master-pin" ref={masterPinRef} style={{ position: 'relative', width: '100vw', height: '100vh' }}>
        {/* Hero takes exactly 100vh so it scrolls away naturally when pin releases, without empty gaps */}
        <div style={{ position: 'relative', width: '100%', height: '100%', zIndex: 1, overflow: 'visible', backgroundColor: 'transparent' }}>
          <HeroSection masterPinRef={masterPinRef} />
        </div>
      </div>
      
      {/* About is now OUTSIDE the pin so it scrolls naturally */}
      <div className="about-wrapper" style={{ position: 'relative', zIndex: 2 }}>
        <AboutSection />
      </div>

      {/* New Our Services Section */}
      <ServicesSection />
      
      {/* New Selected Works Section */}
      <WorksSection />

      {/* New Free Features Section */}
      <FeaturesSection />

      {/* New Skills Section */}
      <SkillsSection />
    </div>
  );
}
