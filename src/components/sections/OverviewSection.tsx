'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { FLICKER_KEYFRAMES } from '@/lib/animation';
import { SECTION_IDS } from '@/constants/site';
import SectionLabel from '@/components/ui/SectionLabel';

export default function OverviewSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.set('.overview-flicker', { opacity: 0 });

      const triggers = ScrollTrigger.batch('.overview-flicker', {
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            keyframes: FLICKER_KEYFRAMES,
            stagger: 0.1,
            overwrite: 'auto',
          });
        },
        start: 'top 90%',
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
          <div className="col-span-12 md:col-span-5 flex flex-col gap-3">
            <div className="overview-flicker">
              <SectionLabel code="SECTION-I" label="ABOUT" />
            </div>
            <h2 className="overview-flicker font-heading text-heading-2 uppercase tracking-tight text-[var(--color-white)] m-0 leading-[1.12]">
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
          <div className="col-span-12 md:col-span-6 flex flex-col gap-4">
            <p className="overview-flicker font-body text-body-main text-[var(--color-silver)] leading-relaxed m-0 max-w-none">
              Founded and led by Steven Mulya, a full-stack engineer in Jakarta. Mulaworks covers design, development, and deployment, with a team of designers and developers matched to each project.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
