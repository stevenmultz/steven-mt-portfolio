'use client';

import { useRef } from 'react';
import { useAppearanceEffect } from '@/hooks/useAppearanceEffect';
import { WORKS_DATA } from '@/constants/data';
import { FILTER_IVORY } from '@/constants/colors';
import Image from 'next/image';


export default function ClientsSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useAppearanceEffect(containerRef, {
    type: 'flicker',
    targetClass: '.client-logo',
    stagger: 0.2
  });

  return (
    <section ref={containerRef} id="clients" className="section-spacing overflow-x-hidden bg-transparent w-full relative z-20 flex flex-col justify-center">
      <div className="container section-rows text-ivory">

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

            {/* Mobile Marquee */}
            <div className="md:hidden mobile-marquee-container">
              <div className="mobile-marquee-content">
                {/* Original set */}
                {WORKS_DATA.map((work) => (
                  <div key={`mobile-1-${work.id}`}>
                    <div className="client-logo-mobile flex justify-center items-center">
                      <Image
                        src={work.logo}
                        alt={work.title}
                        width={140}
                        height={60}
                        className="object-contain max-h-[30px] w-auto px-4"
                        style={{ filter: FILTER_IVORY }}
                      />
                    </div>
                  </div>
                ))}
                {/* Duplicated set for infinite loop */}
                {WORKS_DATA.map((work) => (
                  <div key={`mobile-2-${work.id}`}>
                    <div className="client-logo-mobile flex justify-center items-center">
                      <Image
                        src={work.logo}
                        alt={work.title}
                        width={140}
                        height={60}
                        className="object-contain max-h-[30px] w-auto px-4"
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
