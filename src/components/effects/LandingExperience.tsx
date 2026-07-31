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
    
    tl.timeScale(2.4); // Speed up the entire animation for a faster feel

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Set initial ghost state (hidden and already shaped like a rectangle)
    // Removed ghosts per user request
    const primaryLines = '.main-logo .le-line, .outline-logo .le-line';
    const primaryContainers = '.main-logo, .outline-logo';
    const allContainers = '.main-logo, .outline-logo';

    // Step 1: Draw the Dash (-)
    tl.to(primaryLines, { 
      scaleX: 0.8, 
      duration: 1.0, 
      ease: 'power2.inOut' // softer ease
    }, 0.2)

    // Step 2: Morph to Asterisk (✱)
    .to('.main-logo .le-line-2, .outline-logo .le-line-2', { 
      rotation: 60, 
      duration: 1.2, 
      ease: 'power2.inOut' 
    }, 1.2) 
    .to('.main-logo .le-line-3, .outline-logo .le-line-3', { 
      rotation: -60, 
      duration: 1.2, 
      ease: 'power2.inOut' 
    }, 1.2)
    
    // Continuous graceful spin
    .to(primaryContainers, {
      rotation: 180,
      duration: 2.0,
      ease: 'power2.inOut'
    }, 1.2)

    // Step 3: Asterisk morphs into a Small Rectangle
    .to(primaryLines, {
      rotation: 0, 
      scaleX: (vw * 0.25) / 100,
      scaleY: (vh * 0.25) / 12,
      duration: 1.2,
      ease: 'power2.inOut'
    }, 2.8) 
    
    // Keep rotation momentum for all
    .to(allContainers, {
      rotation: 360,
      duration: 1.2,
      ease: 'power2.inOut'
    }, 2.8)

    // Step 4: Small Rectangle expands to Full Screen
    .to(primaryLines, {
      scaleX: (vw * 1.5) / 100,
      scaleY: (vh * 1.5) / 12,
      duration: 1.5,
      ease: 'power2.inOut'
    }, 4.0);

    // Step 5: Fade out overlay smoothly to reveal site
    tl.to(['.le-overlay', '.le-border-overlay'], {
      opacity: 0,
      duration: 1.0,
      ease: 'power2.inOut'
    }, 5.2); 

  }, { dependencies: [isReady] });

  if (isComplete) return null;

  return (
    <>
      <div className="le-overlay">
        <div className="le-logo-container main-logo">
          <div className="le-line le-line-1"></div>
          <div className="le-line le-line-2"></div>
          <div className="le-line le-line-3"></div>
        </div>
      </div>

      {/* Visual Outline Layer */}
      <div className="le-border-overlay">
        <div className="le-logo-container outline-logo">
          <div className="le-line le-line-1"></div>
          <div className="le-line le-line-2"></div>
          <div className="le-line le-line-3"></div>
        </div>
      </div>
    </>
  );
}
