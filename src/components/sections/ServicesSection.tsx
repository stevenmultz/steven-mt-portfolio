'use client';

import { useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { FLICKER_KEYFRAMES } from '@/lib/animation';
import { useGSAP } from '@gsap/react';
import { SERVICES_CATEGORIES } from '@/constants/data';
import SectionLabel from '@/components/ui/SectionLabel';
import { SECTION_IDS } from '@/constants/site';

export default function ServicesSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Sembunyikan semua item di awal
    gsap.set('.service-item', { opacity: 0 });

    // ScrollTrigger.batch otomatis mengelompokkan elemen yang muncul di layar bersamaan (sebaris)
    const triggers = ScrollTrigger.batch('.service-item', {
      onEnter: (batch) => {
        gsap.to(batch, {
          keyframes: FLICKER_KEYFRAMES,
          stagger: 0.15, // Berkedip bergantian dari kiri ke kanan (atau atas ke bawah di HP)
          overwrite: true
        });
      },
      once: true,
      start: 'top 90%', // Mulai ketika elemen masuk 90% dari atas layar
    });

    // Parallax slide effect for service text
    const slideItems = gsap.utils.toArray('.service-text-slide') as HTMLElement[];
    slideItems.forEach(el => {
      gsap.to(el, {
        x: () => (el.parentElement?.offsetWidth || 0) - el.offsetWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: 1, // Smooth scrub
          invalidateOnRefresh: true, // Recalculate widths if window is resized
        }
      });
    });

    return () => triggers.forEach(t => t.kill());
  }, { scope: containerRef });

  return (
    <section ref={containerRef} id={SECTION_IDS.SERVICES} className="section-spacing overflow-x-hidden bg-transparent w-full relative z-20 flex flex-col justify-center">
      <div className="container section-rows text-[var(--color-white)]">

        {/* ROW 1: Section Header */}
        <div className="grid-12 w-full">
          <div className="col-span-12 md:col-span-4 lg:col-span-4 flex flex-col items-start">
            <SectionLabel code="MT002" label="SERVICES" />
          </div>
        </div>

        {/* ROW 2: Services Grid */}
        <div className="services-grid grid-12 w-full gap-y-12">
          {SERVICES_CATEGORIES.map((cat, index) => (
            <div
              key={`category-${index}`}
              className="col-span-12 md:col-span-3 lg:col-span-3 flex flex-col items-start gap-4"
              style={{ paddingTop: 'var(--spacing-item-py)' }}
            >
              <h3 className="service-item font-heading text-heading-6 uppercase tracking-widest text-[var(--color-white)]/50 mb-2">
                {cat.title}
              </h3>
              <ul className="flex flex-col gap-3 w-full">
                {cat.items.map((item, i) => (
                  <li key={i} className="service-item font-body text-label uppercase font-normal tracking-wide text-[var(--color-white)] leading-tight block w-full py-2 border-t border-[var(--color-white)]/10 overflow-hidden">
                    <span className="service-text-slide inline-block whitespace-nowrap">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
