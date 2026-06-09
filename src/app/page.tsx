"use client";

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import HeroSection from '@/components/HeroSection';
import YellowSection from '@/components/YellowSection';
import AboutSection from '@/components/AboutSection';
import EducationSection from '@/components/EducationSection';
import SelectedWorksSection from '@/components/SelectedWorksSection';
import ServicesSection from '@/components/ServicesSection';
import FreeFeaturesSection from '@/components/FreeFeaturesSection';
import SkillsSection from '@/components/SkillsSection';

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
      end: '+=250%',
      pin: true,
      pinSpacing: true, // Adds scrollable space for the transition
      refreshPriority: 10, // Ensures this pin calculates BEFORE child triggers, fixing all timings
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
      duration: 1.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 1.5,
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
        <div style={{ position: 'relative', width: '100%', height: '100%', zIndex: 1, overflow: 'hidden', backgroundColor: '#000' }}>
          <HeroSection masterPinRef={masterPinRef} />
        </div>
      </div>
      
      {/* Pull YellowSection up to create a smooth 'curtain reveal' transition over the Hero section */}
      <div style={{ position: 'relative', zIndex: 2, marginTop: '-60vh' }}>
        <YellowSection />
      </div>
      
      {/* About is now OUTSIDE the pin so it scrolls naturally and native sticky works */}
      <div className="about-wrapper" style={{ position: 'relative', zIndex: 2 }}>
        <EducationSection />
        <AboutSection />
      </div>
      
      {/* Services Section */}
      <ServicesSection />
      
      {/* New Selected Works Section */}
      <SelectedWorksSection />

      {/* New Free Features Section */}
      <FreeFeaturesSection />

      {/* New Skills Section */}
      <SkillsSection />
    </div>
  );
}
