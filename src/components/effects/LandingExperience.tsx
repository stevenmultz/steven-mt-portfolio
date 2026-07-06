"use client";

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './LandingExperience.css';

export default function LandingExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isComplete, setIsComplete] = useState(false);

  useGSAP(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    const tl = gsap.timeline({
      onComplete: () => setIsComplete(true)
    });

    // Initial state: lines are invisible (width 0)
    gsap.set('.le-line', { width: 0, height: '12px', borderRadius: 0 });
    gsap.set('.le-line-2', { rotation: 0 });
    gsap.set('.le-line-3', { rotation: 0 });
    
    // Ghost opacity setup
    gsap.set('.ghost-1', { opacity: 0.3 });
    gsap.set('.ghost-2', { opacity: 0.1 });

    const selectors = ['.main-logo', '.ghost-1', '.ghost-2'];

    selectors.forEach((selector, index) => {
      const delay = index * 0.15; // 150ms delay for each ghost
      
      // Step 1: Draw the Dash (-)
      tl.to(`${selector} .le-line`, { 
        width: '80px', 
        duration: 1, 
        ease: 'expo.out'
      }, 0.2 + delay)

      // Step 2: Morph to Asterisk (✱) smoothly, overlapping with the dash
      .to(`${selector} .le-line-2`, { 
        rotation: 60, 
        duration: 1.2, 
        ease: 'expo.inOut' 
      }, 0.9 + delay) // 0.2 + 1 - 0.3 = 0.9

      .to(`${selector} .le-line-3`, { 
        rotation: -60, 
        duration: 1.2, 
        ease: 'expo.inOut' 
      }, 0.9 + delay)
      
      // Add a continuous graceful spin to the whole asterisk
      .to(selector, {
        rotation: 180,
        duration: 2.2,
        ease: 'expo.inOut'
      }, 0.9 + delay)

      // Step 3: Asterisk morphs into a Small Rectangle
      // Start this just as the spin is finishing
      .to(`${selector} .le-line`, {
        rotation: 0,
        width: '25vw',
        height: '25vh',
        borderRadius: 0,
        duration: 1.2,
        ease: 'expo.inOut'
      }, 2.7 + delay) // 0.9 + 2.2 - 0.4 = 2.7

      // Keep the rotation momentum going while forming the screen shape
      .to(selector, {
        rotation: 360,
        duration: 1.2,
        ease: 'expo.inOut'
      }, 2.7 + delay)

      // Step 4: Small Rectangle expands to Full Screen
      // Overlap the expansion so it feels like a continuous burst
      .to(`${selector} .le-line`, {
        width: '150vw',
        height: '150vh',
        borderRadius: 0,
        duration: 1.5,
        ease: 'expo.inOut'
      }, 3.75 + delay); // 2.7 + 1.2 - 0.15 = 3.75
    });

    // Step 5: Fade out overlay smoothly to reveal site
    tl.to(containerRef.current, {
      opacity: 0,
      duration: 0.8,
      ease: 'power2.inOut'
    }, 3.75 + 1.5 - 0.3 + 0.3); // Wait for the last ghost to finish expanding

  }, { scope: containerRef });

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
