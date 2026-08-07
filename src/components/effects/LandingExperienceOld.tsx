"use client";

import { useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './LandingExperience.css';

export default function LandingExperience() {
  const [isComplete, setIsComplete] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth <= 768);
    
    const handleReady = () => {
      // Small delay to ensure the 3D canvas has actually painted a frame
      setTimeout(() => setIsReady(true), 100);
    };
    
    window.addEventListener('3d-model-loaded', handleReady);
    
    // No fallback timeout! We strictly wait for the 3D model to be ready.
    // If the 3D model fails completely, the user will be stuck, 
    // so in a production app you'd add a robust ErrorBoundary around the 3D Canvas
    // that fires '3d-model-loaded' on error as a fallback.
    
    return () => {
      window.removeEventListener('3d-model-loaded', handleReady);
    };
  }, []);

  useGSAP(() => {
    window.scrollTo(0, 0);

    if (isMobile) {
      // Mobile Logic: Simple static black screen that fades out
      if (!isReady) return;
      
      gsap.to(['.le-overlay', '.le-border-overlay'], {
        opacity: 0,
        duration: 0.8,
        ease: 'power2.inOut',
        onComplete: () => {
          setIsComplete(true);
          window.dispatchEvent(new Event('landing-animation-complete'));
        }
      });
      return;
    }

    // Desktop Logic: Full Animation
    gsap.set('.le-line', { scaleX: 0, scaleY: 1 });
    gsap.set('.le-line-2', { rotation: 0 });
    gsap.set('.le-line-3', { rotation: 0 });
    gsap.set('.ghost-1', { opacity: 0.3 });
    gsap.set('.ghost-2', { opacity: 0.1 });

    if (!isReady) return;

    const tl = gsap.timeline({
      onComplete: () => {
        setIsComplete(true);
        window.dispatchEvent(new Event('landing-animation-complete'));
      }
    });
    
    tl.timeScale(2.4);

    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const primaryLines = '.main-logo .le-line, .outline-logo .le-line';
    const primaryContainers = '.main-logo, .outline-logo';
    const allContainers = '.main-logo, .outline-logo';

    tl.to(primaryLines, { 
      scaleX: 0.8, 
      duration: 1.0, 
      ease: 'power2.inOut'
    }, 0.2)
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
    .to(primaryContainers, {
      rotation: 180,
      duration: 2.0,
      ease: 'power2.inOut'
    }, 1.2)
    .to(primaryLines, {
      rotation: 0, 
      scaleX: (vw * 0.25) / 100,
      scaleY: (vh * 0.25) / 12,
      duration: 1.2,
      ease: 'power2.inOut'
    }, 2.8) 
    .to(allContainers, {
      rotation: 360,
      duration: 1.2,
      ease: 'power2.inOut'
    }, 2.8)
    .to(primaryLines, {
      scaleX: (vw * 1.5) / 100,
      scaleY: (vh * 1.5) / 12,
      duration: 1.5,
      ease: 'power2.inOut'
    }, 4.0);

    tl.to(['.le-overlay', '.le-border-overlay'], {
      opacity: 0,
      duration: 1.0,
      ease: 'power2.inOut'
    }, 5.2); 

  }, { dependencies: [isReady, isMobile] });

  if (isComplete) return null;

  return (
    <>
      <div className="le-overlay">
        {!isMobile && (
          <div className="le-logo-container main-logo">
            <div className="le-line le-line-1"></div>
            <div className="le-line le-line-2"></div>
            <div className="le-line le-line-3"></div>
          </div>
        )}
      </div>

      <div className="le-border-overlay">
        {!isMobile && (
          <div className="le-logo-container outline-logo">
            <div className="le-line le-line-1"></div>
            <div className="le-line le-line-2"></div>
            <div className="le-line le-line-3"></div>
          </div>
        )}
      </div>
    </>
  );
}

