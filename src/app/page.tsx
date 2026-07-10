"use client";

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import dynamic from 'next/dynamic';
import HeroSection from '@/components/sections/HeroSection';
import LazySectionWrapper from '@/components/ui/LazySectionWrapper';

const ServicesSection = dynamic(() => import('@/components/sections/ServicesSection'), { ssr: false });
const WorksSection = dynamic(() => import('@/components/sections/WorksSection'), { ssr: false });
const FeaturesSection = dynamic(() => import('@/components/sections/FeaturesSection'), { ssr: false });
const SkillsSection = dynamic(() => import('@/components/sections/SkillsSection'), { ssr: false });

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
      
      <LazySectionWrapper>
        <ServicesSection />
      </LazySectionWrapper>

      <LazySectionWrapper>
        <WorksSection />
      </LazySectionWrapper>

      <LazySectionWrapper>
        <FeaturesSection />
      </LazySectionWrapper>

      <LazySectionWrapper>
        <SkillsSection />
      </LazySectionWrapper>
    </div>
  );
}
