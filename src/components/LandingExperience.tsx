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

    // Step 1: Draw the Dash (-)
    tl.to('.le-line', { 
      width: '80px', 
      duration: 1, 
      ease: 'expo.out',
      delay: 0.2
    })

    // Step 2: Morph to Asterisk (✱) smoothly, overlapping with the dash
    .to('.le-line-2', { 
      rotation: 60, 
      duration: 1.2, 
      ease: 'expo.inOut' 
    }, "-=0.3")
    .to('.le-line-3', { 
      rotation: -60, 
      duration: 1.2, 
      ease: 'expo.inOut' 
    }, "<")
    
    // Add a continuous graceful spin to the whole asterisk
    .to('.le-logo-container', {
      rotation: 180,
      duration: 2.2,
      ease: 'expo.inOut'
    }, "<")

    // Step 3: Asterisk morphs into a Small Rectangle
    // Start this just as the spin is finishing
    .to('.le-line', {
      rotation: 0,
      width: '180px',
      height: '100px',
      borderRadius: 0,
      duration: 1.2,
      ease: 'expo.inOut'
    }, "-=0.4")
    // Keep the rotation momentum going while forming the screen shape
    .to('.le-logo-container', {
      rotation: 360,
      duration: 1.2,
      ease: 'expo.inOut'
    }, "<")

    // Step 4: Small Rectangle expands to Full Screen
    // Overlap the expansion so it feels like a continuous burst
    .to('.le-line', {
      width: '150vw',
      height: '150vh',
      borderRadius: 0,
      duration: 1.5,
      ease: 'expo.inOut'
    }, "-=0.15")

    // Step 5: Fade out overlay smoothly to reveal site
    .to(containerRef.current, {
      opacity: 0,
      duration: 0.8,
      ease: 'power2.inOut'
    }, "-=0.3");

  }, { scope: containerRef });

  if (isComplete) return null;

  return (
    <div className="le-overlay" ref={containerRef}>
      <div className="le-logo-container">
        <div className="le-line le-line-1"></div>
        <div className="le-line le-line-2"></div>
        <div className="le-line le-line-3"></div>
      </div>
    </div>
  );
}
