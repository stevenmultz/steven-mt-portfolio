"use client";

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './LandingExperience.css';

export default function LandingExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isComplete, setIsComplete] = useState(false);

  useGSAP(() => {
    const tl = gsap.timeline({
      onComplete: () => setIsComplete(true)
    });
    
    // Laser line shoots across
    tl.to('.le-tech-line', {
      scaleX: 1,
      duration: 1.2,
      ease: 'expo.inOut'
    })
    // Line pulses intensely
    .to('.le-tech-line', {
      boxShadow: '0 0 40px 10px rgba(37, 99, 235, 1)', // var(--color-blue) roughly
      duration: 0.2,
      yoyo: true,
      repeat: 1
    })
    // Screen splits open vertically from the laser
    .to('.le-split-top', { yPercent: -100, duration: 0.8, ease: 'power4.inOut' })
    .to('.le-split-bottom', { yPercent: 100, duration: 0.8, ease: 'power4.inOut' }, "<")
    .to('.le-tech-line', { opacity: 0, duration: 0.2 }, "<")
    // Container cleanup
    .to(containerRef.current, { opacity: 0, duration: 0.1 });

  }, { scope: containerRef });

  if (isComplete) return null;

  return (
    <div className="le-overlay" ref={containerRef}>
      <div className="le-split-top"></div>
      <div className="le-split-bottom"></div>
      <div className="le-tech-line"></div>
    </div>
  );
}
