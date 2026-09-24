'use client';

import { useRef } from 'react';
import dynamic from 'next/dynamic';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';

const HorseHeroAscii = dynamic(() => import('../3d/HorseHeroAscii'), { ssr: false });

export default function SimpleHeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (heroRef.current && bgRef.current) {
      // Parallax for the 3D Horse (Moves Down)
      gsap.to(bgRef.current, {
        yPercent: 40,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });
      
      // Hero text: slides DOWN and fades out quickly before MULA 3D overlaps it
      gsap.to('.hero-text-up', {
        y: 40,   // Drops down (away from MULA horse above)
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '12% top', // Very fast — gone well before MULA horse reaches it
          scrub: true,
        }
      });

      // Fade out for Scroll Indicator
      gsap.to('.scroll-indicator-wrapper', {
        opacity: 0,
        y: 50, // Move down slightly
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: '30% top', // Fade out quickly
          scrub: true,
        }
      });
    }

    // Scroll Indicator Light Animation
    gsap.fromTo('.scroll-indicator-light',
      { y: -20, opacity: 0 },
      { 
        y: 48, // Travel down the 48px line
        opacity: 1, 
        duration: 1.5, 
        ease: 'power1.inOut', 
        repeat: -1,
        keyframes: {
          '0%': { opacity: 0, y: -10 },
          '30%': { opacity: 1 },
          '70%': { opacity: 1 },
          '100%': { opacity: 0, y: 48 }
        }
      }
    );
  }, { scope: heroRef });

  return (
    <div
      ref={heroRef}
      className="w-full h-[100svh] pointer-events-none overflow-hidden"
      style={{
        position: 'relative',
        zIndex: 10,
      }}
    >
      <div 
        ref={bgRef} 
        className="absolute top-0 left-0 w-full h-full will-change-transform"
      >
        <HorseHeroAscii />
      </div>
        
      {/* Studio Info: Centered below MULA on mobile, bottom-left on desktop */}
      <div 
        className="hero-text-up absolute top-[48vh] md:top-auto md:bottom-12 left-1/2 md:left-[5vw] -translate-x-1/2 md:translate-x-0 text-center md:text-left text-ivory text-[9px] md:text-label uppercase tracking-widest font-heading max-w-[150px] md:max-w-none"
      >
        FULL-CYCLE DIGITAL STUDIO
      </div>

      {/* Bottom Center: Scroll Indicator */}
      <div 
        className="scroll-indicator-wrapper absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <div className="w-[2px] h-12 bg-ivory/20 relative overflow-hidden rounded-full">
          <div className="scroll-indicator-light absolute top-0 left-0 w-full h-[12px] bg-ivory shadow-[0_0_8px_rgba(247,245,240,0.8)] rounded-full" />
        </div>
      </div>

      {/* Bottom Right: Location / Signature (Hidden on mobile) */}
      <div 
        className="hero-text-up absolute bottom-8 md:bottom-12 right-[5vw] text-right text-ivory text-[9px] md:text-label uppercase tracking-widest font-heading max-w-[120px] md:max-w-none hidden md:block"
      >
        BY STEVEN MULYA
      </div>
    </div>
  );
}
