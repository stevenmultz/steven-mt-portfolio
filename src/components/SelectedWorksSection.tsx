"use client";

import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import AnimatedText from './AnimatedText';
import MobileDropdownText from './MobileDropdownText';
import './SelectedWorksSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const WORKS_DATA = [
  {
    id: 1,
    title: "Gohte Architects",
    country: "Indonesia",
    logo: "/logo-gohte.png",
    logoSize: 60,
    invertLogo: true,
    category: "Architecture & Interior Design",
    services: ["Tech Strategy", "Web Development", "Deployment & QA"],
    tech: ["Next.js", "Vercel", "Supabase"],
    credits: [
      { key: "UI/UX Design", value: "Jeremy Aditya" },
      { key: "Website Develop", value: "Steven Mulya" },
      { key: "Project Manager", value: "Steven Mulya and Jeremy Aditya" },
      { key: "Tech Stack", value: "Next.js, Vercel, Supabase" }
    ],
    description: "A sleek, high-performance portfolio website built for a premium Indonesian architecture and interior design firm, featuring a custom admin panel.",
    link: "https://www.andrewgohte.com/",
    video: "/video-gohte.mp4"
  },
  {
    id: 2,
    title: "Daune",
    country: "Malaysia",
    logo: "/logo-daune.png",
    logoSize: 60,
    invertLogo: true,
    category: "Body Oil Brand — Malaysia",
    services: ["Web Development", "Deployment & QA"],
    tech: ["WordPress", "WooCommerce"],
    credits: [
      { key: "UI/UX Design", value: "Davinc Studio" },
      { key: "Website Develop", value: "Steven Mulya" },
      { key: "Project Manager", value: "Davinc Studio" },
      { key: "Tech Stack", value: "WordPress, WooCommerce" }
    ],
    description: "A responsive, visually striking WordPress website developed for a Malaysian body oil brand, translating high-fidelity UI/UX designs into a premium digital storefront.",
    link: "https://daune.my/",
    video: "/video-daune.mp4"
  },
  {
    id: 3,
    title: "Hutama Maju Sukses",
    country: "Indonesia",
    logo: "/logo-hms.png",
    logoSize: 40,
    invertLogo: false,
    category: "Industrial Steel Corporation",
    services: ["Tech Strategy", "Web Development", "Deployment & QA"],
    tech: ["Laravel", "PHP", "React", "TypeScript", "MySQL"],
    credits: [
      { key: "UI/UX Design", value: "Airyne Liu" },
      { key: "Website Develop", value: "Steven Mulya" },
      { key: "Project Manager", value: "Steven Mulya" },
      { key: "Tech Stack", value: "Laravel, PHP, React, TypeScript, MySQL" }
    ],
    description: "A comprehensive enterprise platform for an industrial steel company, equipped with a custom design system, an advanced admin suite, and robust supply chain integration features.",
    link: "https://hutamamajusukses.com/",
    video: "/video-hms.mp4"
  }
];

const ALL_SERVICES = [
  "Tech Strategy",
  "Creative Concept",
  "Web Development",
  "Deployment & QA",
  "System Support"
];

export default function SelectedWorksSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredLogo, setHoveredLogo] = useState<{src: string, size: number} | null>(null);
  const [invertCursor, setInvertCursor] = useState(false);

  useGSAP(() => {
    if (!containerRef.current) return;

    // Custom Cursor tracking for ghost snake effect
    const cursors = gsap.utils.toArray('.cursor-ghost');
    
    // Initialize centering
    gsap.set(cursors, { xPercent: -50, yPercent: -50 });
    
    // Create quickTo functions for each ghost element, increasing the duration to create a trailing lag
    const xTos = cursors.map((c: any, i) => gsap.quickTo(c, "x", { duration: 0.15 + i * 0.08, ease: "power3.out" }));
    const yTos = cursors.map((c: any, i) => gsap.quickTo(c, "y", { duration: 0.15 + i * 0.08, ease: "power3.out" }));

    const moveCursor = (e: MouseEvent) => {
      xTos.forEach(fn => fn(e.clientX));
      yTos.forEach(fn => fn(e.clientY));
    };

    window.addEventListener("mousemove", moveCursor);

    const cards = gsap.utils.toArray('.sticky-card');
    
    cards.forEach((card: any, i: number) => {
      const textElements = card.querySelectorAll('.card-anim-element');
      
      gsap.fromTo(textElements, 
        { y: 80, opacity: 0 }, 
        {
          y: 0, 
          opacity: 1, 
          duration: 1.2, 
          stagger: 0.15, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: "top 40%", 
            end: "bottom top",
            toggleActions: "play reverse play reverse",
          }
        }
      );
      
      // Slight parallax on the background image for extra depth
      const bgImage = card.querySelector('.sticky-image');
      gsap.fromTo(bgImage,
        { scale: 1.1 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "top top",
            scrub: true,
          }
        }
      )
    });


    // Unique entrance animation for the section title
    gsap.fromTo('.works-label-anim', 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.works-title-container', start: 'top 85%' } }
    );

    gsap.fromTo('.works-title-anim', 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: 'power3.out', scrollTrigger: { trigger: '.works-title-container', start: 'top 85%' } }
    );

    gsap.fromTo('.works-links-anim', 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.6, ease: 'power3.out', scrollTrigger: { trigger: '.works-title-container', start: 'top 85%' } }
    );

    return () => window.removeEventListener("mousemove", moveCursor);

  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="works" className="sticky-works-section bg-black">
      
      {/* Custom Floating Logo Cursor with Ghost Snake Effect */}
      <div style={{ pointerEvents: 'none', zIndex: 9999 }}>
        {[...Array(3)].map((_, i) => (
          <div 
            key={i}
            className="cursor-ghost"
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: hoveredLogo ? `${hoveredLogo.size * 1.5}px` : '0px',
              height: hoveredLogo ? `${hoveredLogo.size * 1.5}px` : '0px',
              opacity: hoveredLogo ? Math.max(0, 1 - (i * 0.3)) : 0,
              transition: 'opacity 0.3s ease, width 0.3s ease, height 0.3s ease',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              pointerEvents: 'none',
              zIndex: 9999 - i
            }}
          >
            {hoveredLogo && (
              <Image 
                src={hoveredLogo.src} 
                alt="Cursor Logo" 
                width={hoveredLogo.size * 1.5} 
                height={hoveredLogo.size * 1.5} 
                style={{ 
                  objectFit: 'contain', 
                  filter: 'brightness(0) invert(0.8) sepia(0.1) saturate(0) contrast(1.5) drop-shadow(0px 10px 15px rgba(0,0,0,0.6))',
                  transform: `scale(${1 - i * 0.15})`
                }} 
              />
            )}
          </div>
        ))}
      </div>

      <div className="container works-title-container" style={{ paddingBottom: '8rem', paddingTop: '4rem', zIndex: 10, position: 'relative', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '2rem' }}>
        <div>
          <div className="section-header-top works-label-anim" style={{ marginBottom: '1rem', opacity: 0.5 }}>
            <span className="section-header-label type-label">Selected Projects</span>
          </div>
          <h2 className="hs-intro-title type-title works-title-anim" style={{ marginBottom: '1.5rem', color: 'white', overflow: 'hidden' }}>
            <AnimatedText text="Recent Freelance Works." as="span" splitType="chars" colorfulAppearance={true} duration={0.8} stagger={0.02} delay={0.2} />
          </h2>
          
          {/* Labels for all services */}
          <div className="works-services-labels works-links-anim" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            {ALL_SERVICES.map((service, index) => (
              <span key={index} className="sticky-tag" style={{ fontSize: '0.85rem', padding: '0.4rem 1rem', borderColor: 'rgba(255,255,255,0.3)', backgroundColor: 'transparent' }}>
                {service}
              </span>
            ))}
          </div>
        </div>
        <div className="works-quick-links works-links-anim">
          <a href="https://www.andrewgohte.com/" target="_blank" rel="noopener noreferrer" className="works-quick-link">GOHTE</a>
          <span className="works-link-separator">/</span>
          <a href="https://daune.my/" target="_blank" rel="noopener noreferrer" className="works-quick-link">DAUNE</a>
          <span className="works-link-separator">/</span>
          <a href="https://hutamamajusukses.com/" target="_blank" rel="noopener noreferrer" className="works-quick-link">HUTAMAMAJUSUKSES</a>
        </div>
      </div>

      <div className="sticky-cards-wrapper">
        {WORKS_DATA.map((work, index) => (
          <div 
            key={work.id} 
            className="sticky-card"
            onClick={() => window.open(work.link, '_blank')}
            onMouseEnter={() => {
              if (work.logo) {
                setHoveredLogo({ src: work.logo, size: work.logoSize || 60 });
                setInvertCursor(work.invertLogo);
              }
            }}
            onMouseLeave={() => {
              setHoveredLogo(null);
            }}
          >
            
            {/* Full background video with gradient overlay */}
            <div className="sticky-card-bg">
              <video 
                src={work.video}
                autoPlay
                loop
                muted
                playsInline
                className="sticky-image"
                style={{ objectFit: 'cover', width: '100%', height: '100%' }}
              />
              <div className="sticky-overlay"></div>
            </div>

            {/* Content inside the card */}
            <div className="sticky-card-content container">
              
              <div className="sticky-content-inner">
                
                {/* Left Column: Identity & Tags */}
                <div className="sticky-col-left card-anim-element" style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', flex: 1 }}>
                  <div className="sticky-meta" style={{ marginBottom: '-0.5rem' }}>
                    <span className="sticky-category" style={{ fontSize: '0.85rem', letterSpacing: '0.15em' }}>{work.category}</span>
                  </div>

                  {/* Strict 2-line layout: Brand+Logo on top, Country below */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                      <h2 style={{ margin: 0, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', lineHeight: 1.15, fontWeight: 600, color: '#fff', fontFamily: 'var(--font-heading)' }}>
                        {work.title}
                      </h2>
                      {work.logo && (
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', backgroundColor: work.invertLogo ? 'white' : 'transparent', borderRadius: '50%', padding: work.invertLogo ? '5px' : '0', flexShrink: 0 }}>
                          <Image src={work.logo} alt="logo" width={26} height={26} style={{ objectFit: 'contain', filter: work.invertLogo ? 'brightness(0)' : 'none' }} />
                        </div>
                      )}
                    </div>
                    <span style={{ margin: 0, opacity: 0.6, fontSize: '0.95rem', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 500, fontFamily: 'var(--font-heading)', color: '#fff', display: 'block' }}>
                      {work.country}
                    </span>
                  </div>

                  <div className="sticky-tags" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginTop: '0.5rem' }}>
                    {work.services.map((svc, i) => (
                      <span key={i} className="sticky-tag" style={{ fontSize: '0.85rem', padding: '0.4rem 1.2rem' }}>{svc}</span>
                    ))}
                  </div>
                </div>



                {/* Right Column: Credits */}
                <div className="sticky-col-right card-anim-element" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem 2rem', width: '100%', maxWidth: '500px' }}>
                  {work.credits && work.credits.map((credit, i) => (
                    <div key={i} className="sticky-credit-item" style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
                      <span className="sticky-credit-key" style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.05em' }}>{credit.key}</span>
                      <span className="sticky-credit-value" style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.95)', fontWeight: 500, lineHeight: 1.4 }}>{credit.value}</span>
                    </div>
                  ))}
                </div>

              </div>

            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
