import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import AnimatedText from '../ui/AnimatedText';
import './ServicesSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const ROADMAP_DATA = [
  { 
    id: "01",
    title: "Web Design and Dev.", 
    desc: "Crafting visually stunning and highly functional digital experiences."
  },
  { 
    id: "02",
    title: "E-commerce Dev.", 
    desc: "Building scalable online stores optimized for conversion and growth."
  },
  { 
    id: "03",
    title: "Backend or CMS Dev.", 
    desc: "Developing robust architectures and flexible content management systems."
  },
  { 
    id: "04",
    title: "SEO Audit", 
    desc: "Analyzing and optimizing your digital footprint for maximum visibility."
  },
  { 
    id: "05",
    title: "Integration Services", 
    desc: "Connecting tools and platforms seamlessly to streamline your operations."
  }
];

export default function ServicesSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    // Header animation
    gsap.fromTo('.works-label-anim', 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: containerRef.current, start: 'top 85%' } }
    );

    // List Stagger animation
    const listItems = gsap.utils.toArray('.service-item') as Element[];
    if (listItems.length > 0) {
      gsap.fromTo(listItems, 
        { opacity: 0, y: 40 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 0.8, 
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.services-grid',
            start: 'top 80%',
          }
        }
      );
    }
  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="services" className="section !bg-[#f5f5f5]">
      <div className="container text-black">
        <div className="section-header-top works-label-anim services-title mb-[clamp(0.5rem,2vw,1rem)] opacity-0 overflow-hidden">
          <AnimatedText text="Services" as="span" className="section-header-label type-label" splitType="chars" colorfulAppearance={false} duration={0.8} stagger={0.02} delay={0} />
        </div>
        <h2 className="hs-intro-title works-title-anim services-title mb-section-gap text-black overflow-hidden">
          <AnimatedText text="Capabilities" as="span" splitType="chars" colorfulAppearance={false} duration={0.8} stagger={0.02} delay={0.2} />
        </h2>
        
        {/* Simple Two-Column List Layout */}
        <div className="services-grid grid grid-cols-1 md:grid-cols-2 gap-x-8 md:gap-x-16 gap-y-0 w-full border-t border-black/10">
          {ROADMAP_DATA.map((item) => (
            <div key={item.id} className="service-item service-item-hover flex flex-row items-center gap-4 md:gap-6 py-10 md:py-12 cursor-pointer">
              <div className="hover-text font-body text-black/40 font-light flex-shrink-0 transition-colors duration-300 !m-0" style={{ fontSize: 'var(--text-body-1)', width: '4rem' }}>[{item.id}]</div>
              <div className="hover-text hover-title font-body text-black font-light !m-0 transition-all duration-300" style={{ fontSize: 'var(--text-body-1)' }}>{item.title}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
