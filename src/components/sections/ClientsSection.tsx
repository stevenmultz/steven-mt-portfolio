'use client';

import { useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { WORKS_DATA } from '@/constants/data';
import Image from 'next/image';
import { useIsMobile } from '@/hooks/useIsMobile';
import { BREAKPOINTS } from '@/constants/breakpoints';

export default function ClientsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile(BREAKPOINTS.MOBILE_CSS);

  useGSAP(() => {
    if (!containerRef.current) return;

    const items = gsap.utils.toArray('.client-logo') as HTMLElement[];

    // Efek masuk dari kiri ke kanan dengan jarak lebih jauh
    gsap.set(items, { opacity: 0, filter: isMobile ? 'none' : 'blur(12px)', x: -80, y: 0 });

    ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top 80%', // Mulai animasi saat section sudah lebih masuk ke layar
      once: true,
      onEnter: () => {
        gsap.to(items, {
          opacity: 1,
          filter: isMobile ? 'none' : 'blur(0px)',
          x: 0,
          duration: 2.4, // Durasi sangat panjang untuk pergerakan yang pelan
          stagger: 0.4, // Jeda waktu yang besar agar muncul lebih satu persatu
          ease: 'expo.out', // Curve paling smooth, bergeser pelan sekali di akhir
          overwrite: 'auto',
          clearProps: 'filter,transform',
        });
      },
    });
  }, { scope: containerRef, dependencies: [isMobile] });

  return (
    <section ref={containerRef} id="clients" className="section-spacing overflow-x-hidden bg-transparent w-full relative z-20 flex flex-col justify-center">
      <div className="container section-rows text-white">

        {/* ROW 2: Logos Grid */}
        <div className="grid-12 w-full">
          <div className="col-span-12 flex flex-wrap justify-center items-center gap-16 md:gap-24 lg:gap-32">
            {WORKS_DATA.map((work) => (
              <div key={work.id}>
                <div className="client-logo flex justify-center items-center">
                  <Image
                    src={work.logo}
                    alt={work.title}
                    width={140}
                    height={60}
                    className="object-contain max-h-[30px] md:max-h-[40px] w-auto"
                    style={{ filter: 'brightness(0) invert(1)' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
