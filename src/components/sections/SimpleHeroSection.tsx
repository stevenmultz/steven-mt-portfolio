'use client';

import { useRef } from 'react';
import dynamic from 'next/dynamic';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { BREAKPOINTS } from '@/constants/breakpoints';
import { APP_EVENTS } from '@/lib/events';

const HorseHero = dynamic(() => import('../3d/HorseHero'), { ssr: false });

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

      gsap.set(['.scroll-indicator-wrapper', '.hero-text-up'], { opacity: 0 });

      const handleLandingComplete = () => {
        // We wait for the sequential flicker from Navbar.tsx to finish (delay 6.5 + stagger times + animation duration)
        // 6.5 + (5 * 0.15) + 0.8 ≈ 8.05s. Let's initialize ScrollTrigger at 8.5s.
        gsap.delayedCall(8.5, () => {
          // Initialize ScrollTriggers AFTER elements are fully visible (opacity 1)
          
          // Fade out for Scroll Indicator
          gsap.to('.scroll-indicator-wrapper', {
            opacity: 0,
            y: 50,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: '30% top',
              scrub: true,
            }
          });

          // Hero text scroll animation — desktop only.
          const mm = gsap.matchMedia();
          mm.add(`(min-width: ${BREAKPOINTS.MOBILE_CSS + 1}px)`, () => {
            gsap.to('.hero-text-up', {
              y: 40,
              opacity: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: heroRef.current,
                start: 'top top',
                end: '12% top',
                scrub: true,
              }
            });
          });
        });
      };

      window.addEventListener(APP_EVENTS.LANDING_COMPLETE, handleLandingComplete);

      const lightAnim = gsap.to('.scroll-indicator-light', {
        duration: 1.5,
        ease: 'power1.inOut',
        repeat: -1,
        keyframes: {
          '0%': { opacity: 0, y: -10 },
          '30%': { opacity: 1 },
          '70%': { opacity: 1 },
          '100%': { opacity: 0, y: 48 }
        }
      });

      return () => {
        window.removeEventListener(APP_EVENTS.LANDING_COMPLETE, handleLandingComplete);
        lightAnim.kill();
      };
    }
  }, { scope: heroRef });

  return (
    <div
      ref={heroRef}
      className="w-full h-[100svh] pointer-events-none overflow-hidden bg-[var(--color-ivory)]"
      style={{
        position: 'relative',
        zIndex: 'var(--z-hero)' as unknown as number,
      }}
    >
      {/* ── 3D Canvas layer (bottom) ── */}
      <div
        ref={bgRef}
        className="absolute top-0 left-0 w-full h-full will-change-transform"
      >
        <HorseHero />
      </div>

      {/* ── UI text layer (always above glass) ── */}
      <div className="absolute inset-0 w-full h-full" style={{ zIndex: 6 }}>
        {/* Studio Info: Bottom-left on desktop */}
        <div
          className="hero-text-up absolute bottom-12 left-[5vw] text-left text-[var(--color-off-black)] text-label uppercase tracking-widest font-switzer font-normal max-w-none hidden md:block"
        >
          FULL-CYCLE DIGITAL STUDIO
        </div>

        {/* Bottom Center: Scroll Indicator */}
        <div
          className="scroll-indicator-wrapper absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center"
        >
          <div className="w-[2px] h-12 bg-[var(--color-primary)]/20 relative overflow-hidden rounded-full">
            <div className="scroll-indicator-light absolute top-0 left-0 w-full h-[12px] bg-[var(--color-primary)] shadow-[0_0_8px_rgba(44,74,117,0.8)] rounded-full" />
          </div>
        </div>

        {/* Bottom Right: Location / Signature (Hidden on mobile) */}
        <div
          className="hero-text-up absolute bottom-8 md:bottom-12 right-[5vw] text-right text-[var(--color-off-black)] text-label uppercase tracking-widest font-switzer font-normal max-w-[120px] md:max-w-none hidden md:block"
        >
          YOUR DIGITAL COMPANION
        </div>
      </div>
    </div>
  );
}
