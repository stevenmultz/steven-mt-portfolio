"use client";

import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './LandingExperience.css';

export default function LandingExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isComplete, setIsComplete] = useState(false);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const handleReady = () => setIsReady(true);
    
    // Listen for the 3D model finishing its loading/parsing
    window.addEventListener('3d-model-loaded', handleReady);
    
    // Fallback timer just in case the 3D model fails or page doesn't have it
    const timer = setTimeout(() => setIsReady(true), 4000);
    
    return () => {
      window.removeEventListener('3d-model-loaded', handleReady);
      if (timer) clearTimeout(timer);
    };
  }, []);

  useGSAP(() => {
    window.scrollTo(0, 0);

    // Initial state: lines are invisible (scaleX 0)
    gsap.set('.le-line', { scaleX: 0, scaleY: 1 });
    gsap.set('.le-line-2', { rotation: 0 });
    gsap.set('.le-line-3', { rotation: 0 });
    
    // Ghost opacity setup
    gsap.set('.ghost-1', { opacity: 0.3 });
    gsap.set('.ghost-2', { opacity: 0.1 });

    if (!isReady) return;

    const tl = gsap.timeline({
      onComplete: () => {
        setIsComplete(true);
        window.dispatchEvent(new Event('landing-animation-complete'));
      }
    });
    
    tl.timeScale(1.3); // Speed up the entire animation by 30%

    const selectors = ['.main-logo', '.ghost-1', '.ghost-2'];
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    selectors.forEach((selector, index) => {
      const delay = index * 0.12; // 120ms delay for each ghost
      
      // Step 1: Draw the Dash (-)
      tl.to(`${selector} .le-line`, { 
        scaleX: 0.8, // 80px (since base is 100px)
        duration: 0.8, 
        ease: 'expo.out'
      }, 0.15 + delay)

      // Step 2: Morph to Asterisk (✱)
      .to(`${selector} .le-line-2`, { 
        rotation: 60, 
        duration: 1.0, 
        ease: 'expo.inOut' 
      }, 0.7 + delay) 

      .to(`${selector} .le-line-3`, { 
        rotation: -60, 
        duration: 1.0, 
        ease: 'expo.inOut' 
      }, 0.7 + delay)
      
      // Continuous graceful spin
      .to(selector, {
        rotation: 180,
        duration: 1.8,
        ease: 'expo.inOut'
      }, 0.7 + delay)

      // Step 3: Asterisk morphs into a Small Rectangle
      .to(`${selector} .le-line`, {
        rotation: 0, // all 3 lines align
        scaleX: (vw * 0.25) / 100,
        scaleY: (vh * 0.25) / 12,
        duration: 1.0,
        ease: 'expo.inOut'
      }, 2.0 + delay) 

      // Keep rotation momentum
      .to(selector, {
        rotation: 360,
        duration: 1.0,
        ease: 'expo.inOut'
      }, 2.0 + delay)

      // Step 4: Small Rectangle expands to Full Screen
      .to(`${selector} .le-line`, {
        scaleX: (vw * 1.5) / 100,
        scaleY: (vh * 1.5) / 12,
        duration: 1.2,
        ease: 'expo.inOut'
      }, 2.8 + delay); 
    });

    // Step 5: Fade out overlay smoothly to reveal site
    tl.to(containerRef.current, {
      opacity: 0,
      duration: 0.8,
      ease: 'power2.inOut'
    }, 2.8 + 1.2); 

  }, { scope: containerRef, dependencies: [isReady] });

  if (isComplete) return null;

  return (
    <div className="le-overlay" ref={containerRef}>
      <div className="le-logo-container ghost-2">
        <div className="le-line le-line-1"></div>
        <div className="le-line le-line-2"></div>
        <div className="le-line le-line-3"></div>
      </div>
      <div className="le-logo-container ghost-1">
        <div className="le-line le-line-1"></div>
        <div className="le-line le-line-2"></div>
        <div className="le-line le-line-3"></div>
      </div>
      <div className="le-logo-container main-logo">
        <div className="le-line le-line-1"></div>
        <div className="le-line le-line-2"></div>
        <div className="le-line le-line-3"></div>
      </div>
    </div>
  );
}
