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
      <div className="container section-rows text-[var(--color-white)]">
        {/* ROW 1: Section Header */}
        <div className="grid-12 w-full">
          <div className="col-span-12 md:col-span-4 flex flex-col items-start">
            <SectionLabel code="SECTION-II" label="SERVICES" />
          </div>
        </div>

        {/* ROW 2: Capabilities (Left) & Built For (Right) */}
        <div className="grid-12 w-full gap-y-14 md:gap-y-0 items-start">
          {/* Left Column: End-to-End Capabilities */}
          <div className="col-span-12 md:col-span-6 flex flex-col">
            <span className="service-item font-switzer text-[10px] uppercase tracking-[0.22em] text-[var(--color-white)]/45 mb-5">
              Capabilities
            </span>
            <ul className="flex flex-col w-full list-none p-0 m-0 border-b border-white/10">
              {SERVICES_CAPABILITIES.map((item, idx) => (
                <li
                  key={item}
                  className="service-item group flex items-center justify-between py-4 border-t border-white/10 transition-colors hover:border-white/30"
                >
                  <div className="flex items-baseline gap-5">
                    <span className="font-switzer text-[10px] tracking-[0.2em] text-[var(--color-white)]/35 group-hover:text-[var(--color-white)]/70 transition-colors">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-heading text-heading-5 md:text-heading-4 uppercase tracking-tight text-[var(--color-white)]/90 group-hover:text-[var(--color-white)] transition-colors">
                      {item}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Spacer */}
          <div className="hidden md:block md:col-span-1" aria-hidden="true" />

          {/* Right Column: Who It's For */}
          <div className="col-span-12 md:col-span-5 flex flex-col">
            <span className="service-item font-switzer text-[10px] uppercase tracking-[0.22em] text-[var(--color-white)]/45 mb-5">
              Built For
            </span>
            <p className="service-item font-body text-label text-[var(--color-silver)]/80 leading-relaxed mb-6 m-0">
              From personal showcases to full-scale commerce and operational tools, crafted end-to-end.
            </p>
            <div className="flex flex-wrap gap-2.5">
              {SERVICES_AUDIENCES.map((audience) => (
                <span
                  key={audience}
                  className="service-item inline-flex items-center px-3.5 py-2 border border-white/15 font-switzer text-label uppercase tracking-[0.14em] text-[var(--color-white)]/85 hover:border-white/45 hover:text-[var(--color-white)] transition-colors"
                >
                  {audience}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
