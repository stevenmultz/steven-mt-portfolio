"use client";

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const SERVICES_DATA = [
  { id: "001", title: "Web Design & Development", subtitle: "WordPress, Wix, Custom" },
  { id: "002", title: "E-commerce Development", subtitle: "WooCommerce, Shopify, Custom" },
  { id: "003", title: "Backend & CMS Development", subtitle: "Custom Admin Panel, Database Management" },
  { id: "004", title: "SEO Audit", subtitle: "Google Ranking, Speed Optimization, Analytics" },
  { id: "005", title: "Integration Services", subtitle: "Payment Systems, CRM, Third-Party Tools" }
];
import { scrambleTextNodes } from '@/lib/scrambleText';

export default function ServicesSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    const grids = gsap.utils.toArray('.services-grid') as Element[];
    
    grids.forEach((grid) => {
      const items = grid.querySelectorAll('.service-item');
      
      // Set initial state
      gsap.set(items, { opacity: 0, filter: 'blur(20px)', y: 20 });
      
      ScrollTrigger.create({
        trigger: grid,
        start: 'top 90%',
        once: true,
        onEnter: () => {
          gsap.to(items, {
            opacity: 1, 
            filter: 'blur(0px)', 
            y: 0,
            duration: 1.5, 
            stagger: 0.15, 
            ease: 'power3.out',
            overwrite: 'auto'
          });
          
          items.forEach((item, i) => {
            setTimeout(() => {
              scrambleTextNodes(item as HTMLElement, 1.2);
            }, i * 150);
          });
        }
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
                MT002-SERVICES
              </span>
            </div>
          </div>
        </div>

        {/* ROW 2: Services Grid */}
        <div className="services-grid grid-12 w-full">
          {SERVICES_DATA.map((item) => (
            <div
              key={`service-${item.id}`}
              className="col-span-12 md:col-span-6 service-item flex flex-row items-start md:items-center gap-4 md:gap-6"
              style={{ paddingTop: 'var(--spacing-item-py)', paddingBottom: 'var(--spacing-item-py)' }}
            >
              <div className="font-body text-white/40 font-light flex-shrink-0 transition-colors duration-300 !m-0 text-body-main" style={{ width: '4rem' }}>[{item.id}]</div>
              <div className="flex flex-col gap-1 md:gap-2">
                <div className="font-body text-white font-light !m-0 transition-all duration-300 text-body-main leading-tight">{item.title}</div>
                {item.subtitle && (
                  <div className="font-body text-white/50 text-label font-normal tracking-wide">{item.subtitle}</div>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}


