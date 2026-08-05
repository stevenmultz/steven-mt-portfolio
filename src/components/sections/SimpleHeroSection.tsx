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
  const arrowRef = useRef<HTMLDivElement>(null);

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
      
      // Animate Arrow Entrance
      gsap.fromTo(arrowRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 1.5, ease: 'power3.out', delay: delay + 1, overwrite: 'auto' }
      );
      
      // Loop Line Falling Animation
      gsap.fromTo('.arrow-fill-line',
        { y: -15 },
        { y: 40, duration: 1.5, ease: 'power2.inOut', repeat: -1 }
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

    // Arrow fade out on scroll
    ScrollTrigger.create({
      start: "10px top", // Segera menghilang saat mulai scroll
      onEnter: () => gsap.to(arrowRef.current, { opacity: 0, duration: 0.3, ease: 'power2.out', overwrite: 'auto' }),
      onLeaveBack: () => gsap.to(arrowRef.current, { opacity: 1, duration: 0.5, ease: 'power2.in', overwrite: 'auto' })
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

      <div 
        ref={arrowRef}
        className="hero-scroll-arrow flex flex-col items-center pointer-events-none"
        style={{
          position: 'absolute',
          bottom: '8vh',
          left: '50%',
          transform: 'translateX(-50%)',
          opacity: 0,
          zIndex: 60
        }}
      >
        <div className="w-[1px] h-[40px] bg-white/20 relative overflow-hidden">
          {/* Garis putih kecil yang jatuh ke bawah secara berulang */}
          <div className="arrow-fill-line absolute top-0 left-0 w-full h-[15px] bg-white" />
        </div>
      </div>

    </div>
  );
}
