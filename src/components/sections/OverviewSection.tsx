'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { DURATION, EASE, FLICKER_KEYFRAMES } from '@/lib/animation';
import { SECTION_IDS } from '@/constants/site';
import SectionLabel from '@/components/ui/SectionLabel';

export default function OverviewSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.set('.overview-block', { opacity: 0 });

      const fadeOutBatch = (batch: gsap.TweenTarget) => {
        gsap.to(batch, {
          opacity: 0,
          duration: DURATION.MEDIUM,
          ease: EASE.POWER2_OUT,
          overwrite: 'auto',
        });
      };

      const triggers = ScrollTrigger.batch('.overview-block', {
        onEnter: (batch) => {
          gsap.to(batch, {
            keyframes: FLICKER_KEYFRAMES,
            stagger: 0.12,
            overwrite: 'auto',
          });
        },
        onEnterBack: (batch) => {
          gsap.to(batch, {
            keyframes: FLICKER_KEYFRAMES,
            stagger: 0.12,
            overwrite: 'auto',
          });
        },
        onLeave: fadeOutBatch,
        onLeaveBack: fadeOutBatch,
        start: 'top 90%',
        end: 'bottom 10%',
      });

      return () => {
        triggers.forEach((t) => t.kill());
      };
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id={SECTION_IDS.ABOUT}
      className="py-0 overflow-x-hidden bg-transparent w-full relative z-20 flex flex-col justify-center"
    >
      <div className="container section-rows">
        {/* ROW 1: 5 Columns Headline, 1 Column Empty, 6 Columns Body */}
        <div className="grid-12 w-full items-start gap-y-8 md:gap-y-0">
          {/* 5 COLUMNS: SECTION-I-ABOUT & HEADLINE */}
          <div className="overview-block col-span-12 md:col-span-5 flex flex-col gap-3">
            <SectionLabel code="SECTION-I" label="ABOUT" />
            <h2 className="font-heading text-heading-3 md:text-heading-2 uppercase tracking-tight text-[var(--color-white)] m-0 leading-[1.12]">
              A PORTFOLIO BY
              <br />
              STEVEN MULYA
            </h2>
          </div>

          {/* 1 COLUMN: EMPTY SPACER */}
          <div className="hidden md:block md:col-span-1" aria-hidden="true" />

          {/* 6 COLUMNS: BODY PARAGRAPHS */}
          <div className="overview-block col-span-12 md:col-span-6 flex flex-col gap-4">
            <p className="font-body text-label text-[var(--color-silver)] leading-relaxed m-0">
              Every brand starts somewhere. Mula means &ldquo;the beginning&rdquo; in Indonesian, and it is where we start with you: understanding your business, your audience, and your goals before designing anything. Research, design, development, and content are shaped together by one team that stays with you long after launch.
            </p>
            <p className="font-body text-label text-[var(--color-silver)] leading-relaxed m-0">
              MULA builds websites and online stores for brands in Indonesia, Malaysia, and Singapore. We also welcome collaboration with agencies, designers, and creatives.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
