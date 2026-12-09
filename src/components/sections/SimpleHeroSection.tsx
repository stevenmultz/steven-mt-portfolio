'use client';

import { useRef } from 'react';
import dynamic from 'next/dynamic';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { APP_EVENTS } from '@/lib/events';
import { EASE, FLICKER_KEYFRAMES_ENTRANCE } from '@/lib/animation';
import { SECTION_IDS, STUDIO_NAME } from '@/constants/site';

const HorseHero = dynamic(() => import('../3d/HorseHero'), { ssr: false });

const HERO_MARQUEE_ITEMS = [
  'WEBSITE DEVELOPER',
  'UI/UX DESIGNER',
  'FULLSTACK ENGINEER',
  'SOFTWARE ENGINEER',
  'BASED IN JAKARTA',
] as const;

export default function SimpleHeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!heroRef.current || !bgRef.current) return;

    // Parallax for the 3D Horse (Moves Down)
    gsap.to(bgRef.current, {
      yPercent: 40,
      ease: EASE.NONE,
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    gsap.set(
      ['.scroll-indicator-wrapper', '.hero-left-text', '.hero-right-text', '.hero-marquee-wrapper'],
      { opacity: 0 }
    );

    let hasHeroRun = false;
    const runHeroEntrance = () => {
      if (hasHeroRun) return;
      hasHeroRun = true;

      const heroTl = gsap.timeline({
        delay: 0.15,
        onComplete: () => {
          // After entrance finishes, configure scroll-triggered fade out
          gsap.to(['.hero-left-text', '.hero-right-text', '.hero-marquee-wrapper'], {
            opacity: 0,
            ease: EASE.NONE,
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: '18% top',
              scrub: true,
            },
          });

          gsap.to('.scroll-indicator-wrapper', {
            opacity: 0,
            ease: EASE.NONE,
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: '25% top',
              scrub: true,
            },
          });
        },
      });

      // 1. Left: MULA flickers on
      heroTl.to(
        '.hero-left-text',
        {
          keyframes: FLICKER_KEYFRAMES_ENTRANCE,
          clearProps: 'opacity',
        },
        0
      );

      // 2. Right: Tagline flickers on
      heroTl.to(
        '.hero-right-text',
        {
          keyframes: FLICKER_KEYFRAMES_ENTRANCE,
          clearProps: 'opacity',
        },
        0.15
      );

      // 3. Scroll indicator flickers on
      heroTl.to(
        '.scroll-indicator-wrapper',
        {
          keyframes: FLICKER_KEYFRAMES_ENTRANCE,
          clearProps: 'opacity',
        },
        0.25
      );

      // 4. Background marquee appears last, after all foreground hero elements
      heroTl.to(
        '.hero-marquee-wrapper',
        {
          opacity: 1,
          duration: 0.9,
          ease: EASE.POWER2_OUT,
          clearProps: 'opacity',
        },
        '>'
      );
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
        '100%': { opacity: 0, y: 48 },
      },
    });

    return () => {
      clearTimeout(heroFallbackTimer);
      window.removeEventListener(APP_EVENTS.HORSE_SIDEVIEW_READY, runHeroEntrance);
      lightAnim.kill();
    };
  }, { scope: heroRef });

  return (
    <div
      id={SECTION_IDS.HOME}
      ref={heroRef}
      className="w-full h-[100svh] relative z-[var(--z-hero)] pointer-events-auto overflow-hidden bg-[var(--color-white)]"
    >
      {/* ── 3D Canvas layer (bottom) ── */}
      <div
        ref={bgRef}
        className="absolute top-0 left-0 w-full h-full"
      >
        {/* Looping right-to-left marquee behind the 3D horse */}
        <div
          className="hero-marquee-wrapper absolute inset-0 z-0 flex items-center overflow-hidden pointer-events-none select-none"
          style={{ opacity: 0 }}
          aria-hidden="true"
        >
          <div className="hero-marquee-track">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center shrink-0">
                {HERO_MARQUEE_ITEMS.map((item) => (
                  <span key={`${dup}-${item}`} className="hero-marquee-text inline-flex items-center">
                    <span>{item}</span>
                    <span className="w-1.5 h-1.5 bg-current inline-block mx-6 md:mx-10 -translate-y-[1px]" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 3D Horse & Birds rendered on transparent canvas above the marquee */}
        <div className="relative z-10 w-full h-full">
          <HorseHero />
        </div>
      </div>

      {/* ── UI text layer (always above 3D horse, inverted with mix-blend-difference) ── */}
      <div className="absolute inset-0 w-full h-full pointer-events-none" style={{ mixBlendMode: 'difference' }}>
        {/* Bottom Content Bar: Aligned to global .container and .grid-12 */}
        <div className="container absolute bottom-10 md:bottom-14 left-1/2 -translate-x-1/2 w-full">
          <div className="grid-12 items-end gap-y-4 md:gap-y-0">
            {/* Left (Mobile: Center): MULA Studio Name */}
            <div className="col-span-12 md:col-span-4 flex justify-center md:justify-start items-center md:items-end">
              <div
                className="hero-left-text text-center md:text-left"
                style={{ opacity: 0 }}
              >
                <span className="hero-display text-[var(--color-white)] inline-block">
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

            {/* Right (Mobile: Center below MULA): Portfolio Tagline */}
            <div className="col-span-12 md:col-span-4 md:col-start-9 flex flex-col items-center md:items-end text-center md:text-right">
              <div
                className="hero-right-text"
                style={{ opacity: 0 }}
              >
                <p className="hero-tagline text-[var(--color-white)] m-0 max-w-none">
                  A PORTFOLIO BY STEVEN MULYA
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
