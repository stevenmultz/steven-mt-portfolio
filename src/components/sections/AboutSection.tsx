"use client";

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedText from '../ui/AnimatedText';
import './AboutSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const ROLES_DATA = [
  {
    id: 4,
    company: "NTT DATA",
    role: "Network Engineer Intern",
    duration: "6 Months",
    timeline: "Feb 2024 - Jul 2024",
    description: "Managed staging, testing, and QA for enterprise network devices, including servers, switches, and routers. Executed on-site data center deployments, system updates, and active hardware troubleshooting.",
    icon: "/logo-ntt.png"
  },
  {
    id: 3,
    company: "NTT DATA",
    role: "Software Engineering Intern (Python)",
    duration: "6 Months",
    timeline: "Aug 2024 - Jan 2025",
    description: "Engineered a Python automation tool to parse complex network logs and dynamically generate PDF reports. Optimized operations by reducing a 3-day manual reporting workflow to an automated process completed in minutes.",
    icon: "/logo-ntt.png"
  },
  {
    id: 2,
    company: "Freelance",
    role: "Freelance Full-Stack Developer",
    duration: "Present",
    timeline: "Feb 2025 - Present",
    description: "Engineered bespoke, interactive web solutions and custom architectures across JavaScript and Shopify ecosystems. Managed end-to-end project lifecycles, translating high-end UI/UX designs into fully functional platforms independently.",
    icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='40' viewBox='0 0 120 40'><text x='50%' y='50%' font-family='sans-serif' font-weight='900' font-size='20' fill='%23000' dominant-baseline='middle' text-anchor='middle'>mulatama</text></svg>"
  },
  {
    id: 1,
    company: "Panca Budi",
    role: "Backend Engineer (Java)",
    duration: "Present",
    timeline: "Dec 2025 - Present",
    description: "Developed scalable Java microservices and robust backend architecture for enterprise financial systems. Ensured code reliability via rigorous unit testing and streamlined deployments using CI/CD pipeline automation.",
    icon: "/logo-pancabudi.png"
  }
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    // MOBILE: All elements slide from bottom to top (y-axis)
    mm.add("(max-width: 991px)", () => {
      gsap.fromTo('.left-col-anim', 
        { opacity: 0 },
        { 
          opacity: 1, 
          duration: 1.5, 
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-left-sticky',
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      const boxes = gsap.utils.toArray('.role-content-box') as HTMLElement[];
      boxes.forEach((box) => {
        const elements = box.querySelectorAll('.content-logo, .content-company, .content-meta, .content-description');
        gsap.fromTo(elements,
          { opacity: 0 },
          { 
            opacity: 1, duration: 1.5, stagger: 0.15, ease: 'power3.out', 
            scrollTrigger: { trigger: box, start: 'top 85%', end: 'bottom 15%', toggleActions: 'play none none reverse' } 
          }
        );
      });
    });
    
    // DESKTOP: Elements slide from left/right (x-axis)
    mm.add("(min-width: 992px)", () => {
      gsap.fromTo('.left-col-anim', 
        { opacity: 0 },
        { 
          opacity: 1, 
          duration: 1.5, 
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-left-sticky',
            start: 'top 75%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      const boxes = gsap.utils.toArray('.role-content-box') as HTMLElement[];
      boxes.forEach((box, i) => {
        // Target all text elements inside the box for a staggered fade and slide effect
        const elements = box.querySelectorAll('.content-logo, .content-company, .content-meta, .content-description');
        gsap.fromTo(elements,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 1.5,
            stagger: 0.2,
            delay: i === 0 ? 0.3 : 0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: box,
              start: 'top 75%',
              end: 'bottom 25%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    });
  }, { scope: sectionRef });

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const items = document.querySelectorAll('.role-scroll-item');
    
    items.forEach((item, index) => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              setActiveIndex(index);
            }
          });
        },
        {
          rootMargin: '-40% 0px -40% 0px',
          threshold: 0
        }
      );
      observer.observe(item);
      observers.push(observer);
    });

    return () => {
      observers.forEach(obs => obs.disconnect());
    };
  }, []);

  return (
    <section id="about" className="page-section bg-black immersive-about-section" ref={sectionRef}>
      <div className="container immersive-about-container">
        
        <div className="immersive-about-layout">
          {/* Left Column: Header + Index List (Sticky) */}
          <div className="about-left-col">
            <div className="about-left-sticky">
              <div className="immersive-about-header" style={{ marginBottom: 'var(--spacing-5)' }}>
                <div className="section-header-top left-col-anim" style={{ marginBottom: 'var(--spacing-4)', opacity: 0.5 }}>
                  <span className="section-header-label type-label">Work Experience</span>
                </div>
                <h2 className="left-col-anim" style={{ marginBottom: 'var(--spacing-5)', color: 'var(--color-text)', fontSize: 'var(--font-size-h3-desktop)', fontFamily: 'var(--font-heading)', fontWeight: 'normal', WebkitFontSmoothing: 'none', WebkitTextStroke: '1px currentColor', letterSpacing: '2px', lineHeight: 1.1 }}>
                  Professional Journey
                </h2>
              </div>

              <div className="index-list-container">
              {ROLES_DATA.map((item, index) => (
                <div 
                  key={item.id} 
                  className={`index-item left-col-anim ${activeIndex === index ? 'active' : ''}`}
                  onClick={() => {
                    document.getElementById(`role-content-${index}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                >
                  <span className="index-number" style={{ marginBottom: '0.25rem' }}>{item.timeline}</span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <h3 className="index-title" style={{ fontSize: 'var(--font-size-body-desktop)' }}>
                      {item.role}
                    </h3>
                  </div>
                </div>
              ))}
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Explanation (Scrolling) */}
          <div className="about-right-col">
            {ROLES_DATA.map((item, index) => (
              <div 
                key={item.id} 
                id={`role-content-${index}`}
                className="role-scroll-item"
              >
                <div className="role-content-box">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                    {item.icon && <Image className="content-logo" src={item.icon} alt={item.company} width={40} height={40} style={{ borderRadius: '8px', objectFit: 'contain', backgroundColor: 'white', padding: '4px' }} />}
                    <h3 className="content-company type-heading-md" style={{ marginBottom: 0 }}>
                      {item.role} <span style={{ opacity: 0.5 }}>- {item.company}</span>
                    </h3>
                  </div>
                  <div className="content-meta">
                    <span className="meta-pill">{item.timeline}</span>
                    <span className="meta-pill outline">{item.duration}</span>
                  </div>
                  <p className="content-description type-body" style={{ color: 'var(--text-opacity-light)', lineHeight: 1.6 }}>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
