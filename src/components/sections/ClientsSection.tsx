'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { FLICKER_KEYFRAMES } from '@/lib/animation';
import { WORKS_DATA } from '@/constants/data';
import { FILTER_IVORY } from '@/constants/colors';
import { SECTION_IDS } from '@/constants/site';
import Image from 'next/image';

export default function ClientsSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.set('.client-logo, .client-logo-mobile', { opacity: 0 });

      ScrollTrigger.batch('.client-logo, .client-logo-mobile', {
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
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id={SECTION_IDS.CLIENTS}
      className="section-spacing overflow-x-hidden bg-transparent w-full relative z-20 flex flex-col justify-center border-t border-white/20"
    >
      <div className="container section-rows text-[var(--color-white)]">
        {/* ROW 2: Logos Grid */}
        <div className="grid-12 w-full">
          <div className="col-span-12">
            <div className="hidden md:flex flex-wrap justify-center items-center gap-16 md:gap-24 lg:gap-32">
              {WORKS_DATA.map((work) => (
                <div key={work.id}>
                  <div className="client-logo flex justify-center items-center">
                    <Image
                      src={work.logo}
                      alt={work.title}
                      width={140}
                      height={60}
                      className="object-contain max-h-[30px] md:max-h-[40px] w-auto"
                      style={{ filter: FILTER_IVORY }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile Scrollable Row */}
            <div className="flex md:hidden w-full overflow-x-auto snap-x snap-mandatory py-4 hide-scrollbar">
              <div className="flex flex-nowrap items-center gap-8 w-max px-4">
                {WORKS_DATA.map((work) => (
                  <div key={`mobile-${work.id}`} className="snap-center shrink-0">
                    <div className="client-logo-mobile flex justify-center items-center">
                      <Image
                        src={work.logo}
                        alt={work.title}
                        width={120}
                        height={50}
                        className="object-contain max-h-[30px] w-auto opacity-100"
                        style={{ filter: FILTER_IVORY }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
