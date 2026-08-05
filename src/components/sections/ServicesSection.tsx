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
    <section ref={containerRef} id="services" className="section !bg-[#f5f5f5]">
      <div className="container text-black">
        
        {/* Category 1: Services */}
        <div className="section-header-top works-label-anim services-title mb-[clamp(0.5rem,2vw,1rem)] opacity-0 overflow-hidden">
          <AnimatedText text="Services" as="span" className="section-header-label type-label" splitType="chars" colorfulAppearance={false} duration={0.8} stagger={0.02} delay={0} />
        </div>
        <h2 className="hs-intro-title works-title-anim services-title text-black overflow-hidden" style={{ marginBottom: 'min(15vh, 10rem)' }}>
          <AnimatedText text="Open to freelance projects or full-time work." as="span" splitType="chars" colorfulAppearance={false} duration={0.8} stagger={0.02} delay={0.2} />
        </h2>
        <div className="works-title-anim mb-8 overflow-hidden font-body font-normal text-black/50" style={{ fontSize: 'var(--text-body-2)' }}>
          <AnimatedText text="What I Can Help With" as="span" splitType="chars" colorfulAppearance={false} duration={0.8} stagger={0.02} delay={0.4} />
        </div>
        
        <div className="services-grid grid grid-cols-1 md:grid-cols-2 gap-x-8 md:gap-x-16 gap-y-0 w-full border-t border-black/10 mb-section-gap">
          {SERVICES_DATA.map((item) => (
            <div key={`service-${item.id}`} className="service-item service-item-hover flex flex-row items-center gap-4 md:gap-6 py-10 md:py-12 cursor-pointer">
              <div className="hover-text font-body text-black/40 font-light flex-shrink-0 transition-colors duration-300 !m-0" style={{ fontSize: 'var(--text-body-1)', width: '4rem' }}>[{item.id}]</div>
              <div className="hover-text hover-title font-body text-black font-light !m-0 transition-all duration-300" style={{ fontSize: 'var(--text-body-1)' }}>{item.title}</div>
            </div>
          ))}
        </div>

        {/* Category 2: Roles */}
        <div className="w-full" style={{ marginTop: 'min(15vh, 10rem)' }}>
          <div className="works-title-anim mb-8 overflow-hidden font-body font-normal text-black/50" style={{ fontSize: 'var(--text-body-2)' }}>
            <AnimatedText text="Open To Roles Like" as="span" splitType="chars" colorfulAppearance={false} duration={0.8} stagger={0.02} delay={0} />
          </div>
        </div>
        
        <div className="services-grid grid grid-cols-1 md:grid-cols-2 gap-x-8 md:gap-x-16 gap-y-0 w-full border-t border-black/10">
          {ROLES_DATA.map((item) => (
            <div key={`role-${item.id}`} className="service-item service-item-hover flex flex-row items-center gap-4 md:gap-6 py-10 md:py-12 cursor-pointer">
              <div className="hover-text font-body text-black/40 font-light flex-shrink-0 transition-colors duration-300 !m-0" style={{ fontSize: 'var(--text-body-1)', width: '4rem' }}>[{item.id}]</div>
              <div className="hover-text hover-title font-body text-black font-light !m-0 transition-all duration-300" style={{ fontSize: 'var(--text-body-1)' }}>{item.title}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
