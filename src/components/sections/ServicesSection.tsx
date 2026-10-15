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
      onLeave: (batch) => {
        gsap.set(batch, { opacity: 0 });
      },
      onLeaveBack: (batch) => {
        gsap.set(batch, { opacity: 0 });
      },
      start: 'top 90%',
      end: 'bottom 10%',
    });

    // Smooth horizontal parallax slide
    const slideTracks = gsap.utils.toArray('.service-slide-track') as HTMLElement[];
    slideTracks.forEach(track => {
      gsap.to(track, {
        x: () => (track.parentElement?.offsetWidth || 0) - track.offsetWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: 1.0,
          invalidateOnRefresh: true,
        }
      });
    });

    // Velocity-driven smooth Ghost Echo (reactive, fluid, zero lag)
    const echoTrigger = ScrollTrigger.create({
      trigger: '.services-grid',
      start: 'top 85%',
      end: 'bottom 15%',
      onUpdate: (self) => {
        const v = self.getVelocity(); // Scroll velocity px/s
        // Negative offset when scrolling down (trailing behind rightward motion)
        const lag = Math.max(-12, Math.min(12, -v * 0.005));

        gsap.to('.service-text-ghost-1', {
          x: lag * 0.6,
          opacity: Math.abs(lag) > 0.2 ? 0.40 : 0.08,
          duration: 0.25,
          ease: 'power1.out',
          overwrite: 'auto',
        });

        gsap.to('.service-text-ghost-2', {
          x: lag * 1.15,
          opacity: Math.abs(lag) > 0.2 ? 0.22 : 0.03,
          duration: 0.35,
          ease: 'power1.out',
          overwrite: 'auto',
        });
      }
    });

    return () => {
      triggers.forEach(t => t.kill());
      echoTrigger.kill();
    };
  }, { scope: containerRef });

  return (
    <section ref={containerRef} id={SECTION_IDS.SERVICES} className="section-spacing overflow-x-hidden bg-transparent w-full relative z-20 flex flex-col justify-center">
      <div className="container section-rows text-[var(--color-white)]">

        {/* ROW 1: Section Header */}
        <div className="grid-12 w-full">
          <div className="col-span-12 md:col-span-4 lg:col-span-4 flex flex-col items-start">
            <SectionLabel code="SECTION-I" label="SERVICES" />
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
              <h3
                className="service-item font-switzer font-medium text-heading-6 uppercase tracking-widest text-[var(--color-white)]/50 mb-2"
                style={{ fontFamily: 'var(--font-switzer)' }}
              >
                {cat.title}
              </h3>
              <ul className="flex flex-col gap-3 w-full">
                {cat.items.map((item, i) => (
                  <li
                    key={i}
                    className="service-item font-body text-label uppercase font-normal tracking-wide text-[var(--color-white)] leading-tight block w-full py-2 overflow-hidden relative group cursor-default"
                  >
                    <div className="service-slide-track relative inline-block whitespace-nowrap">
                      {/* Ghost Echo 2 (trailing furthest) */}
                      <span
                        className="service-text-ghost-2 absolute left-0 top-0 whitespace-nowrap text-[var(--color-white)]/20 pointer-events-none select-none blur-[0.4px]"
                        aria-hidden="true"
                      >
                        {item}
                      </span>
                      {/* Ghost Echo 1 (trailing middle) */}
                      <span
                        className="service-text-ghost-1 absolute left-0 top-0 whitespace-nowrap text-[var(--color-white)]/40 pointer-events-none select-none"
                        aria-hidden="true"
                      >
                        {item}
                      </span>
                      {/* Main Leading Text */}
                      <span className="relative z-10 inline-block whitespace-nowrap text-[var(--color-white)]">
                        {item}
                      </span>
                    </div>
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
