'use client';

import { useRef } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { APP_EVENTS } from '@/lib/events';
import { EASE, FLICKER_KEYFRAMES_ENTRANCE } from '@/lib/animation';
import { SECTION_IDS, STUDIO_NAME } from '@/constants/site';

const HorseHero = dynamic(() => import('../3d/HorseHero'), { ssr: false });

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
      ['.scroll-indicator-wrapper', '.hero-left-text', '.hero-right-text'],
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
          gsap.to(['.hero-left-text', '.hero-right-text'], {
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

      // 1. Left: MULAWORKS flickers on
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
        0.1
      );

      // 3. Scroll indicator flickers on
      heroTl.to(
        '.scroll-indicator-wrapper',
        {
          keyframes: FLICKER_KEYFRAMES_ENTRANCE,
          clearProps: 'opacity',
        },
        0.2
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
      className="w-full h-[100svh] relative z-[var(--z-hero)] pointer-events-auto overflow-hidden hero-solar-silver"
    >
      {/* ── 3D Canvas layer (bottom) ── */}
      <div
        ref={bgRef}
        className="absolute top-0 left-0 w-full h-full"
      >
        <HorseHero />
      </div>

      {/* ── UI text layer (always above 3D horse, inverted with mix-blend-difference) ── */}
      <div className="absolute inset-0 w-full h-full pointer-events-none flex items-center justify-center md:block" style={{ mixBlendMode: 'difference' }}>
        {/* Mobile: Vertically & Horizontally Centered | Desktop: Bottom Content Bar */}
        <div className="container w-full md:absolute md:bottom-12 md:left-1/2 md:-translate-x-1/2">
          <div className="flex flex-col items-center text-center gap-3 md:grid md:grid-cols-12 md:gap-4 md:items-end">
            {/* Mobile: Center | Desktop: Left */}
            <div className="md:col-span-4 flex justify-center md:justify-start items-center md:items-end">
              <div
                className="hero-left-text text-center md:text-left"
                style={{ opacity: 0 }}
              >
                <Image
                  src="/logo-mulaworks-distressed.png"
                  alt={STUDIO_NAME}
                  width={918}
                  height={129}
                  className="h-7 sm:h-8 md:h-10 w-auto object-contain inline-block"
                  priority
                />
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

            {/* Mobile: Center below MULAWORKS | Desktop: Right */}
            <div className="md:col-span-4 md:col-start-9 flex flex-col items-center md:items-end text-center md:text-right">
              <div
                className="hero-right-text"
                style={{ opacity: 0 }}
              >
                <p className="hero-tagline text-[var(--color-white)] m-0 max-w-none">
                  A Portfolio by Steven Mulya
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
