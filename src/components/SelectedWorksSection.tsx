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
    title: "Gohte Architecture",
    logo: "/logo-gohte.png",
    logoSize: 60,
    invertLogo: true,
    category: "Architecture & Interior Design",
    role: "Full-Stack Engineer",
    collab: "UI/UX Design by Jeremy Aditya",
    tech: "Next.js, Supabase, Vercel",
    description: "A sleek, high-performance portfolio website built for a premium Indonesian architecture and interior design firm, featuring a custom admin panel.",
    link: "https://www.andrewgohte.com/",
    video: "/video-gohte.mp4"
  },
  {
    id: 2,
    title: "Daune",
    logo: "/logo-daune.png",
    logoSize: 60,
    invertLogo: true,
    category: "Body Oil Brand — Malaysia",
    role: "Web Developer",
    collab: "UI/UX Design by Davinc Studio",
    tech: "WordPress, PHP",
    description: "A responsive, visually striking WordPress website developed for a Malaysian body oil brand, translating high-fidelity UI/UX designs into a premium digital storefront.",
    link: "https://daune.my/",
    video: "/video-daune.mp4"
  },
  {
    id: 3,
    title: "Hutama Maju Sukses",
    logo: "/logo-hms.png",
    logoSize: 40,
    invertLogo: false,
    category: "Industrial Steel Corporation",
    role: "Full-Stack Engineer",
    collab: "UI/UX Design by Airyne Liu",
    tech: "Laravel, PHP, React",
    description: "A comprehensive enterprise platform for an industrial steel company, equipped with a custom design system, an advanced admin suite, and robust supply chain integration features.",
    link: "https://hutamamajusukses.com/",
    video: "/video-hms.mp4"
  }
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
        {[...Array(6)].map((_, i) => (
          <div 
            key={i}
            className="cursor-ghost"
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: hoveredLogo ? `${hoveredLogo.size}px` : '0px',
              height: hoveredLogo ? `${hoveredLogo.size}px` : '0px',
              opacity: hoveredLogo ? Math.max(0, 1 - (i * 0.2)) : 0,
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
                width={hoveredLogo.size} 
                height={hoveredLogo.size} 
                style={{ 
                  objectFit: 'contain', 
                  filter: 'brightness(0) invert(0.8) sepia(0.1) saturate(0) contrast(1.5) drop-shadow(0px 10px 15px rgba(0,0,0,0.6))',
                  transform: `scale(${1 - i * 0.08})`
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
          <h2 className="hs-intro-title type-title works-title-anim" style={{ marginBottom: 0, color: 'white', overflow: 'hidden' }}>
            <AnimatedText text="Recent Freelance Works." as="span" splitType="chars" colorfulAppearance={true} duration={0.8} stagger={0.02} delay={0.2} />
          </h2>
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
                <div className="sticky-col-left card-anim-element">
                  <div className="sticky-meta">
                    <span className="sticky-index">0{index + 1}</span>
                    <span className="sticky-category">{work.category}</span>
                  </div>

                  <div className="sticky-title-wrapper">
                    <h2 className="sticky-title type-heading-md" style={{ margin: 0 }}>
                      {work.title}
                      <span className="sticky-role type-body">— {work.role}</span>
                    </h2>
                  </div>

                  <div className="sticky-tags">
                    <span className="sticky-tag">{work.role}</span>
                    <span className="sticky-tag">{work.tech}</span>
                  </div>
                </div>

                {/* Middle Column: Description */}
                <div className="sticky-col-mid card-anim-element">
                  <MobileDropdownText text={work.description} className="sticky-desc type-body" maxLength={80} />
                </div>

              </div>

            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
