'use client';

import { useRef } from 'react';
import dynamic from 'next/dynamic';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { APP_EVENTS } from '@/lib/events';
import { SECTION_IDS, STUDIO_NAME } from '@/constants/site';

const HorseHero = dynamic(() => import('../3d/HorseHero'), { ssr: false });

const FLICKER_FRAMES = [
  { opacity: 0.8, duration: 0.05 },
  { opacity: 0.1, duration: 0.05 },
  { opacity: 1.0, duration: 0.05 },
  { opacity: 0.3, duration: 0.05 },
  { opacity: 1.0, duration: 0.05 },
  { opacity: 0.2, duration: 0.05 },
  { opacity: 1.0, duration: 0.4, ease: 'power2.out' }
];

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

      gsap.set(['.scroll-indicator-wrapper', '.hero-center-text', '.hero-left-text', '.hero-right-text'], { opacity: 0 });

      let hasHeroRun = false;
      const runHeroEntrance = () => {
        if (hasHeroRun) return;
        hasHeroRun = true;

        const heroTl = gsap.timeline({
          delay: 0.15,
          onComplete: () => {
            // After entrance finishes, configure scroll-triggered fade out (pure fade away)
            gsap.to(['.hero-center-text', '.hero-left-text', '.hero-right-text'], {
              opacity: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: heroRef.current,
                start: 'top top',
                end: '18% top',
                scrub: true,
              }
            });

            gsap.to('.scroll-indicator-wrapper', {
              opacity: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: heroRef.current,
                start: 'top top',
                end: '25% top',
                scrub: true,
              }
            });
          }
        });

        // 1. Center text: YOUR DIGITAL COMPANION flickers on first
        heroTl.to('.hero-center-text', {
          keyframes: FLICKER_FRAMES,
          clearProps: 'opacity',
        }, 0);

        // 2. Left: MULA flickers on
        heroTl.to('.hero-left-text', {
          keyframes: FLICKER_FRAMES,
          clearProps: 'opacity',
        }, 0.1);

        // 3. Right: Studio description flickers on
        heroTl.to('.hero-right-text', {
          keyframes: FLICKER_FRAMES,
          clearProps: 'opacity',
        }, 0.2);

        // 4. Scroll indicator flickers on
        heroTl.to('.scroll-indicator-wrapper', {
          keyframes: FLICKER_FRAMES,
          clearProps: 'opacity',
        }, 0.3);
      };

      window.addEventListener(APP_EVENTS.HORSE_SIDEVIEW_READY, runHeroEntrance);
      const heroFallbackTimer = setTimeout(runHeroEntrance, 4200);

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
        clearTimeout(heroFallbackTimer);
        window.removeEventListener(APP_EVENTS.HORSE_SIDEVIEW_READY, runHeroEntrance);
        lightAnim.kill();
      };
    }
  }, { scope: heroRef });

  return (
    <div
      id={SECTION_IDS.HOME}
      ref={heroRef}
      className="w-full h-[100svh] pointer-events-auto overflow-hidden bg-[var(--color-white)]"
      style={{
        position: 'relative',
        zIndex: 'var(--z-hero)' as unknown as number,
      }}
    >
      {/* ── 3D Canvas layer (bottom) ── */}
      <div
        ref={bgRef}
        className="absolute top-0 left-0 w-full h-full"
      >
        <HorseHero />

        {/* Center of page: YOUR DIGITAL COMPANION IS HERE (Inverted mix-blend-difference with 3D canvas) */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none px-4"
          style={{ mixBlendMode: 'difference' }}
        >
          <div
            className="hero-center-text inline-block max-w-full"
            style={{ opacity: 0 }}
          >
            <p
              style={{
                fontFamily: 'var(--font-switzer)',
                color: 'var(--color-white)',
                textShadow: 'none',
              }}
              className="text-xs sm:text-xs md:text-sm lg:text-base uppercase font-[700] leading-tight m-0 select-none tracking-[0.35em] sm:tracking-[0.5em] pl-[0.35em] sm:pl-[0.5em] text-center"
            >
              YOUR DIGITAL COMPANION
            </p>
          </div>
        </div>
      </div>

      {/* ── UI text layer (always above 3D horse, inverted like YOUR DIGITAL COMPANION) ── */}
      <div className="absolute inset-0 w-full h-full pointer-events-none" style={{ mixBlendMode: 'difference' }}>

        {/* Bottom Content Bar: Aligned to global .container and .grid-12 */}
        <div className="container absolute bottom-8 md:bottom-12 left-1/2 -translate-x-1/2 w-full">
          <div className="grid-12 items-end gap-y-3 md:gap-y-0">
            {/* Left (Mobile: Center): MULA Studio Name */}
            <div className="col-span-12 md:col-span-4 flex justify-center md:justify-start items-center md:items-end">
              <div
                className="hero-left-text text-center md:text-left"
                style={{ opacity: 0 }}
              >
                <span
                  style={{ fontFamily: 'var(--font-digital, "KK Topo", sans-serif)' }}
                  className="text-2xl leading-none font-[700] md:font-[600] tracking-[-0.5px] text-[var(--color-white)] uppercase inline-block [text-shadow:none]"
                >
                  {STUDIO_NAME}
                </span>
              </div>
            </div>

            {/* Bottom Center: Scroll Indicator (Desktop only) */}
            <div className="hidden md:flex md:col-span-4 justify-center items-end">
              <div
                className="scroll-indicator-wrapper flex flex-col items-center"
                style={{ opacity: 0 }}
              >
                <div className="w-[2px] h-12 bg-[var(--color-white)]/30 relative overflow-hidden rounded-full">
                  <div className="scroll-indicator-light absolute top-0 left-0 w-full h-[12px] bg-[var(--color-white)] shadow-[0_0_8px_rgba(255,255,255,0.8)] rounded-full" />
                </div>
              </div>
            </div>

            {/* Right (Mobile: Center below MULA): Studio Description */}
            <div className="col-span-12 md:col-span-4 md:col-start-9 flex flex-col items-center md:items-end text-center md:text-right">
              <div
                className="hero-right-text max-w-[280px] md:max-w-[270px] lg:max-w-[310px]"
                style={{ opacity: 0 }}
              >
                <p className="font-body text-label leading-[1.5] text-[var(--color-white)] m-0 font-medium md:font-normal">
                  A Full-Cycle Digital Studio for Brands Ready to Go Further Online. One Team, from Research to Launch.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
