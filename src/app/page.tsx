"use client";

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroSection from '@/components/sections/HeroSection';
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
      end: '+=400%', // Sync with HeroSection to keep pinned during timeline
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

    // Explicitly scroll to top on mount
    window.scrollTo(0, 0);

    // Force scroll to top just before page unloads/refreshes
    window.onbeforeunload = function () {
      window.scrollTo(0, 0);
    };
  }, []);

  return (
    <div className="home-fluid-body">
      <div className="portal-master-pin" ref={masterPinRef} style={{ position: 'relative', width: '100vw', height: '100dvh' }}>
        {/* Hero takes exactly 100vh so it scrolls away naturally when pin releases, without empty gaps */}
        <div style={{ position: 'relative', width: '100%', height: '100%', zIndex: 1, overflow: 'visible', backgroundColor: 'transparent' }}>
          <HeroSection masterPinRef={masterPinRef} />
        </div>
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
