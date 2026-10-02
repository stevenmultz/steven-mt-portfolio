'use client';

import { useRef } from 'react';
import dynamic from 'next/dynamic';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { BREAKPOINTS } from '@/constants/breakpoints';
import { APP_EVENTS } from '@/lib/events';
import { SECTION_IDS } from '@/constants/site';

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

      gsap.set(['.scroll-indicator-wrapper', '.hero-text-up'], { opacity: 0, y: 20 });

      const handleLandingComplete = () => {
        // Fade in the hero text and scroll indicator during camera orbit
        gsap.to(['.scroll-indicator-wrapper', '.hero-text-up'], {
          opacity: 1,
          y: 0,
          duration: 1.5,
          delay: 3.5,
          stagger: 0.2,
          ease: 'power3.out',
          onComplete: () => {
            // After they fade in, set up their scroll triggers to fade them out on scroll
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
          }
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
      id={SECTION_IDS.HOME}
      ref={heroRef}
      className="w-full h-[100svh] pointer-events-none overflow-hidden bg-[var(--color-white)]"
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
      <div className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 6 }}>
        
        {/* SEO Headline: visually hidden but readable by screen readers */}
        <h1 className="sr-only">MULA - Full-Cycle Digital Studio & Your Digital Companion</h1>

        {/* Studio Info: Bottom-left on desktop */}
        <div
          className="hero-text-up absolute bottom-12 left-[5vw] text-left text-[var(--color-silver)] text-label uppercase tracking-widest font-switzer font-bold max-w-none hidden md:block"
          style={{ opacity: 0, transform: 'translateY(20px)' }}
        >
          FULL-CYCLE DIGITAL STUDIO
        </div>

        {/* Bottom Center: Scroll Indicator */}
        <div
          className="scroll-indicator-wrapper absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center mix-blend-difference"
          style={{ opacity: 0, transform: 'translateY(20px)' }}
        >
          <div className="w-[2px] h-12 bg-[var(--color-white)]/30 relative overflow-hidden rounded-full">
            <div className="scroll-indicator-light absolute top-0 left-0 w-full h-[12px] bg-[var(--color-white)] shadow-[0_0_8px_rgba(255,255,255,0.8)] rounded-full" />
          </div>
        </div>

        {/* Bottom Right: Location / Signature */}
        <div
          className="hero-text-up absolute bottom-8 md:bottom-12 right-[5vw] text-right text-[var(--color-silver)] text-label uppercase tracking-widest font-switzer font-bold max-w-[120px] md:max-w-none md:block"
          style={{ opacity: 0, transform: 'translateY(20px)' }}
        >
          YOUR DIGITAL COMPANION
        </div>
      </div>
    </div>
  );
}
