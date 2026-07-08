"use client";

import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import AnimatedText from '../ui/AnimatedText';
import MobileDropdownText from '../ui/MobileDropdownText';
import './WorksSection.css';
import { WORKS_DATA, ALL_SERVICES } from '@/constants/data';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}



export default function WorksSection() {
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

    let ticking = false;
    const moveCursor = (e: MouseEvent) => {
      if (!ticking) {
        requestAnimationFrame(() => {
          xTos.forEach(fn => fn(e.clientX));
          yTos.forEach(fn => fn(e.clientY));
          ticking = false;
        });
        ticking = true;
      }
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
      
      // Entrance animation for every card background and ghost (Echo Ghost Effect)
      const bg = card.querySelector('.sticky-card-bg');
      const g1 = card.querySelector('.ghost-1');
      const g2 = card.querySelector('.ghost-2');
      const g3 = card.querySelector('.ghost-3');
      
      const enterTl = gsap.timeline({
        scrollTrigger: {
          trigger: card,
          start: "top bottom",
          end: "top top",
          scrub: true
        }
      });
      
      // Ghosts scale from 0 to 1, starting earlier so they are larger than the video during scroll
      enterTl.fromTo(g3, { scale: 0, opacity: 0.3 }, { scale: 1, opacity: 0, ease: 'none' }, 0.0);
      enterTl.fromTo(g2, { scale: 0, opacity: 0.6 }, { scale: 1, opacity: 0, ease: 'none' }, 0.1);
      enterTl.fromTo(g1, { scale: 0, opacity: 1.0 }, { scale: 1, opacity: 0, ease: 'none' }, 0.2);
      
      // Video scales from 0 to 1, starting last so it's the smallest during scroll
      enterTl.fromTo(bg, { scale: 0 }, { scale: 1, ease: 'none' }, 0.3);

      // Exit animation for the last card (scale down to small and fade out, with ghost echoes)
      if (i === cards.length - 1) {
        const exitTl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "bottom bottom", // Starts shrinking when the section's bottom hits viewport bottom
            end: "bottom top",      // Ends when section completely leaves viewport
            scrub: true,
          }
        });
        
        const content = card.querySelector('.sticky-card-content');
        
        // Content fades out first
        exitTl.to(content, { opacity: 0, ease: 'none', duration: 0.2 }, 0);
        
        // Video shrinks
        exitTl.fromTo(bg, { scale: 1, opacity: 1 }, { scale: 0, opacity: 0, ease: 'none' }, 0);
        
        // Ghosts shrink but lag behind (so they are larger than the video as it shrinks)
        exitTl.fromTo(g1, { scale: 1, opacity: 1.0 }, { scale: 0, opacity: 0, ease: 'none', immediateRender: false }, 0.1);
        exitTl.fromTo(g2, { scale: 1, opacity: 0.6 }, { scale: 0, opacity: 0, ease: 'none', immediateRender: false }, 0.2);
        exitTl.fromTo(g3, { scale: 1, opacity: 0.3 }, { scale: 0, opacity: 0, ease: 'none', immediateRender: false }, 0.3);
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
      );
      
      // Play video only when card is in viewport
      if (bgImage && bgImage.tagName.toLowerCase() === 'video') {
        ScrollTrigger.create({
          trigger: card,
          start: "top bottom",
          end: "bottom top",
          onEnter: () => (bgImage as HTMLVideoElement).play().catch(() => {}),
          onLeave: () => (bgImage as HTMLVideoElement).pause(),
          onEnterBack: () => (bgImage as HTMLVideoElement).play().catch(() => {}),
          onLeaveBack: () => (bgImage as HTMLVideoElement).pause(),
        });
      }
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
              <Image 
                src={hoveredLogo.src} 
                alt="Cursor Logo" 
                width={hoveredLogo.size * 1.2}
                height={hoveredLogo.size * 1.2}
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
          <h2 className="hs-intro-title type-heading-md works-title-anim" style={{ marginBottom: 0, color: 'white', overflow: 'hidden', fontFamily: 'var(--font-heading)', fontWeight: 'normal', WebkitFontSmoothing: 'none', WebkitTextStroke: '1px currentColor', letterSpacing: '2px' }}>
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
            
            {/* Echo Ghosts matching HeroSection */}
            <div className="sticky-card-ghost ghost-3" style={{ backgroundColor: '#333333', zIndex: 0 }}></div>
            <div className="sticky-card-ghost ghost-2" style={{ backgroundColor: '#888888', zIndex: 1 }}></div>
            <div className="sticky-card-ghost ghost-1" style={{ backgroundColor: '#ffffff', zIndex: 2 }}></div>

            {/* Full background video with gradient overlay */}
            <div className="sticky-card-bg" style={{ zIndex: 3, position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
              <video 
                src={work.video}
                loop
                muted
                playsInline
                preload="auto"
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
                        <Image 
                          src={work.logo} 
                          alt={`${work.title} logo`} 
                          width={100}
                          height={20}
                          style={{ 
                            height: '1.2em', 
                            width: 'auto', 
                            objectFit: 'contain',
                            filter: 'brightness(0) invert(1)'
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
