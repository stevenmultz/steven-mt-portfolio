'use client';

import { useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { CONTACT_INFO } from '@/constants/data';

export default function WhatsAppFloat() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Initial state (Blur & Hidden)
    gsap.set(containerRef.current, { opacity: 0, filter: 'blur(6px)' });
    
    let stTween: gsap.core.Tween;

    const handleLandingComplete = () => {
      gsap.to(containerRef.current, {
        opacity: 1,
        filter: 'blur(0px)',
        duration: 3,
        ease: 'power3.out',
        onComplete: () => {
          // Fade out scrubbed with scroll when footer appears
          stTween = gsap.to(containerRef.current, {
            opacity: 0,
            filter: 'blur(6px)',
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
      if (stTween) stTween.kill();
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
            {/* Official WhatsApp logo SVG */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.37 5.07L2 22l5.05-1.34A9.94 9.94 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm0 18c-1.66 0-3.21-.46-4.54-1.25l-.32-.19-3 .79.81-2.93-.21-.33A7.94 7.94 0 0 1 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8zm4.29-5.77c-.23-.12-1.37-.68-1.58-.75-.21-.08-.37-.12-.52.12-.16.23-.61.75-.75.91-.14.15-.28.17-.51.06-.23-.12-.98-.36-1.87-1.15-.69-.62-1.16-1.38-1.3-1.61-.13-.23-.01-.36.1-.47.1-.1.23-.26.35-.39.12-.13.16-.23.23-.38.08-.15.04-.29-.02-.41-.06-.12-.52-1.25-.71-1.72-.19-.45-.38-.39-.52-.4h-.44c-.15 0-.41.06-.62.29s-.82.8-.82 1.95.84 2.26.96 2.41c.12.16 1.66 2.53 4.02 3.55.56.24 1 .39 1.34.5.56.18 1.07.15 1.48.09.45-.07 1.37-.56 1.56-1.1.19-.54.19-1.01.14-1.1-.06-.1-.22-.16-.46-.28z"/>
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
