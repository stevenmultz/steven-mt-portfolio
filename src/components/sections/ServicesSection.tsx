'use client';

import { useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { DURATION, EASE, FLICKER_KEYFRAMES } from '@/lib/animation';
import { useGSAP } from '@gsap/react';
import { SERVICES_AUDIENCES, CONTACT_INFO } from '@/constants/data';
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
      className="section-spacing overflow-x-hidden bg-transparent w-full relative z-20 flex flex-col justify-center border-t border-white/20"
    >
      <div className="container text-[var(--color-white)]">
        <div className="grid-12 w-full items-stretch gap-y-10 md:gap-y-0">
          {/* Left Column (5): Section Label & Headline */}
          <div className="col-span-12 md:col-span-5 service-item flex flex-col gap-3">
            <SectionLabel code="SECTION-II" label="SERVICES" />
            <h2 className="font-heading text-heading-2 uppercase tracking-tight text-[var(--color-white)] leading-[1.12] m-0">
              WHAT CAN I BUILD FOR YOU?
            </h2>
          </div>

          {/* 1 COLUMN: CENTERED VERTICAL GRID DIVIDER */}
          <div className="hidden md:flex md:col-span-1 justify-center" aria-hidden="true">
            <div className="w-px h-full bg-white/20" />
          </div>

          {/* Right Column (6): Bold Minimal Vertical Stack + Scope + Discussion */}
          <div className="col-span-12 md:col-span-6 flex flex-col gap-8">
            <ul className="service-item flex flex-col list-none p-0 m-0 border-t border-white/20">
              {SERVICES_AUDIENCES.map((item, idx) => (
                <li
                  key={item.title}
                  className="group flex items-baseline gap-4 py-3.5 md:py-4 border-b border-white/20 transition-colors duration-300 hover:border-white/45 cursor-default"
                >
                  <span className="font-tech text-micro tracking-[0.2em] text-[var(--color-white)]/35 group-hover:text-[var(--color-white)]/75 transition-colors">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-heading text-heading-3 uppercase tracking-tight leading-[1.08] text-[var(--color-white)]/85 group-hover:text-[var(--color-white)] group-hover:translate-x-2 transition-all duration-300 ease-out">
                    {item.title}
                  </span>
                </li>
              ))}
            </ul>

            <div className="service-item flex flex-col gap-4">
              <p className="font-body text-body-main text-[var(--color-silver)] leading-relaxed m-0 max-w-none">
                Every project is handled end to end: stack research, UI/UX design, development, testing, deployment, and ongoing maintenance. Have something else in mind?
              </p>
              <div className="flex flex-wrap items-center gap-6 hover-dim-container">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="btn-link-hover font-tech text-label uppercase tracking-[0.16em] text-[var(--color-white)]"
                >
                  Email
                </a>
                <a
                  href={CONTACT_INFO.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-link-hover font-tech text-label uppercase tracking-[0.16em] text-[var(--color-white)]"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
