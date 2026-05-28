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
      onComplete: () => {
        setIsComplete(true);
      }
    });

    // 1. Drop down and form a square cluster
    tl.fromTo('.le-symbol', 
      { 
        opacity: 0, 
        y: -100,
        scale: 0,
        rotation: -90
      },
      { 
        opacity: 1, 
        y: (i) => [-14, -14, 14, 14][i],
        x: (i) => [-14, 14, -14, 14][i],
        scale: 1,
        rotation: 0,
        duration: 0.8, 
        ease: 'back.out(1.5)',
        stagger: 0.1
      }
    )
    // 2. Spin the whole cluster together
    .to('.le-symbols-layer', {
      rotation: 360,
      duration: 1,
      ease: 'power4.inOut'
    }, "+=0.1")
    // 3. Expand from the square into the horizontal logo line
    .to('.le-symbol', {
      x: (i) => [-42, -14, 14, 42][i],
      y: 0,
      duration: 0.8,
      ease: 'elastic.out(1, 0.7)'
    }, "-=0.2")
    // 4. Pause to appreciate the assembled logo
    .to({}, { duration: 0.4 })
    // 5. Create its own distinct ending - Clean and Fast
    .add(() => {
      // Elegant fade out of symbols
      gsap.to('.le-symbols-layer', {
        scale: 0.8,
        y: -30,
        opacity: 0,
        duration: 0.5,
        ease: 'power2.inOut'
      });
      
      // Fast, snappy slide out for the background
      gsap.to('.le-curtain-bg', {
        yPercent: -100,
        duration: 0.9,
        delay: 0.15, 
        ease: 'expo.inOut'
      });
    })
    .to({}, { duration: 1.1 })
    // 6. Clean up completely
    .to(containerRef.current, {
      opacity: 0,
      duration: 0.1
    });

  }, { scope: containerRef });

  if (isComplete) return null;

  return (
    <div className="le-overlay" ref={containerRef}>
      <div className="le-curtain-bg"></div>
      <div className="le-content">
        <div className="le-symbols-layer">
          <div className="logo-box le-symbol logo-blue">[]</div>
          <div className="logo-box le-symbol logo-yellow">&amp;</div>
          <div className="logo-box le-symbol logo-green">+</div>
          <div className="logo-box le-symbol logo-red">&gt;</div>
        </div>
      </div>
    </div>
  );
}
