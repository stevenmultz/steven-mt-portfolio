'use client';

import { useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { FLICKER_KEYFRAMES } from '@/lib/animation';
import { useGSAP } from '@gsap/react';
import { SERVICES_AUDIENCES } from '@/constants/data';
import { SECTION_IDS } from '@/constants/site';
import { scrollToTarget } from '@/lib/scroll';
import DiagonalArrow from '@/components/ui/DiagonalArrow';

export default function ServicesSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.set('.service-item', { opacity: 0 });

      const triggers = ScrollTrigger.batch('.service-item', {
        once: true,
        onEnter: (batch) => {
          gsap.to(batch, {
            keyframes: FLICKER_KEYFRAMES,
            stagger: 0.07,
            overwrite: 'auto',
          });
        },
        start: 'top 90%',
      });

      const listItems = gsap.utils.toArray('.service-list-item') as HTMLElement[];
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      let listTween: gsap.core.Tween | null = null;
      if (listItems.length > 0 && containerRef.current) {
        if (prefersReducedMotion) {
          gsap.set(listItems, { opacity: 1, y: 0 });
        } else {
          gsap.set(listItems, { opacity: 0.12, y: 18 });
          listTween = gsap.to(listItems, {
            opacity: 1,
            y: 0,
            ease: 'none',
            stagger: 0.12,
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 85%',
              end: 'center 55%',
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });
        }
      }

      return () => {
        listTween?.scrollTrigger?.kill();
        listTween?.kill();
        triggers.forEach((t) => t.kill());
      };
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id={SECTION_IDS.SERVICES}
      className="pb-[var(--section-spacing-y)] pt-0 overflow-x-hidden bg-transparent w-full relative z-20 flex flex-col justify-center"
    >
      <div className="container text-[var(--color-white)]">
        <div className="grid grid-cols-1 md:grid-cols-12 w-full gap-y-12 md:gap-y-10">
          {/* 1. "HOW CAN WE HELP?" (Mobile: top | Desktop: top-left) */}
          <div className="md:col-span-5 md:row-start-1 md:self-start">
            <h2 className="service-item font-heading font-medium text-heading-2 uppercase tracking-tight text-[var(--color-white)] leading-[1.12] m-0">
              How Can We Help?
            </h2>
          </div>

          {/* 2. Service List (Mobile: middle | Desktop: right spanning 2 rows) */}
          <div className="md:col-span-6 md:col-start-7 md:row-start-1 md:row-span-2">
            <ul className="flex flex-col list-none p-0 m-0 border-t border-white/15">
              {SERVICES_AUDIENCES.map((item, idx) => (
                <li
                  key={item.title}
                  className="service-list-item group relative flex items-center justify-start md:justify-end gap-4 py-4 sm:py-5 px-0 md:px-3 border-b border-white/15 hover:bg-white/[0.03] transition-colors duration-300 cursor-default"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-white/60 origin-left md:origin-right scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                  />

                  <div className="flex flex-row-reverse md:flex-row items-baseline justify-end gap-4 sm:gap-6 min-w-0 text-left md:text-right">
                    <span className="font-heading font-normal text-heading-3 uppercase tracking-tight leading-[1.08] text-[var(--color-white)]/80 group-hover:text-[var(--color-white)] group-hover:translate-x-2 md:group-hover:-translate-x-2 transition-all duration-300 ease-out truncate">
                      {item.title}
                    </span>
                    <span className="font-tech text-micro tracking-[0.2em] text-[var(--color-white)]/35 group-hover:text-[var(--color-white)]/85 transition-colors duration-300 shrink-0 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. CTA (Mobile: below service list | Desktop: bottom-left flush with list end) */}
          <div className="service-item md:col-span-5 md:row-start-2 md:self-end flex flex-col items-start gap-4">
            <p className="font-body font-normal text-label uppercase tracking-[0.12em] text-[var(--color-white)]/90 leading-relaxed m-0 max-w-none">
              Tell us what you have in mind.
            </p>
            <a
              href={`#${SECTION_IDS.CONTACT}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToTarget(`#${SECTION_IDS.CONTACT}`);
              }}
              className="group relative overflow-hidden inline-flex items-center shrink-0 bg-[var(--color-black)] text-[var(--color-white)] border border-[var(--color-white)]/45 hover:border-[var(--color-white)] px-3.5 py-2.5 font-heading font-normal text-label uppercase tracking-tight leading-none transition-colors"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[var(--color-white)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
              />
              <span className="relative z-10 inline-flex items-center gap-1.5 transition-colors duration-300 group-hover:text-[var(--color-black)] group-hover:animate-[hover-flicker_0.4s_ease-in-out_forwards]">
                <span>Let&apos;s talk</span>
                <DiagonalArrow />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
