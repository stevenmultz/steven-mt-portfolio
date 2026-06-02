"use client";

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';

import './home.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

import { useGSAP } from '@gsap/react';

export default function Home() {
  useGSAP(() => {
    ScrollTrigger.create({
      trigger: '.portal-master-pin',
      start: 'top top',
      end: '+=250%',
      pin: true,
      pinSpacing: true, // Adds scrollable space for the transition
    });
  });

  useEffect(() => {
    // Prevent browser from remembering previous scroll position on reload
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    
    // Aggressive scroll to top instantly on mount to beat Next.js caching
    window.scrollTo(0, 0);
    const scrollTimeout = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 50);

    // Initialize Lenis for smooth scrolling
    const lenis = new Lenis({
      duration: 1.8,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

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
      <div className="portal-master-pin" style={{ position: 'relative', width: '100vw' }}>
        {/* Hero is absolute so it stays exactly at the top behind About */}
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100vh', zIndex: 1, overflow: 'hidden' }}>
          <HeroSection />
        </div>
        
        {/* About is relative so it provides the natural height for scrolling AFTER the pin */}
        <div style={{ position: 'relative', zIndex: 2, width: '100%', pointerEvents: 'none' }}>
          <AboutSection />
        </div>
      </div>
    </div>
  );
}
