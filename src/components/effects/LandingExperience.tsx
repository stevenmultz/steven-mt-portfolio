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
    if (document.readyState === 'complete') {
      setIsReady(true);
    } else {
      const handleLoad = () => setIsReady(true);
      window.addEventListener('load', handleLoad);
      const fallback = setTimeout(() => setIsReady(true), 2500); // Max wait time
      return () => {
        window.removeEventListener('load', handleLoad);
        clearTimeout(fallback);
      };
    }
  }, []);

  useGSAP(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    // Initial state: lines are invisible (width 0)
    gsap.set('.le-line', { width: 0, height: '12px', borderRadius: 0 });
    gsap.set('.le-line-2', { rotation: 0 });
    gsap.set('.le-line-3', { rotation: 0 });
    
    // Ghost opacity setup
    gsap.set('.ghost-1', { opacity: 0.3 });
    gsap.set('.ghost-2', { opacity: 0.1 });

    if (!isReady) return;

    const tl = gsap.timeline({
      onComplete: () => setIsComplete(true)
    });



    const selectors = ['.main-logo', '.ghost-1', '.ghost-2'];

    selectors.forEach((selector, index) => {
      const delay = index * 0.12; // 120ms delay for each ghost
      
      // Step 1: Draw the Dash (-)
      tl.to(`${selector} .le-line`, { 
        width: '80px', 
        duration: 0.8, 
        ease: 'expo.out'
      }, 0.15 + delay)

      // Step 2: Morph to Asterisk (✱) smoothly, overlapping with the dash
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
      
      // Add a continuous graceful spin to the whole asterisk
      .to(selector, {
        rotation: 180,
        duration: 1.8,
        ease: 'expo.inOut'
      }, 0.7 + delay)

      // Step 3: Asterisk morphs into a Small Rectangle
      // Start this just as the spin is finishing
      .to(`${selector} .le-line`, {
        rotation: 0,
        width: '25vw',
        height: '25dvh',
        borderRadius: 0,
        duration: 1.0,
        ease: 'expo.inOut'
      }, 2.0 + delay) 

      // Keep the rotation momentum going while forming the screen shape
      .to(selector, {
        rotation: 360,
        duration: 1.0,
        ease: 'expo.inOut'
      }, 2.0 + delay)

      // Step 4: Small Rectangle expands to Full Screen
      // Overlap the expansion so it feels like a continuous burst
      .to(`${selector} .le-line`, {
        width: '150vw',
        height: '150dvh',
        borderRadius: 0,
        duration: 1.2,
        ease: 'expo.inOut'
      }, 2.8 + delay); 
    });

    // Step 5: Fade out overlay smoothly to reveal site
    tl.to(containerRef.current, {
      opacity: 0,
      duration: 0.8,
      ease: 'power2.inOut'
    }, 2.8 + 1.2); // Wait for the last ghost to finish expanding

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
