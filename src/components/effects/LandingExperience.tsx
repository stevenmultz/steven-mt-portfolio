"use client";

import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useProgress } from '@react-three/drei';
import './LandingExperience.css';

export default function LandingExperience() {
  const { progress, active } = useProgress();
  const [isComplete, setIsComplete] = useState(false);
  const [isModelReady, setIsModelReady] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  
  // Tween target for smooth 0-100 animation
  const progressObj = useRef({ val: 0 });
  const isFadingOut = useRef(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    const handleReady = () => setIsModelReady(true);
    window.addEventListener('3d-model-loaded', handleReady);
    
    // Fallback in case 3D model fails or doesn't fire event
    const fallbackTimer = setTimeout(() => {
      setIsModelReady(true);
    }, 10000);

    return () => {
      window.removeEventListener('3d-model-loaded', handleReady);
      clearTimeout(fallbackTimer);
    };
  }, []);

  useGSAP(() => {
    // Initial Entrance: Blur In & Fade In
    gsap.fromTo(textRef.current,
      { opacity: 0, filter: 'blur(20px)', scale: 1.1 },
      { opacity: 0.8, filter: 'blur(0px)', scale: 1, duration: 1.2, ease: 'power3.out' }
    );

    // Smoothly animate the displayed number to match the real progress
    // If progress jumps from 0 to 100, this will smoothly count up in 0.5s
    gsap.to(progressObj.current, {
      val: progress,
      duration: 0.5,
      ease: 'power2.out',
      onUpdate: () => {
        if (textRef.current && !isFadingOut.current) {
          textRef.current.innerText = Math.round(progressObj.current.val) + '%';
        }
      }
    });

    // Both useProgress hitting 100% and our manual 3D model parsing event must fire
    // Or if useProgress isn't active (meaning it loaded instantly from cache)
    const isProgressComplete = progress === 100 || (!active && progress === 0 && isModelReady);

    if (isProgressComplete && isModelReady && !isFadingOut.current && !isComplete) {
      isFadingOut.current = true;
      
      const tl = gsap.timeline();
      
      // Force text to show 100% before fading out, just in case the smooth tween lagged behind
      tl.set(progressObj.current, { val: 100 })
        .call(() => {
          if (textRef.current) textRef.current.innerText = '100%';
        })
        .to(textRef.current, {
          opacity: 0,
          filter: 'blur(20px)',
          scale: 1.1,
          y: -20,
          duration: 0.8,
          delay: 0.3, // Small pause at 100% for aesthetic satisfaction
          ease: 'power3.inOut'
        })
        .to(containerRef.current, {
          opacity: 0,
          duration: 1.0,
          ease: 'power2.inOut',
          onComplete: () => {
            setIsComplete(true);
            window.dispatchEvent(new Event('landing-animation-complete'));
          }
        });
    }
  }, { dependencies: [progress, isModelReady, active] });

  if (isComplete) return null;

  return (
    <div 
      ref={containerRef}
      className="fixed top-0 left-0 w-full h-full bg-[#050505] z-[9999] flex items-center justify-center pointer-events-none"
    >
      <div 
        ref={textRef}
        className="font-[family-name:var(--font-heading)] text-white text-[clamp(2rem,6vw,4rem)] tracking-widest tabular-nums"
        style={{ opacity: 0, filter: 'blur(20px)' }}
      >
        0%
      </div>
    </div>
  );
}
