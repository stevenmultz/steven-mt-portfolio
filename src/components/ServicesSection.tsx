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
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current || !containerRef.current) return;

    // Pin the entire section
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: `+=${SERVICES.length * 100}%`, // Scroll duration scales with number of images
        scrub: true,
        pin: true,
      }
    });

    // Fade out the section header slightly as you scroll down
    tl.to('.services-header-pinned', { opacity: 0, duration: 0.5 }, 0);

    const images = gsap.utils.toArray('.service-center-img') as HTMLElement[];
    
    // Initial state: push all subsequent images down out of view, and stack them via zIndex
    gsap.set(images.slice(1), { yPercent: 100 });
    images.forEach((img, i) => gsap.set(img, { zIndex: i }));

    // Sequence the images sliding up from the bottom (reveal up)
    images.forEach((img, i) => {
      if (i === 0) return;
      
      // The new image slides up to cover the previous one
      tl.to(img, { yPercent: 0, duration: 1, ease: 'power2.inOut' }, `step${i}`);
    });

  }, { scope: sectionRef });

  return (
    <section id="services" className="services-pinned-section" ref={sectionRef}>
      <div className="services-pinned-container" ref={containerRef}>
        
        {/* Subtle Header at the top */}
        <div className="services-header-pinned" style={{ position: 'absolute', top: '8vh', left: '0', width: '100%', textAlign: 'center', zIndex: 10 }}>
          <div className="section-header-top services-label-anim" style={{ marginBottom: '1rem', opacity: 0.5, justifyContent: 'center' }}>
            <span className="section-header-label type-label">How I Work</span>
          </div>
          <h2 className="hs-intro-title type-title" style={{ margin: 0, color: '#fff' }}>
            <AnimatedText text="Services & Capabilities" as="span" splitType="chars" colorfulAppearance={true} duration={1.2} stagger={0.02} delay={0.2} />
          </h2>
        </div>

        {/* Central Images Stack */}
        <div className="services-images-wrapper">
          {SERVICES.map((service, index) => (
            <div key={service.id} className="service-center-img">
              <Image 
                src={service.image} 
                alt={service.title} 
                fill 
                style={{ objectFit: 'cover' }} 
                sizes="(max-width: 991px) 90vw, 60vw" 
                priority={index === 0}
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
