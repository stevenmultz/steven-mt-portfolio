import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import AnimatedText from '../ui/AnimatedText';
import './ServicesSection.css';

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

    // Header animation for all label containers
    const labels = gsap.utils.toArray('.works-label-anim') as Element[];
    labels.forEach((label) => {
      gsap.fromTo(label, 
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8, 
          ease: 'power3.out', 
          scrollTrigger: { trigger: label, start: 'top 85%' } 
        }
      );
    });

    // Grid Items Stagger animation, independent per grid
    const grids = gsap.utils.toArray('.services-grid') as Element[];
    grids.forEach((grid) => {
      const items = grid.querySelectorAll('.service-item');
      gsap.fromTo(items, 
        { opacity: 0, y: 40, filter: 'blur(10px)' },
        { 
          opacity: 1, 
          y: 0, 
          filter: 'blur(0px)',
          duration: 0.8, 
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: grid,
            start: 'top 85%',
          }
        }
      );
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="services" className="section-spacing overflow-x-hidden bg-transparent w-full relative z-20 flex flex-col justify-center">
      <div className="container w-full max-w-[1600px] mx-auto px-4 md:px-8 flex flex-col items-start gap-[var(--spacing-content-gap)] overflow-hidden text-white">
        
        {/* ROW 1: Section Header */}
        <div className="grid-12 w-full">
          <div className="col-span-12 md:col-span-5 lg:col-span-5 flex flex-col items-start">
            <div className="section-header-top works-label-anim services-title opacity-0 overflow-hidden">
              <AnimatedText text="Services" as="span" className="section-header-label text-label uppercase tracking-[0.15em]" splitType="chars" colorfulAppearance={false} duration={0.8} stagger={0.02} delay={0} />
            </div>
          </div>
        </div>

        {/* ROW 2: Subheading 1 */}
        <div className="grid-12 w-full">
          <div className="col-span-12 md:col-span-7 lg:col-span-7 flex flex-col items-start">
            <div className="works-title-anim overflow-hidden font-body font-normal text-white/50 text-label uppercase tracking-[0.15em]">
              <AnimatedText text="What I Can Help With" as="span" splitType="chars" colorfulAppearance={false} duration={0.8} stagger={0.02} delay={0.4} />
            </div>
          </div>
        </div>
        
        {/* ROW 3: Services Grid */}
        <div className="services-grid grid-12 gap-y-0 w-full border-t border-white/10 pt-[var(--spacing-item-py)]">
          {SERVICES_DATA.map((item) => (
            <div key={`service-${item.id}`} className="col-span-12 md:col-span-6 service-item service-item-hover flex flex-row items-center gap-4 md:gap-6 pb-[var(--spacing-item-py)] cursor-pointer">
              <div className="hover-text font-body text-white/40 font-light flex-shrink-0 transition-colors duration-300 !m-0 text-body-main" style={{ width: '4rem' }}>[{item.id}]</div>
              <div className="hover-text hover-title font-body text-white font-light !m-0 transition-all duration-300 text-body-main">{item.title}</div>
            </div>
          ))}
        </div>

        {/* ROW 4: Subheading 2 */}
        <div className="grid-12 w-full">
          <div className="col-span-12 md:col-span-7 lg:col-span-7 flex flex-col items-start">
            <div className="works-title-anim overflow-hidden font-body font-normal text-white/50 text-label uppercase tracking-[0.15em]">
              <AnimatedText text="also, Open To Roles Like" as="span" splitType="chars" colorfulAppearance={false} duration={0.8} stagger={0.02} delay={0} />
            </div>
          </div>
        </div>
        
        {/* ROW 5: Roles Grid */}
        <div className="services-grid grid-12 gap-y-0 w-full border-t border-white/10 pt-[var(--spacing-item-py)]">
          {ROLES_DATA.map((item) => (
            <div key={`role-${item.id}`} className="col-span-12 md:col-span-6 service-item service-item-hover flex flex-row items-center gap-4 md:gap-6 pb-[var(--spacing-item-py)] cursor-pointer">
              <div className="hover-text font-body text-white/40 font-light flex-shrink-0 transition-colors duration-300 !m-0 text-body-main" style={{ width: '4rem' }}>[{item.id}]</div>
              <div className="hover-text hover-title font-body text-white font-light !m-0 transition-all duration-300 text-body-main">{item.title}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}


