'use client';

import React, { useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { CONTACT_INFO } from '@/constants/data';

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
          // Fade out scrubbed with scroll when footer appears
          gsap.to(containerRef.current, {
            opacity: 0,
            filter: 'blur(10px)',
            ease: 'none',
            scrollTrigger: {
              trigger: '.footer-simple',
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: 1,
            },
          });
          ScrollTrigger.refresh();
        },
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
            href={`mailto:${CONTACT_INFO.email}`}
            className="floating-btn group relative w-8 h-8 flex items-center justify-center text-white/50 transition-all duration-300 hover:scale-110 bg-transparent"
            aria-label="Email"
          >
            <span className="absolute right-[calc(100%+12px)] text-[10px] font-body font-normal whitespace-nowrap opacity-0 pointer-events-none translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
              Email
            </span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 4H4C2.9 4 2.01 4.9 2.01 6L2 18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4ZM19.6 8.25L12.53 12.67C12.21 12.87 11.79 12.87 11.47 12.67L4.4 8.25C4.15 8.09 4 7.82 4 7.53C4 6.86 4.73 6.46 5.3 6.81L12 11L18.7 6.81C19.27 6.46 20 6.86 20 7.53C20 7.82 19.85 8.09 19.6 8.25Z" />
            </svg>
          </a>



          <a
            href={CONTACT_INFO.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="floating-btn group relative w-8 h-8 flex items-center justify-center text-white/50 transition-all duration-300 hover:scale-110 bg-transparent"
            aria-label="WhatsApp"
          >
            <span className="absolute right-[calc(100%+12px)] text-[10px] font-body font-normal whitespace-nowrap opacity-0 pointer-events-none translate-x-2 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
              Chat
            </span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 2H4C2.9 2 2 2.9 2 4V22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2Z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
