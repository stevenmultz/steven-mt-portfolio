'use client';

import { useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { scrambleTextNodes } from '@/lib/scrambleText';
import { SERVICES_DATA } from '@/constants/data';
import SectionLabel from '@/components/ui/SectionLabel';
import { useIsMobile } from '@/hooks/useIsMobile';
import { BREAKPOINTS } from '@/constants/breakpoints';

export default function ServicesSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile(BREAKPOINTS.MOBILE_CSS);

  useGSAP(() => {
    if (!containerRef.current) return;

    const grids = gsap.utils.toArray('.services-grid') as Element[];

    grids.forEach((grid) => {
      const items = grid.querySelectorAll('.service-item');

      // MOBILE PERFORMANCE FIX: skip blur di mobile — filter:blur() adalah operasi GPU mahal.
      // Semua section lain sudah skip blur di mobile, Services konsisten.
      gsap.set(items, { opacity: 0, filter: isMobile ? 'none' : 'blur(8px)', y: 20 });

      ScrollTrigger.create({
        trigger: grid,
        start: 'top 90%',
        once: true,
        onEnter: () => {
          gsap.to(items, {
            opacity: 1,
            filter: isMobile ? 'none' : 'blur(0px)',
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
            overwrite: 'auto',
            clearProps: 'filter,transform',
          });

          if (!isMobile) {
            items.forEach((item, i) => {
              gsap.delayedCall(i * 0.15, () => scrambleTextNodes(item as HTMLElement, 0.7));
            });
          }
        },
      });
    });
  }, { scope: containerRef, dependencies: [isMobile] });

  return (
    <section ref={containerRef} id="services" className="section-spacing overflow-x-hidden bg-transparent w-full relative z-20 flex flex-col justify-center">
      <div className="container section-rows text-white">

        {/* ROW 1: Section Header */}
        <div className="grid-12 w-full">
          <div className="col-span-12 md:col-span-5 lg:col-span-5 flex flex-col items-start">
            <SectionLabel code="MT002" label="SERVICES" />
          </div>
        </div>

        {/* ROW 2: Services Grid */}
        <div className="services-grid grid-12 w-full">
          {SERVICES_DATA.map((item, index) => (
            <div
              key={`service-${item.id}`}
              className={`col-span-12 md:col-span-5 service-item flex flex-row items-start md:items-center gap-4 md:gap-6 ${index % 2 === 0 ? 'md:col-start-1' : 'md:col-start-7'}`}
              style={{ paddingTop: 'var(--spacing-item-py)', paddingBottom: 'var(--spacing-item-py)' }}
            >
              <div className="font-body text-white/40 font-light flex-shrink-0 transition-colors duration-300 !m-0 text-body-main" style={{ width: '4rem' }}>[{item.id}]</div>
              <div className="flex flex-col gap-1 md:gap-2">
                <div className="font-body text-white font-light !m-0 transition-all duration-300 text-body-main leading-tight">{item.title}</div>
                {item.subtitle && (
                  <div className="font-body text-white/50 text-label font-normal tracking-wide leading-relaxed">{item.subtitle}</div>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
