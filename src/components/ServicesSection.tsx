"use client";

import React, { useRef } from 'react';
import Image from 'next/image';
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
    id: 1,
    target: "Freelance Focus",
    title: "End-to-End Development",
    desc: "Taking ideas from concept to deployment. Building bespoke, interactive web apps tailored to your business needs.",
    image: "/web-service-one.jpg"
  },
  {
    id: 2,
    target: "Full-Time Focus",
    title: "Scalable Architecture",
    desc: "Designing robust, maintainable backend systems and microservices built for enterprise scale.",
    image: "/web-service-two.jpg"
  },
  {
    id: 3,
    target: "Core Strength",
    title: "Frontend Excellence",
    desc: "Crafting pixel-perfect, highly animated, and responsive UI/UX using modern frameworks like React and Next.js.",
    image: "/web-service-three.jpg"
  },
  {
    id: 4,
    target: "Freelance Focus",
    title: "E-Commerce & CMS",
    desc: "Custom Shopify and WordPress solutions that drive conversions and offer seamless content management.",
    image: "/web-service-four.jpg"
  },
  {
    id: 5,
    target: "Full-Time Focus",
    title: "Team Integration & QA",
    desc: "Adapting quickly to agile workflows, writing rigorous tests, and managing CI/CD pipelines for reliable delivery.",
    image: "/web-service-five.jpg"
  }
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current) return;

    // Header animation
    gsap.fromTo('.services-label-anim', 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 85%' } }
    );

    // Card entrance and scale effect
    const cards = gsap.utils.toArray('.service-card') as HTMLElement[];
    cards.forEach((card, index) => {
      // Fade and slide up on enter
      gsap.fromTo(card,
        { opacity: 0, y: 100 },
        { 
          opacity: 1, y: 0, duration: 1.5, ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 90%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Subtle scale down when the NEXT card overlaps it (simulating depth)
      if (index < cards.length - 1) {
        gsap.to(card, {
          scale: 0.95,
          opacity: 0.5,
          ease: 'none',
          scrollTrigger: {
            trigger: cards[index + 1],
            start: 'top bottom', // when the next card's top hits the bottom of the viewport
            end: 'top 20%', // when the next card's top reaches near the top of the viewport
            scrub: true
          }
        });
      }
    });

  }, { scope: sectionRef });

  return (
    <section id="services" className="services-stack-section" ref={sectionRef}>
      <div className="container" style={{ position: 'relative' }}>
        
        {/* Header */}
        <div className="services-header" style={{ paddingBottom: '2rem', textAlign: 'center' }}>
          <div className="section-header-top services-label-anim" style={{ marginBottom: '1rem', opacity: 0.5, justifyContent: 'center' }}>
            <span className="section-header-label type-label">How I Work</span>
          </div>
          <h2 className="hs-intro-title type-title" style={{ marginBottom: '1.5rem', color: '#fff' }}>
            <AnimatedText text="Services & Capabilities" as="span" splitType="chars" colorfulAppearance={true} duration={1.2} stagger={0.02} delay={0.2} />
          </h2>
        </div>

        {/* Card Stack Container */}
        <div className="services-stack-container">
          {SERVICES.map((service, index) => (
            <div 
              key={service.id} 
              className="service-card"
              style={{ 
                top: `calc(15vh + ${index * 20}px)`, 
                zIndex: index 
              }}
            >
              {/* Image side */}
              <div className="service-card-img">
                <Image src={service.image} alt={service.title} fill sizes="(max-width: 991px) 100vw, 50vw" />
              </div>
              
              {/* Content side */}
              <div className="service-card-content">
                <span className="service-target-badge">{service.target}</span>
                <h3 className="service-card-title">{service.title}</h3>
                <p className="service-card-desc">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
