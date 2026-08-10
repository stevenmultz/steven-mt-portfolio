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
  const textRef = useRef<HTMLElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Set initial state to hidden so it's ready for the entrance
    gsap.set(textRef.current, { opacity: 0, filter: 'blur(24px)', scale: 1.05 });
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
      gsap.fromTo('.arrow-fill-line',
        { y: -15 },
        { y: 40, duration: 1.5, ease: 'power2.inOut', repeat: -1 }
      );
    };

    // Main initial entrance (syncs precisely when loading screen fades out)
    const handleLandingComplete = () => playEntrance();
    window.addEventListener('landing-animation-complete', handleLandingComplete);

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

    // Custom X-Ray Cursor Logic
    gsap.set(cursorRef.current, { xPercent: -50, yPercent: -50, scale: 0, opacity: 0 });
    
    const xTo = gsap.quickTo(cursorRef.current, "x", { duration: 0.15, ease: "power3" });
    const yTo = gsap.quickTo(cursorRef.current, "y", { duration: 0.15, ease: "power3" });
    
    const handleMouseMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const handleMouseEnter = () => {
      gsap.to(cursorRef.current, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.5)" });
    };

    const handleMouseLeave = () => {
      gsap.to(cursorRef.current, { scale: 0, opacity: 0, duration: 0.3, ease: "power2.in" });
    };

    window.addEventListener('mousemove', handleMouseMove);
    
    const textEl = textRef.current;
    if (textEl) {
      textEl.addEventListener("mouseenter", handleMouseEnter);
      textEl.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      window.removeEventListener('landing-animation-complete', handleLandingComplete);
      window.removeEventListener('mousemove', handleMouseMove);
      if (textEl) {
        textEl.removeEventListener("mouseenter", handleMouseEnter);
        textEl.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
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
      <div className="container grid grid-cols-12 gap-4 items-center w-full max-w-[1440px] mx-auto px-[var(--layout-padding-x)]">
        
        {/* Spacer kiri (3 Kolom) - Sama seperti Logo Navbar */}
        <div className="hidden md:block md:col-span-3 lg:col-span-3"></div>

        {/* Teks MULATAMA (6 Kolom di tengah) - Sama seperti Web Dev Info */}
        <div className="col-span-12 md:col-span-6 lg:col-span-6 flex justify-center items-center w-full" style={{ containerType: 'inline-size' }}>
          <TextLogo 
            ref={textRef}
            as="h1"
            className="text-center w-full whitespace-nowrap text-[12cqw] md:text-[21cqw]"
          />
        </div>

        {/* Spacer kanan (3 Kolom) - Sama seperti Menu Navbar */}
        <div className="hidden md:block md:col-span-3 lg:col-span-3"></div>
        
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
          <div className="arrow-fill-line absolute top-0 left-0 w-full h-[15px] bg-white rounded-full" />
        </div>
      </div>

      {/* X-Ray Spotlight Cursor */}
      <div 
        ref={cursorRef}
        className="fixed top-0 left-0 w-[120px] h-[120px] md:w-[250px] md:h-[250px] rounded-full bg-white pointer-events-none z-[100]"
        style={{ mixBlendMode: 'difference' }}
      ></div>
    </div>
  );
}


