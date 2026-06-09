"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedText from './AnimatedText';
import './ServicesSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const SERVICES = [
  {
    title: "UI/UX Design",
    desc: "Designing clean, intuitive, and user-friendly interfaces that look great and are easy to navigate.",
    icon: "01"
  },
  {
    title: "Frontend Development",
    desc: "Building responsive and highly interactive websites using modern tools like React and Next.js.",
    icon: "02"
  },
  {
    title: "Backend Development",
    desc: "Developing reliable server-side logic, APIs, and managing databases to power web applications.",
    icon: "03"
  },
  {
    title: "QA & Testing",
    desc: "Performing thorough manual and automated testing to ensure a smooth, bug-free user experience.",
    icon: "04"
  }
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      // Desktop: 3D Immersive Staggered Entrance
      gsap.fromTo('.service-grid-card',
        { opacity: 0, y: 150, rotationX: 45, rotationY: 15, z: -200, transformPerspective: 1000 },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          rotationY: 0,
          z: 0,
          stagger: 0.5, // Sequence them more noticeably
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%', 
            end: 'bottom 85%',
            scrub: 1, // Tie it directly to the scrollbar
          }
        }
      );
    });

    mm.add("(max-width: 1023px)", () => {
      // Mobile/Tablet: Standard entrance animation
      gsap.fromTo('.service-grid-card',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          }
        }
      );
    });
  }, { scope: sectionRef });

  return (
    <section id="services" className="compact-services-section bg-black" ref={sectionRef}>
      <div className="container">
        
        {/* Header */}
        <div className="services-header" style={{ paddingBottom: '3rem', paddingTop: '2rem' }}>
          <div className="section-header-top" style={{ marginBottom: '1rem', opacity: 0.5 }}>
            <span className="section-header-label type-label" style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: '#fff' }}>How I Work</span>
          </div>
          <h2 className="hs-intro-title type-title" style={{ marginBottom: '1.5rem', color: 'white', overflow: 'hidden', fontSize: 'clamp(2.5rem, 4vw, 4rem)', lineHeight: 1.1, fontFamily: 'var(--font-heading)' }}>
            <AnimatedText text="Services & Capabilities." as="span" splitType="chars" colorfulAppearance={true} duration={1.2} stagger={0.03} />
          </h2>
          <p className="services-subtitle" style={{ fontFamily: 'var(--font-body)', fontSize: '1.1rem', color: 'rgba(255,255,255,0.8)', lineHeight: 1.6, margin: 0, maxWidth: '750px' }}>
            A structured approach to bringing digital products to life. <br/>
            <span style={{ opacity: 0.6 }}>Hire me for an entire project from start to finish, or bring me in for a specific role like frontend or testing.</span>
          </p>
        </div>

        {/* The Grid */}
        <div className="services-compact-grid">
          {SERVICES.map((service, idx) => (
            <div key={idx} className="service-grid-card">
              <span className="service-card-num">{service.icon} //</span>
              <h3 className="service-card-title">{service.title}</h3>
              <p className="service-card-desc">{service.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
