"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import TextLogo from '../ui/TextLogo';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function SimpleHeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const playEntrance = (delay = 0) => {
      gsap.fromTo(textRef.current,
        { 
          opacity: 0, 
          filter: 'blur(24px)',
          scale: 1.05
        },
        {
          opacity: 1,
          filter: 'blur(0px)',
          scale: 1,
          duration: 3,
          ease: 'power3.out',
          delay: delay,
          overwrite: 'auto'
        }
      );
    };

    // Main initial entrance (with loading screen delay)
    playEntrance(2.9);

    ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top -60%', // Trigger saat teks MULATAMA (di tengah 50vh) sudah keluar batas atas layar
      onEnter: () => {
        // Fade out dengan lebih lambat dan elegan saat sudah di luar layar
        gsap.to(textRef.current, {
          opacity: 0,
          filter: 'blur(16px)',
          scale: 0.95,
          duration: 2,
          ease: 'power3.inOut',
          overwrite: 'auto'
        });
      },
      onLeaveBack: () => {
        // Play elegant entrance again when returning to top (no delay needed here)
        playEntrance(0);
      }
    });
  }, { scope: containerRef });

  return (
    <div 
      ref={containerRef}
      className="flex items-center justify-center w-full h-[100svh] pointer-events-none overflow-hidden"
      style={{ 
        position: 'relative', 
        zIndex: 50, 
        perspective: '1000px'
      }}
    >
      <TextLogo 
        ref={textRef}
        as="h1"
        className="type-hero text-center"
      />
    </div>
  );
}
