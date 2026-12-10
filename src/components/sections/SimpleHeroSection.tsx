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
      <div className="absolute inset-0 w-full h-full pointer-events-none" style={{ mixBlendMode: 'difference' }}>
        {/* Bottom Content Bar: Centered MULAWORKS + Tagline + Scroll Indicator */}
        <div className="container absolute bottom-10 md:bottom-12 left-1/2 -translate-x-1/2 w-full flex flex-col items-center text-center gap-3">
          {/* MULAWORKS Studio Name */}
          <div
            className="hero-left-text flex justify-center"
            style={{ opacity: 0 }}
          >
            <Image
              src="/logo-mulaworks-distressed.png"
              alt={STUDIO_NAME}
              width={918}
              height={129}
              className="h-6 sm:h-7 md:h-9 w-auto object-contain inline-block"
              priority
            />
          </div>

          {/* Portfolio Tagline */}
          <div
            className="hero-right-text"
            style={{ opacity: 0 }}
          >
            <p className="hero-tagline text-[var(--color-white)] m-0 max-w-none">
              A Portfolio by Steven Mulya
            </p>
          </div>

          {/* Scroll Indicator (Desktop only) */}
          <div
            className="scroll-indicator-wrapper hidden md:flex flex-col items-center mt-2"
            style={{ opacity: 0 }}
          >
            <div className="w-[2px] h-10 bg-[var(--color-white)]/30 relative overflow-hidden rounded-full">
              <div className="scroll-indicator-light absolute top-0 left-0 w-full h-[12px] bg-[var(--color-white)] shadow-[0_0_8px_rgba(255,255,255,0.8)] rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
