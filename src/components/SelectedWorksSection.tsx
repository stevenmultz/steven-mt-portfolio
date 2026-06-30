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
    logo: "/logo-gohte.svg",
    logoSize: 60,
    invertLogo: false,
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
    invertLogo: false,
    category: "Body & Essential Oils",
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
    category: "Construction Materials Distribution",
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
  },
  {
    id: 4,
    title: "Assurenex Trustee",
    country: "Malaysia",
    logo: "/logo-assurenex.png",
    logoSize: 60,
    invertLogo: false,
    category: "Trust & Financial Services",
    services: ["Web Development", "Deployment & QA"],
    tech: ["Wix"],
    credits: [
      { key: "UI/UX Design", value: "Davinc Studio" },
      { key: "Website Develop", value: "Steven Mulya" },
      { key: "Project Manager", value: "Davinc Studio" },
      { key: "Tech Stack", value: "Wix" }
    ],
    description: "Professional and trusted trustee services.",
    link: "#",
    video: "/video-assurenex.mp4"
  },
  {
    id: 5,
    title: "Dama Studio",
    country: "Indonesia",
    logo: "/logo-dama.png",
    logoSize: 60,
    invertLogo: false, 
    category: "Fashion Consultant",
    services: ["Web Development", "Deployment & QA"],
    tech: ["Astro", "React", "Node.js", "Vercel", "Supabase"],
    credits: [
      { key: "UI/UX Design", value: "Dama Studio" },
      { key: "Website Develop", value: "Steven Mulya" },
      { key: "Project Manager", value: "Efata Solutions" },
      { key: "Tech Stack", value: "Astro, React, Node.js, Vercel, Supabase" }
    ],
    description: "Digital presence and portfolio for an Indonesian fashion consultant.",
    link: "#",
    video: "/video-dama.mp4"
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
    
    // Create quickTo functions for each ghost element, increasing the duration significantly to create a long trailing snake lag
    const xTos = cursors.map((c: any, i) => gsap.quickTo(c, "x", { duration: 0.1 + i * 0.12, ease: "power3.out" }));
    const yTos = cursors.map((c: any, i) => gsap.quickTo(c, "y", { duration: 0.1 + i * 0.12, ease: "power3.out" }));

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
            start: "top 65%", 
            end: "bottom top",
            toggleActions: "play reverse play reverse",
          }
        }
      );
      
      // Entrance animation for the first card (scale up from small)
      if (i === 0) {
        gsap.fromTo(card,
          { scale: 0.7 },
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
        );
      }

      // Exit animation for the last card (scale down to small and fade out)
      if (i === cards.length - 1) {
        gsap.fromTo(card,
          { scale: 1, opacity: 1, boxShadow: '0 0 0 0px #000' },
          {
            scale: 0.7,
            opacity: 0,
            boxShadow: '0 0 0 2px #000', // swallows any bright subpixel rendering lines
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "bottom bottom", // Starts shrinking when the section's bottom hits viewport bottom
              end: "bottom top",      // Ends when section completely leaves viewport
              scrub: true,
            }
          }
        );
      }
      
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
        {[...Array(6)].map((_, i) => (
          <div 
            key={i}
            className="cursor-ghost"
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              opacity: hoveredLogo ? Math.max(0, 1 - (i * 0.15)) : 0,
              transition: 'opacity 0.3s ease',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              pointerEvents: 'none',
              zIndex: 9999 - i
            }}
          >
            {hoveredLogo && (
              <img 
                src={hoveredLogo.src} 
                alt="Cursor Logo" 
                style={{ 
                  width: `${hoveredLogo.size * 1.2}px`,
                  height: `${hoveredLogo.size * 1.2}px`,
                  objectFit: 'contain', 
                  filter: invertCursor 
                    ? 'brightness(0) drop-shadow(0px 5px 10px rgba(255,255,255,0.5))' 
                    : 'brightness(0) invert(1) drop-shadow(0px 5px 10px rgba(0,0,0,0.5))',
                  transform: `scale(${1 - i * 0.1})`
                }} 
              />
            )}
          </div>
        ))}
      </div>

      <div className="container works-title-container" style={{ paddingBottom: 'clamp(3rem, 10vw, 8rem)', paddingTop: 'clamp(2rem, 8vw, 6rem)', zIndex: 10, position: 'relative', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 'clamp(1rem, 4vw, 2rem)' }}>
        <div>
          <div className="section-header-top works-label-anim" style={{ marginBottom: 'clamp(0.5rem, 2vw, 1rem)', opacity: 0.5, overflow: 'hidden' }}>
            <AnimatedText text="Selected Projects" as="span" className="section-header-label type-label" splitType="chars" duration={0.8} stagger={0.02} delay={0} />
          </div>
          <h2 className="hs-intro-title type-heading-md works-title-anim" style={{ marginBottom: 0, color: 'white', overflow: 'hidden', fontFamily: "'Terminal Grotesque Local', monospace", fontWeight: 'normal', WebkitFontSmoothing: 'none', WebkitTextStroke: '1px currentColor', letterSpacing: '2px' }}>
            <AnimatedText text="Recent Freelance Works." as="span" splitType="chars" colorfulAppearance={true} duration={0.8} stagger={0.02} delay={0.2} />
          </h2>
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
                style={{ display: 'block', objectFit: 'cover', width: '100%', height: '100%' }}
              />
              <div className="sticky-overlay"></div>
            </div>

            {/* Content inside the card */}
            <div className="sticky-card-content container">
              
              <div className="sticky-content-inner">
                
                {/* Left Column: Identity & Tags */}
                <div className="sticky-col-left card-anim-element">

                  {/* Strict 2-line layout: Brand+Logo on top, Country below */}
                  <div className="sticky-title-container">
                    <div className="sticky-title-row" style={{ display: 'flex', alignItems: 'center', gap: '0.5em' }}>
                      {work.logo && (
                        <img 
                          src={work.logo} 
                          alt={`${work.title} logo`} 
                          style={{ 
                            height: '1.2em', 
                            width: 'auto', 
                            objectFit: 'contain',
                            filter: work.invertLogo ? 'brightness(0) invert(1)' : 'none'
                          }} 
                        />
                      )}
                      <h2 className="sticky-title" style={{ margin: 0 }}>
                        {work.title}
                      </h2>
                    </div>
                    <span className="sticky-country" style={{ display: 'flex', alignItems: 'center', gap: '0.4em' }}>
                      {work.category} <span style={{ opacity: 0.5 }}>•</span> {work.country} 
                    </span>
                  </div>

                  <div className="sticky-tags">
                    {work.services.map((svc, i) => (
                      <span key={i} className="sticky-tag">{svc}</span>
                    ))}
                  </div>
                </div>



                {/* Right Column: Credits */}
                <div className="sticky-col-right card-anim-element">
                  {work.credits && work.credits.map((credit, i) => (
                    <div key={i} className="sticky-credit-item">
                      <span className="sticky-credit-key">{credit.key}</span>
                      <span className="sticky-credit-value">{credit.value}</span>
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
