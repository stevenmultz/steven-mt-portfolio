'use client';

import { useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { DURATION, EASE, FLICKER_KEYFRAMES } from '@/lib/animation';
import { useGSAP } from '@gsap/react';
import { SERVICES_CAPABILITIES, SERVICES_AUDIENCES } from '@/constants/data';
import SectionLabel from '@/components/ui/SectionLabel';
import { SECTION_IDS } from '@/constants/site';

export default function ServicesSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.set('.service-item', { opacity: 0 });

      const fadeOutBatch = (batch: gsap.TweenTarget) => {
        gsap.to(batch, {
          opacity: 0,
          duration: DURATION.MEDIUM,
          ease: EASE.POWER2_OUT,
          overwrite: 'auto',
        });
      };

      const triggers = ScrollTrigger.batch('.service-item', {
        onEnter: (batch) => {
          gsap.to(batch, {
            keyframes: FLICKER_KEYFRAMES,
            stagger: 0.08,
            overwrite: 'auto',
          });
        },
        onEnterBack: (batch) => {
          gsap.to(batch, {
            keyframes: FLICKER_KEYFRAMES,
            stagger: 0.08,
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
      id={SECTION_IDS.SERVICES}
      className="section-spacing overflow-x-hidden bg-transparent w-full relative z-20 flex flex-col justify-center"
    >
      <div className="container text-[var(--color-white)]">
        <div className="grid-12 w-full items-start gap-y-10 md:gap-y-0">
          {/* Left Column (5): Section Label, Headline, and End-to-End Scope */}
          <div className="col-span-12 md:col-span-5 flex flex-col gap-4">
            <div className="service-item">
              <SectionLabel code="SECTION-II" label="SERVICES" />
            </div>
            <h2 className="service-item font-heading text-heading-3 md:text-heading-2 uppercase tracking-tight text-[var(--color-white)] leading-[1.12] m-0">
              WHAT CAN WE BUILD
              <br />
              FOR YOU?
            </h2>
            <p className="service-item font-body text-label text-[var(--color-silver)] leading-relaxed m-0">
              Handled end-to-end: {SERVICES_CAPABILITIES.join(', ')}.
            </p>
          </div>

          {/* Spacer (1) */}
          <div className="hidden md:block md:col-span-1" aria-hidden="true" />

          {/* Right Column (6): Clean Numbered List */}
          <div className="col-span-12 md:col-span-6 flex flex-col">
            <ul className="flex flex-col w-full list-none p-0 m-0 border-b border-white/10">
              {SERVICES_AUDIENCES.map((item, idx) => (
                <li
                  key={item}
                  className="service-item group flex items-baseline gap-5 py-3.5 md:py-4 border-t border-white/10 transition-colors hover:border-white/30"
                >
                  <span className="font-switzer text-[10px] tracking-[0.2em] text-[var(--color-white)]/35 group-hover:text-[var(--color-white)]/70 transition-colors">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-heading text-heading-5 md:text-heading-4 uppercase tracking-tight text-[var(--color-white)]/90 group-hover:text-[var(--color-white)] transition-colors">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
