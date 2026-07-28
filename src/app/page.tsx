"use client";

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import dynamic from 'next/dynamic';

const SimpleHeroSection = dynamic(() => import('@/components/sections/SimpleHeroSection'), { ssr: false });
const AboutSection = dynamic(() => import('@/components/sections/AboutSection'), { ssr: false });
const ServicesSection = dynamic(() => import('@/components/sections/ServicesSection'), { ssr: false });
const WorksSection = dynamic(() => import('@/components/sections/WorksSection'), { ssr: false });
const JournalSection = dynamic(() => import('@/components/sections/JournalSection'), { ssr: false });
const ContactSection = dynamic(() => import('@/components/sections/ContactSection'), { ssr: false });
const WalkingBannerSection = dynamic(() => import('@/components/sections/WalkingBannerSection'), { ssr: false });
const HorseAsciiBackground = dynamic(() => import('@/components/3d/HorseAscii'), { ssr: false });

import './home.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  useEffect(() => {
    // Explicitly scroll to top on mount
    window.scrollTo(0, 0);

    // Force scroll to top just before page unloads/refreshes
    window.onbeforeunload = function () {
      window.scrollTo(0, 0);
    };
  }, []);

  return (
    <div className="home-fluid-body" style={{ position: 'relative', isolation: 'isolate' }}>
      <HorseAsciiBackground />
      <SimpleHeroSection />
      <AboutSection />
      <ServicesSection />
      <WorksSection />
      <JournalSection />
      <WalkingBannerSection />
      <ContactSection />
    </div>
  );
}
