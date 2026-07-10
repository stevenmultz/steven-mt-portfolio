"use client";

import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import AnimatedText from '../ui/AnimatedText';
import './WorksSection.css';
import { WORKS_DATA, ALL_SERVICES } from '@/constants/data';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function WorksSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredLogo, setHoveredLogo] = useState<{src: string, size: number} | null>(null);
  const [invertCursor, setInvertCursor] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 991);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useGSAP(() => {
    if (!containerRef.current) return;
    
    // Don't setup heavy desktop animations on mobile
    if (isMobile || (typeof window !== 'undefined' && window.innerWidth <= 991)) {
      // User requested completely static on mobile
      gsap.set('.works-label-anim, .works-title-anim', { opacity: 1, y: 0 });
      return;
    }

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
      
      // Video and Content scales from 0 to 1, starting last so it's the smallest during scroll
      const content = card.querySelector('.sticky-card-content');
      enterTl.fromTo([bg, content], { scale: 0 }, { scale: 1, ease: 'none' }, 0.3);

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
        exitTl.to(content, { opacity: 0, scale: 0, ease: 'none', duration: 0.2 }, 0);
        
        // Video shrinks
        exitTl.fromTo(bg, { scale: 1, opacity: 1 }, { scale: 0, opacity: 0, ease: 'none', immediateRender: false }, 0);
        
        // Ghosts shrink but lag behind (so they are larger than the video as it shrinks)
        exitTl.fromTo(g1, { scale: 1, opacity: 1.0 }, { scale: 0, opacity: 0, ease: 'none', immediateRender: false }, 0.1);
        exitTl.fromTo(g2, { scale: 1, opacity: 0.6 }, { scale: 0, opacity: 0, ease: 'none', immediateRender: false }, 0.2);
        exitTl.fromTo(g3, { scale: 1, opacity: 0.3 }, { scale: 0, opacity: 0, ease: 'none', immediateRender: false }, 0.3);
      }
      
      const bgImage = card.querySelector('.sticky-image');
      
      // Play video only when in view to save GPU/Battery on mobile
      ScrollTrigger.create({
        trigger: card,
        start: "top center",
        end: "bottom center",
        onEnter: () => {
          const vid = bgImage as HTMLVideoElement;
          if (vid) {
            if (!vid.getAttribute('src') && window.innerWidth <= 768) {
              vid.setAttribute('src', WORKS_DATA[i].video);
            }
            vid.play().catch(()=>console.log('play error'));
          }
        },
        onLeave: () => {
          const vid = bgImage as HTMLVideoElement;
          if (vid) {
            vid.pause();
            if (window.innerWidth <= 768) {
              vid.removeAttribute('src');
              vid.load();
            }
          }
        },
        onEnterBack: () => {
          const vid = bgImage as HTMLVideoElement;
          if (vid) {
            if (!vid.getAttribute('src') && window.innerWidth <= 768) {
              vid.setAttribute('src', WORKS_DATA[i].video);
            }
            vid.play().catch(()=>console.log('play error'));
          }
        },
        onLeaveBack: () => {
          const vid = bgImage as HTMLVideoElement;
          if (vid) {
            vid.pause();
            if (window.innerWidth <= 768) {
              vid.removeAttribute('src');
              vid.load();
            }
          }
        },
      });
      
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

  }, { scope: containerRef, dependencies: [isMobile] });

  return (
    <section ref={containerRef} id="works" className="sticky-works-section bg-black" style={{ paddingTop: isMobile ? 'var(--layout-padding-y)' : 0 }}>
      
      {/* Custom Floating Logo Cursor with Ghost Snake Effect */}
      {!isMobile && (
        <div className="hide-on-mobile pointer-events-none z-[9999]">
          {[...Array(3)].map((_, i) => (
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
      )}

      <div className="container works-title-container pb-[clamp(3rem,10vw,8rem)] pt-[clamp(2rem,8vw,6rem)] z-10 relative flex flex-wrap justify-between items-end gap-[clamp(1rem,4vw,2rem)]">
        <div>
          <div className="section-header-top works-label-anim mb-[clamp(0.5rem,2vw,1rem)] opacity-50 overflow-hidden">
            {isMobile ? (
              <span className="section-header-label type-label">Selected Projects</span>
            ) : (
              <AnimatedText text="Selected Projects" as="span" className="section-header-label type-label" splitType="chars" duration={0.8} stagger={0.02} delay={0} />
            )}
          </div>
          <h2 className="hs-intro-title type-heading-md works-title-anim mb-0 text-white overflow-hidden font-[family-name:var(--font-heading)] font-normal tracking-[2px] antialiased [WebkitTextStroke:1px_currentColor]">
            {isMobile ? (
              <span>Recent Freelance Works.</span>
            ) : (
              <AnimatedText text="Recent Freelance Works." as="span" splitType="chars" colorfulAppearance={true} duration={0.8} stagger={0.02} delay={0.2} />
            )}
          </h2>
        </div>
      </div>

      {!isMobile ? (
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
              <div className="sticky-card-ghost ghost-3 hide-on-mobile" style={{ backgroundColor: 'var(--color-ghost-3, #333)', zIndex: 0 }}></div>
              <div className="sticky-card-ghost ghost-2 hide-on-mobile" style={{ backgroundColor: 'var(--color-ghost-2, #888)', zIndex: 1 }}></div>
              <div className="sticky-card-ghost ghost-1 hide-on-mobile" style={{ backgroundColor: 'var(--color-ghost-1, #fff)', zIndex: 2 }}></div>

              {/* Full background video with gradient overlay */}
              <div className="sticky-card-bg z-[3] absolute top-0 left-0 w-full h-full">
                <video 
                  src={work.video}
                  loop
                  muted
                  playsInline
                  preload="none"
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
                      <div className="sticky-title-row flex items-center gap-[0.5em]">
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
                      <span className="sticky-country flex items-center gap-[0.4em]">
                        {work.category} <span className="opacity-50">•</span> {work.country} 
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
      ) : (
        /* --- MOBILE SPECIFIC VIEW --- */
        <div className="mobile-cards-wrapper" style={{ display: 'flex', flexDirection: 'column', gap: '2rem', padding: '0 5vw', paddingBottom: '4rem' }}>
          {WORKS_DATA.map((work) => (
            <div 
              key={work.id}
              className="mobile-freelance-card" 
              onClick={() => window.open(work.link, '_blank')}
              style={{ 
                backgroundColor: '#111', 
                borderRadius: '16px', 
                padding: '1.5rem', 
                display: 'flex', 
                flexDirection: 'column', 
                gap: '1.5rem',
                border: '1px solid rgba(255,255,255,0.1)',
                cursor: 'pointer'
              }}
            >
              {/* Card Header */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                {work.logo && (
                  <div style={{ 
                    backgroundColor: work.invertLogo ? 'rgba(255,255,255,0.05)' : 'white', 
                    padding: '0.6rem', 
                    borderRadius: '8px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '48px',
                    height: '48px',
                    flexShrink: 0
                  }}>
                    <Image 
                      src={work.logo} 
                      alt={`${work.title} logo`} 
                      width={40}
                      height={40}
                      style={{ 
                        objectFit: 'contain',
                        width: '100%',
                        height: '100%',
                        filter: work.invertLogo ? 'brightness(0) invert(1)' : 'none'
                      }} 
                    />
                  </div>
                )}
                <div>
                  <h3 style={{ margin: 0, fontSize: '1.3rem', color: 'white', fontFamily: 'var(--font-heading)', fontWeight: 500, lineHeight: 1.2 }}>
                    {work.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-body)', marginTop: '0.3rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {work.category} • {work.country}
                  </p>
                </div>
              </div>

              {/* Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                {work.services.map((svc, i) => (
                  <span key={i} style={{ 
                    fontSize: '0.7rem', 
                    padding: '0.3rem 0.6rem', 
                    backgroundColor: 'rgba(255,255,255,0.05)', 
                    border: '1px solid rgba(255,255,255,0.1)', 
                    borderRadius: '100px', 
                    color: 'white',
                    fontFamily: 'var(--font-body)'
                  }}>
                    {svc}
                  </span>
                ))}
              </div>

              <div style={{ width: '100%', height: '1px', backgroundColor: 'rgba(255,255,255,0.1)', margin: '0.5rem 0' }}></div>

              {/* Video placed above credits as requested */}
              {work.video && (
                <div style={{ width: '100%', aspectRatio: '16/9', borderRadius: '12px', overflow: 'hidden', backgroundColor: '#111', border: '1px solid rgba(255,255,255,0.1)', marginBottom: '0.5rem' }}>
                  <video 
                    src={work.video} 
                    autoPlay 
                    loop 
                    muted 
                    playsInline 
                    style={{ width: '100%', height: '100%', display: 'block', objectFit: 'cover' }} 
                  />
                </div>
              )}

              {/* Credits */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                {work.credits && work.credits.map((credit, i) => (
                  <div key={i}>
                    <div style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.2rem' }}>{credit.key}</div>
                    <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.9)', fontWeight: 500, lineHeight: 1.3 }}>{credit.value}</div>
                  </div>
                ))}
              </div>

              {/* Action Button */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', padding: '0.8rem', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '100px', marginTop: '0.5rem' }}>
                <span style={{ fontSize: '0.9rem', color: 'white', fontWeight: 500, fontFamily: 'var(--font-heading)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  Visit Site
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17l9.2-9.2M17 17V7H7"/>
                  </svg>
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

    </section>
  );
}
