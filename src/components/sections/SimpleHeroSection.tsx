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
  const arrowFillRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const isMobile = window.innerWidth <= 768;
    // Set initial state to hidden so it's ready for the entrance
    gsap.set(textRef.current, { opacity: 0, filter: isMobile ? 'blur(0px)' : 'blur(24px)', scale: 1.05 });
    gsap.set(arrowRef.current, { opacity: 0, y: -20 });

    const playEntrance = () => {
      gsap.to(textRef.current, {
        opacity: 1,
        filter: 'blur(0px)',
        scale: 1,
        duration: 3,
        ease: 'power3.out',
        overwrite: 'auto'
      });
      
      // Animate Arrow Entrance
      gsap.to(arrowRef.current, { 
        opacity: 1, y: 0, duration: 1.5, ease: 'power3.out', delay: 1, overwrite: 'auto' 
      });
      
      // Loop Line Falling Animation
      gsap.fromTo(arrowFillRef.current,
        { y: -15 },
        { y: 40, duration: 1.5, ease: 'power2.inOut', repeat: -1 }
      );
    };

    // Main initial entrance (syncs precisely when loading screen fades out)
    window.addEventListener('landing-animation-complete', playEntrance);

    ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top -60%', // Trigger saat teks MULATAMA (di tengah 50vh) sudah keluar batas atas layar
      onEnter: () => {
        // Fade out dengan lebih lambat dan elegan saat sudah di luar layar
        gsap.to(textRef.current, {
          opacity: 0,
          filter: isMobile ? 'blur(0px)' : 'blur(16px)',
          scale: 0.95,
          duration: 2,
          ease: 'power3.inOut',
          overwrite: 'auto'
        });
      },
      onLeaveBack: () => {
        gsap.to(textRef.current, {
          opacity: 1,
          filter: 'blur(0px)',
          scale: 1,
          duration: 2,
          ease: 'power3.out',
          overwrite: 'auto'
        });
      }
    });

    // Arrow fade out on scroll
    ScrollTrigger.create({
      start: "10px top", // Segera menghilang saat mulai scroll
      onEnter: () => gsap.to(arrowRef.current, { opacity: 0, duration: 0.3, ease: 'power2.out', overwrite: 'auto' }),
      onLeaveBack: () => gsap.to(arrowRef.current, { opacity: 1, duration: 0.5, ease: 'power2.in', overwrite: 'auto' })
    });

    return () => {
      window.removeEventListener('landing-animation-complete', playEntrance);
    };
  }, { scope: containerRef });

  return (
    <div 
      ref={containerRef}
      className="flex items-center justify-center w-full h-[70svh] md:h-[100svh] pointer-events-none overflow-hidden"
      style={{ 
        position: 'relative', 
        zIndex: 50, 
        perspective: '1000px'
      }}
    >
      <div className="container grid grid-cols-12 gap-4 items-center w-full max-w-[1440px] mx-auto px-[var(--layout-padding-x)]">
        
        {/* Spacer kiri (2 Kolom) */}
        <div className="hidden md:block md:col-span-2 lg:col-span-2"></div>

        {/* Teks MULATAMA (8 Kolom di tengah) */}
        <div className="col-span-12 md:col-span-8 lg:col-span-8 flex justify-center items-center w-full" style={{ containerType: 'inline-size' }}>
          <TextLogo 
            ref={textRef}
            as="h1"
            className="text-center w-full whitespace-nowrap text-[12cqw] md:text-[10cqw] tracking-[-0.02em]"
          />
        </div>

        {/* Spacer kanan (2 Kolom) */}
        <div className="hidden md:block md:col-span-2 lg:col-span-2"></div>
        
      </div>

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
        <div className="w-[2px] h-[40px] bg-white/20 relative overflow-hidden rounded-full">
          {/* Garis putih kecil yang jatuh ke bawah secara berulang */}
          <div ref={arrowFillRef} className="arrow-fill-line absolute top-0 left-0 w-full h-[15px] bg-white rounded-full" />
        </div>
      </div>

    </div>
  );
}


