"use client";

import React, { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedText from './AnimatedText';
import MobileDropdownText from './MobileDropdownText';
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
    description: "Responsible for the staging, testing, and quality assurance of incoming and outgoing enterprise network devices, including servers, switches, and routers. Conducted on-site visits to client data centers for hardware deployment, system updates, and active troubleshooting.",
    icon: "/logo-ntt.png"
  },
  {
    id: 3,
    company: "NTT DATA",
    role: "Software Engineering Intern (Python)",
    duration: "6 Months",
    timeline: "Aug 2024 - Jan 2025",
    description: "Developed an automated Python solution to parse complex network device logs and generate streamlined PDF reports. This initiative optimized internal operations, turning a 3-day manual reporting task into an automated process completed in minutes.",
    icon: "/logo-ntt.png"
  },
  {
    id: 2,
    company: "Freelance",
    role: "Freelance Full-Stack Developer",
    duration: "1 Year",
    timeline: "Feb 2025 - Present",
    description: "Collaborated with creative agencies and diverse businesses to bring UI/UX designs to life. Demonstrated high technical adaptability by engineering bespoke web solutions tailored to client specifications across multiple ecosystems, including JavaScript, PHP, Shopify, and WordPress. Handled the entire project lifecycle independently, ensuring seamless execution from initial development to final deployment.",
    icon: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='40' viewBox='0 0 120 40'><text x='50%' y='50%' font-family='sans-serif' font-weight='900' font-size='20' fill='%23000' dominant-baseline='middle' text-anchor='middle'>MULATAMA</text></svg>"
  },
  {
    id: 1,
    company: "Panca Budi",
    role: "Backend Engineer (Java)",
    duration: "Present",
    timeline: "Dec 2025 - Present",
    description: "Focused on the end-to-end development of robust backend systems. Responsibilities include building Java microservices, ensuring code reliability through rigorous unit testing, managing version control via Git, and streamlining deployments with CI/CD pipeline automation.",
    icon: "/logo-pancabudi.png"
  }
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(() => {
    // Smooth fade-in and slide-up for section headers
    gsap.fromTo('.about-label-anim', 
      { opacity: 0, y: 20 },
      { 
        opacity: 1, 
        y: 0,
        duration: 1.2, 
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          end: 'bottom 15%',
          toggleActions: 'play reverse play reverse'
        }
      }
    );

    gsap.fromTo('.about-title-anim', 
      { opacity: 0, y: 20 },
      { 
        opacity: 1, 
        y: 0,
        duration: 1.2, 
        delay: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          end: 'bottom 15%',
          toggleActions: 'play reverse play reverse'
        }
      }
    );

    // Fade in the entire index list
    gsap.fromTo('.index-list-container', 
      { opacity: 0, x: -20 },
      { 
        opacity: 1, 
        x: 0,
        duration: 1.2, 
        delay: 0.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          end: 'bottom 15%',
          toggleActions: 'play reverse play reverse'
        }
      }
    );

    // Immersive fade-in/out and slide for right side content texts
    const mm = gsap.matchMedia();
    mm.add("(max-width: 991px)", () => {
      const boxes = gsap.utils.toArray('.role-content-box') as HTMLElement[];
      boxes.forEach((box) => {
        const elements = box.querySelectorAll('.content-company, .content-meta, .content-description');
        gsap.fromTo(elements,
          { opacity: 0, y: 30 },
          { 
            opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: 'power2.out', 
            scrollTrigger: { trigger: box, start: 'top 85%', end: 'bottom 15%', toggleActions: 'play reverse play reverse' } 
          }
        );
      });
    });
    
    mm.add("(min-width: 992px)", () => {
      const boxes = gsap.utils.toArray('.role-content-box') as HTMLElement[];
      boxes.forEach((box, i) => {
        // Target all text elements inside the box for a staggered fade and slide effect
        const elements = box.querySelectorAll('.content-company, .content-meta, .content-description');
        gsap.fromTo(elements,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            stagger: 0.2,
            delay: i === 0 ? 0.3 : 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: box,
              start: 'top 75%',
              end: 'bottom 25%',
              toggleActions: 'play reverse play reverse'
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
              <div className="immersive-about-header" style={{ marginBottom: '1.5rem' }}>
                <div className="section-header-top about-label-anim" style={{ marginBottom: '1rem', opacity: 0.5 }}>
                  <span className="section-header-label type-label">Work Experience</span>
                </div>
                <h2 className="about-title-anim" style={{ marginBottom: '1.5rem', color: '#fff', fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', fontWeight: 600, letterSpacing: '-0.02em', lineHeight: 1.1 }}>
                  <AnimatedText text="Professional Journey" as="span" splitType="chars" colorfulAppearance={true} duration={0.8} stagger={0.02} delay={0.2} />
                </h2>
              </div>

              <div className="index-list-container">
              {ROLES_DATA.map((item, index) => (
                <div 
                  key={item.id} 
                  className={`index-item ${activeIndex === index ? 'active' : ''}`}
                  onClick={() => {
                    document.getElementById(`role-content-${index}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                >
                  <span className="index-number" style={{ fontSize: '0.85rem', marginBottom: '0.25rem' }}>{item.timeline}</span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    <h3 className="index-title">{item.role}</h3>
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
                    {item.icon && <Image src={item.icon} alt={item.company} width={40} height={40} style={{ borderRadius: '8px', objectFit: 'contain', backgroundColor: 'white', padding: '4px' }} />}
                    <h3 className="content-company type-heading-md" style={{ marginBottom: 0 }}>
                      {item.role} <span style={{ opacity: 0.5 }}>- {item.company}</span>
                    </h3>
                  </div>
                  <div className="content-meta">
                    <span className="meta-pill">{item.timeline}</span>
                    <span className="meta-pill outline">{item.duration}</span>
                  </div>
                  <MobileDropdownText text={item.description} className="content-description type-body" maxLength={100} />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
