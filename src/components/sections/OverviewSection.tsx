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
      className="section-spacing overflow-x-hidden bg-transparent w-full relative z-20 flex flex-col justify-center border-t border-white/20"
    >
      <div className="container section-rows">
        {/* ROW 1: 5 Columns Headline, 1 Column Divider, 6 Columns Body */}
        <div className="grid-12 w-full items-stretch gap-y-8 md:gap-y-0">
          {/* 5 COLUMNS: SECTION-I-ABOUT & HEADLINE */}
          <div className="overview-block col-span-12 md:col-span-5 flex flex-col gap-3">
            <SectionLabel code="SECTION-I" label="ABOUT" />
            <h2 className="font-heading text-heading-2 uppercase tracking-tight text-[var(--color-white)] m-0 leading-[1.12]">
              A Portfolio by
              <br />
              Steven Mulya
            </h2>
          </div>

          {/* 1 COLUMN: CENTERED VERTICAL GRID DIVIDER */}
          <div className="hidden md:flex md:col-span-1 justify-center" aria-hidden="true">
            <div className="w-px h-full bg-white/20" />
          </div>

          {/* 6 COLUMNS: BODY PARAGRAPHS */}
          <div className="overview-block col-span-12 md:col-span-6 flex flex-col gap-4">
            <p className="font-body text-body-main text-[var(--color-silver)] leading-relaxed m-0 max-w-none">
              I&apos;m a full-stack engineer based in Jakarta, working remotely with teams and clients around the world. I design, build, and ship websites and web apps end to end, from UI and front-end to back-end and deployment. Open to project-based work and full-time remote roles.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
