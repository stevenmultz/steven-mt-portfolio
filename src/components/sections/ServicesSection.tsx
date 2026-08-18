"use client";

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const SERVICES_DATA = [
  { id: "01", title: "Web Design & Development" },
  { id: "02", title: "E-commerce Development" },
  { id: "03", title: "Backend & CMS Development" },
  { id: "04", title: "SEO Audit" },
  { id: "05", title: "Integration Services" }
];

const ROLES_DATA = [
  { id: "01", title: "Full-Stack Developer" },
  { id: "02", title: "Front-End Developer" },
  { id: "03", title: "Back-End Developer" },
  { id: "04", title: "Software Engineer" }
];

export default function ServicesSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    const mm = gsap.matchMedia();
    const grids = gsap.utils.toArray('.services-grid') as Element[];
    
    grids.forEach((grid) => {
      const items = grid.querySelectorAll('.service-item');
      
      mm.add("(min-width: 769px)", () => {
        gsap.fromTo(items, 
          { opacity: 0, filter: 'blur(20px)' },
          { 
            opacity: 1, filter: 'blur(0px)', duration: 1.2, stagger: 0.1, ease: 'power2.out',
            scrollTrigger: {
              trigger: grid, start: 'top 95%', toggleActions: 'play reverse play reverse'
            }
          }
        );
      });

      mm.add("(max-width: 768px)", () => {
        gsap.fromTo(items, 
          { opacity: 0, y: 15 },
          { 
            opacity: 1, y: 0, duration: 1.2, stagger: 0.1, ease: 'power2.out',
            scrollTrigger: {
              trigger: grid, start: 'top 95%', toggleActions: 'play reverse play reverse'
            }
          }
        );
      });
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="services" className="section-spacing overflow-x-hidden bg-transparent w-full relative z-20 flex flex-col justify-center">
      <div className="container section-rows text-white">
        
        {/* ROW 1: Section Header */}
        <div className="grid-12 w-full">
          <div className="col-span-12 md:col-span-5 lg:col-span-5 flex flex-col items-start">
            <div className="section-header-top services-title overflow-hidden">
              <span className="section-header-label inline-flex items-center gap-3 font-heading text-label uppercase tracking-[0.15em]">
                <span className="w-1.5 h-1.5 bg-[var(--color-text)] inline-block -translate-y-[1px]"></span>
                MT002 / SERVICES
              </span>
            </div>
          </div>
        </div>

        {/* ROW 2: Services Grid */}
        <div className="services-grid grid-12 w-full">
          {SERVICES_DATA.map((item) => (
            <div
              key={`service-${item.id}`}
              className="col-span-12 md:col-span-6 service-item flex flex-row items-center gap-4 md:gap-6 border-t border-white/10"
              style={{ paddingTop: 'var(--spacing-item-py)', paddingBottom: 'var(--spacing-item-py)' }}
            >
              <div className="font-body text-white/40 font-light flex-shrink-0 transition-colors duration-300 !m-0 text-body-main" style={{ width: '4rem' }}>[{item.id}]</div>
              <div className="font-body text-white font-light !m-0 transition-all duration-300 text-body-main">{item.title}</div>
            </div>
          ))}
        </div>

        {/* ROW 3 + 4: Roles Label + Grid (digroup agar berpasangan rapat) */}
        <div className="flex flex-col w-full" style={{ gap: 'var(--spacing-title-to-content)' }}>
          {/* Label */}
          <div className="grid-12 w-full">
            <div className="col-span-12 md:col-span-7 lg:col-span-7 flex flex-col items-start">
              <div className="overflow-hidden font-body font-normal text-white text-label uppercase tracking-[0.15em]">
                <span>also, Open To Roles Like</span>
              </div>
            </div>
          </div>

          {/* Roles Grid */}
          <div className="services-grid grid-12 w-full">
            {ROLES_DATA.map((item) => (
              <div
                key={`role-${item.id}`}
                className="col-span-12 md:col-span-6 service-item flex flex-row items-center gap-4 md:gap-6 border-t border-white/10"
                style={{ paddingTop: 'var(--spacing-item-py)', paddingBottom: 'var(--spacing-item-py)' }}
              >
                <div className="font-body text-white/40 font-light flex-shrink-0 transition-colors duration-300 !m-0 text-body-main" style={{ width: '4rem' }}>[{item.id}]</div>
                <div className="font-body text-white font-light !m-0 transition-all duration-300 text-body-main">{item.title}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}


