"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function WhatsAppFloat() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Initial state (Blur & Hidden)
    gsap.set(containerRef.current, { opacity: 0, filter: 'blur(16px)' });

    const handleLandingComplete = () => {
      gsap.to(containerRef.current, {
        opacity: 1,
        filter: 'blur(0px)',
        duration: 3,
        ease: 'power3.out',
        onComplete: () => {
          // Fade out and blur smoothly scrubbed with scroll
          gsap.to(containerRef.current, {
            opacity: 0,
            filter: 'blur(10px)',
            ease: 'none',
            scrollTrigger: {
              trigger: '.footer-simple',
              start: 'top bottom', // Mulai persis saat ujung atas footer menyentuh bawah layar
              end: 'bottom bottom', // Selesai saat footer sepenuhnya mentok
              scrub: 1, // Memberikan efek smooth delay 1 detik (sangat halus)
            }
          });
          // Refresh trigger positions after creating
          ScrollTrigger.refresh();
        }
      });
    };

    window.addEventListener('landing-animation-complete', handleLandingComplete);

    return () => {
      window.removeEventListener('landing-animation-complete', handleLandingComplete);
    };
  }, { scope: containerRef });

  return (
    <div className="fixed inset-0 pointer-events-none z-[80] hidden md:flex justify-center">
      <div className="container relative w-full h-full mx-auto">
        <div ref={containerRef} className="absolute right-[var(--layout-padding-x)] top-1/2 -translate-y-1/2 flex flex-col items-center gap-3 pointer-events-auto mix-blend-difference">
          <a 
            href="mailto:stevenmulya@gmail.com"
            className="group relative w-8 h-8 border border-white/20 flex items-center justify-center text-white/50 hover:text-white hover:border-white transition-all duration-300 hover:scale-110 bg-transparent"
            aria-label="Email"
          >
            <span className="absolute right-[calc(100%+12px)] text-[10px] font-body font-normal whitespace-nowrap opacity-0 pointer-events-none translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 text-white">
              stevenmulya@gmail.com
            </span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect width="20" height="16" x="2" y="4" rx="2"/>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
            </svg>
          </a>
          
          {/* Garis Pembatas */}
          <div className="w-[1px] h-6 bg-white/30"></div>
          
          <a 
            href="https://wa.me/6287773298907" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group relative w-8 h-8 border border-white/20 flex items-center justify-center text-white/50 hover:text-white hover:border-white transition-all duration-300 hover:scale-110 bg-transparent"
            aria-label="WhatsApp"
          >
            <span className="absolute right-[calc(100%+12px)] text-[10px] font-body font-normal whitespace-nowrap opacity-0 pointer-events-none translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 text-white">
              +62 877-7329-8907
            </span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
