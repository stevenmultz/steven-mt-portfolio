'use client';

import React, { useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { COLORS } from '@/constants/colors';
import { BREAKPOINTS } from '@/constants/breakpoints';

export default function SimpleHeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);
  const arrowFillRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Use centralized constant instead of hardcoded 768
    const isMobile = window.innerWidth <= BREAKPOINTS.MOBILE_CSS;

    // Reduced blur: 10px (down from 24px) � still visible but ~80% lighter on GPU.
    // filter:blur() forces repaint per frame; large values are expensive.
    gsap.set(textRef.current, { opacity: 0, filter: isMobile ? 'blur(0px)' : 'blur(10px)', scale: 1.02 });
    gsap.set(arrowRef.current, { opacity: 0, y: -20 });

    const playEntrance = () => {
      gsap.to(textRef.current, {
        opacity: 1,
        filter: 'blur(0px)',
        scale: 1,
        duration: 3,
        ease: 'power3.out',
        overwrite: 'auto',
      });

      gsap.to(arrowRef.current, {
        opacity: 1, y: 0, duration: 1.5, ease: 'power3.out', delay: 1, overwrite: 'auto',
      });

      gsap.fromTo(
        arrowFillRef.current,
        { y: -15 },
        { y: 40, duration: 1.5, ease: 'power2.inOut', repeat: -1 }
      );
    };

    window.addEventListener('landing-animation-complete', playEntrance);

    // Arrow fade out on scroll
    ScrollTrigger.create({
      start: '10px top',
      onEnter: () => gsap.to(arrowRef.current, { opacity: 0, duration: 0.3, ease: 'power2.out', overwrite: 'auto' }),
      onLeaveBack: () => gsap.to(arrowRef.current, { opacity: 1, duration: 0.5, ease: 'power2.in', overwrite: 'auto' }),
    });

    return () => {
      window.removeEventListener('landing-animation-complete', playEntrance);
    };
  }, { scope: containerRef });

  return (
    <div
      ref={containerRef}
      className="flex items-center justify-center w-full h-[100svh] pointer-events-none overflow-hidden"
      style={{
        position: 'relative',
        zIndex: 50,
        perspective: '1000px',
      }}
    >
      <div className="container grid grid-cols-12 gap-4 items-center w-full max-w-[1440px] mx-auto px-[var(--layout-padding-x)]">

        {/* Spacer left (2 cols) */}
        <div className="hidden md:block md:col-span-2 lg:col-span-2" />

        {/* MULATAMA text (8 cols centered) */}
        <div
          ref={textRef}
          className="col-span-12 md:col-span-8 lg:col-span-8 flex flex-col justify-center items-center w-full relative"
          style={{ containerType: 'inline-size' }}
        >
          {/* Top Label */}
          <div className="absolute bottom-full mb-6 flex flex-col text-center opacity-60 text-[10px] md:text-xs font-heading uppercase tracking-[0.3em]">
            EST. 2025
          </div>

          <h1
            className="transform-gpu text-center w-full whitespace-nowrap text-[12cqw] md:text-[10cqw] tracking-[-0.02em]"
            style={{
              fontFamily: 'var(--font-digital, "KK Topo", sans-serif)',
              fontWeight: 'normal',
              color: '#ffffff',
              lineHeight: 1,
            }}
          >
            <span className="leading-none block">MULATAMA</span>
          </h1>

          {/* Subtitle */}
          <div className="absolute top-full mt-6 flex flex-col text-center opacity-80 text-label font-heading uppercase tracking-wider leading-snug">
            <span className="opacity-60 text-[10px] md:text-xs">MADE BY</span>
            <a
              href="https://www.linkedin.com/in/steven-mulya-tjendratama"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-link-hover hover:opacity-100 transition-opacity duration-300"
              style={{ color: COLORS.ASCII_BRIGHT }}
            >
              STEVEN MULYA
            </a>
          </div>
        </div>

        {/* Spacer right (2 cols) */}
        <div className="hidden md:block md:col-span-2 lg:col-span-2" />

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
          zIndex: 60,
        }}
      >
        <div className="w-[2px] h-[40px] bg-white/20 relative overflow-hidden rounded-full">
          <div ref={arrowFillRef} className="arrow-fill-line absolute top-0 left-0 w-full h-[15px] bg-white rounded-full" />
        </div>
      </div>

    </div>
  );
}
