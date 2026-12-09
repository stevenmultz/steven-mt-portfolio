'use client';

import { useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { DURATION, EASE, FLICKER_KEYFRAMES } from '@/lib/animation';
import { useGSAP } from '@gsap/react';
import { SERVICES_CAPABILITIES, SERVICES_AUDIENCES, CONTACT_INFO } from '@/constants/data';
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
            stagger: 0.06,
            overwrite: 'auto',
          });
        },
        onEnterBack: (batch) => {
          gsap.to(batch, {
            keyframes: FLICKER_KEYFRAMES,
            stagger: 0.06,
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
        {/* ROW 1: Section Header & Headline */}
        <div className="grid-12 w-full items-end gap-y-4 md:gap-y-0">
          <div className="col-span-12 md:col-span-5 service-item flex flex-col gap-3">
            <SectionLabel code="SECTION-II" label="SERVICES" />
            <h2 className="font-heading text-heading-2 uppercase tracking-tight text-[var(--color-white)] leading-[1.1] m-0">
              WHAT CAN I BUILD FOR YOU?
            </h2>
          </div>
          <div className="hidden md:block md:col-span-1" aria-hidden="true" />
          <div className="col-span-12 md:col-span-6 service-item">
            <p className="font-body text-body-main text-[var(--color-silver)]/80 leading-relaxed m-0 max-w-none">
              {SERVICES_CAPABILITIES.join('  ·  ')}
            </p>
          </div>
        </div>

        {/* ROW 2: 2-Column Interactive Grid */}
        <div className="w-full group/list grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 md:gap-y-8">
          {SERVICES_AUDIENCES.map((item) => (
            <div
              key={item.title}
              className="service-item group/row flex items-baseline justify-between gap-4 py-2 transition-opacity duration-300 md:group-hover/list:opacity-25 md:hover:!opacity-100 cursor-default"
            >
              <h3 className="font-heading text-heading-3 uppercase tracking-tight leading-[1.08] text-[var(--color-white)] m-0 transition-transform duration-300 ease-out md:group-hover/row:translate-x-2">
                {item.title}
              </h3>
              <span className="font-switzer text-micro uppercase tracking-[0.18em] text-[var(--color-silver)]/55 md:group-hover/row:text-[var(--color-white)]/85 transition-colors duration-300 shrink-0">
                {item.tag}
              </span>
            </div>
          ))}
        </div>

        {/* ROW 3: Open Discussion Prompt (replacing "And More") */}
        <div className="service-item w-full pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="font-body text-body-main text-[var(--color-silver)]/85 m-0 max-w-none">
            Have something else in mind? Tell me what you want to build and let&apos;s discuss it together.
          </p>
          <a
            href={CONTACT_INFO.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-link-hover self-start sm:self-auto font-switzer text-label uppercase tracking-[0.16em] text-[var(--color-white)] shrink-0"
          >
            Let&apos;s Discuss &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
