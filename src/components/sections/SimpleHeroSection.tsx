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
      
      // Parallax for Bottom Texts (Moves Up)
      gsap.to('.hero-text-up', {
        y: -100, // Move 100px upwards
        opacity: 0, // Fade out as it goes up
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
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
        
      {/* Bottom Left: Studio Info */}
      <div 
        className="hero-text-up absolute bottom-8 md:bottom-12 left-[5vw] text-left text-ivory text-[9px] md:text-label uppercase tracking-widest font-heading max-w-[120px] md:max-w-none"
      >
        FULL-CYCLE DIGITAL STUDIO
      </div>

      {/* Bottom Center: Scroll Indicator */}
      <div 
        className="absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <div className="w-[1px] h-12 bg-ivory/20 relative overflow-hidden">
          <div className="scroll-indicator-light absolute top-0 left-0 w-full h-[12px] bg-ivory shadow-[0_0_8px_rgba(247,245,240,0.8)] rounded-full" />
        </div>
      </div>

      {/* Bottom Right: Location / Signature */}
      <div 
        className="hero-text-up absolute bottom-8 md:bottom-12 right-[5vw] text-right text-ivory text-[9px] md:text-label uppercase tracking-widest font-heading max-w-[120px] md:max-w-none"
      >
        BY STEVEN MULYA
      </div>
    </div>
  );
}
