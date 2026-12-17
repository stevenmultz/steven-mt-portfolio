'use client';

import { useRef } from 'react';
import dynamic from 'next/dynamic';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { EASE, FLICKER_KEYFRAMES_ENTRANCE } from '@/lib/animation';
import { SECTION_IDS } from '@/constants/site';
import MatrixParticlesCanvas from '../effects/MatrixParticlesCanvas';
import SectionLabel from '@/components/ui/SectionLabel';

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

    gsap.set('.hero-bottom-content', { opacity: 0 });
    gsap.to('.hero-bottom-content', {
      delay: 0.15,
      keyframes: FLICKER_KEYFRAMES_ENTRANCE,
      clearProps: 'opacity',
    });
  }, { scope: heroRef });

  return (
    <div
      id={SECTION_IDS.HOME}
      ref={heroRef}
      className="w-full h-[100svh] relative z-[var(--z-hero)] pointer-events-auto overflow-hidden flex flex-col"
    >
      {/* ── Top 75%: Clean White 3D Hero Stage ── */}
      <div className="relative w-full h-[75%] overflow-hidden hero-solar-silver">
        <MatrixParticlesCanvas />
        <div
          ref={bgRef}
          className="absolute top-0 left-0 w-full h-full"
        >
          <HorseHero />
        </div>
      </div>

      {/* ── Bottom 25%: Black Editorial Bar (5 / 1 / 6 grid matching Section I & II) ── */}
      <div className="w-full min-h-[25%] md:h-[25%] py-5 md:py-0 bg-[var(--color-black)] text-[var(--color-white)] flex items-center">
        <div className="container">
          <div
            className="hero-bottom-content grid-12 w-full items-stretch gap-y-2.5 md:gap-y-0"
            style={{ opacity: 0 }}
          >
            {/* Mobile-only top label above headline */}
            <div className="col-span-12 md:hidden">
              <SectionLabel label="WEBSITE-DEVELOPER" />
            </div>

            <div className="col-span-12 md:col-span-5 flex items-center">
              <h1 className="font-heading text-heading-2 uppercase tracking-tight text-[var(--color-white)] m-0 leading-[1.08]">
                Your
                <br />
                Digital
                <br />
                Companion
              </h1>
            </div>

            <div className="hidden md:flex md:col-span-1 justify-center" aria-hidden="true">
              <div className="w-px h-full bg-white/20" />
            </div>

            <div className="col-span-12 md:col-span-6 flex flex-col items-start justify-center gap-3">
              <div className="hidden md:block">
                <SectionLabel label="WEBSITE-DEVELOPER" />
              </div>
              <p className="font-body text-body-main text-[var(--color-silver)] leading-relaxed m-0 max-w-none">
                Mulaworks is a full-cycle digital studio. We design and build websites, from idea to launch.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
