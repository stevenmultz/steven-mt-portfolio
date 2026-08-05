"use client";

import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import AnimatedText from '../ui/AnimatedText';
import './WorksSection.css';
import { WORKS_DATA } from '@/constants/data';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function WorksSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredLogo, setHoveredLogo] = useState<{src: string, size: number} | null>(null);
  const [invertCursor, setInvertCursor] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setMounted(true), 0);
    const checkMobile = () => {
      const isTouch = window.matchMedia('(pointer: coarse)').matches;
      const isSmallScreen = window.innerWidth <= 991;
      setIsMobile(isTouch || isSmallScreen);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  useGSAP(() => {
    if (!containerRef.current) return;
    
    const isMobileView = isMobile || (typeof window !== 'undefined' && window.innerWidth <= 991);
    
    // 1. Entrance animations for section titles (enabled for ALL devices now)
    gsap.fromTo('.works-label-anim', 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.works-title-container', start: 'top 85%' } }
    );



    // 2. Custom Cursor tracking (Desktop ONLY - saves battery and pointless on touch)
    let moveCursor: ((e: MouseEvent) => void) | null = null;
    if (!isMobileView) {
      const cursors = gsap.utils.toArray('.cursor-ghost') as Element[];
      gsap.set(cursors, { xPercent: -50, yPercent: -50 });
      const xTos = cursors.map((c: Element, i) => gsap.quickTo(c, "x", { duration: 0.1 + i * 0.12, ease: "power3.out" }));
      const yTos = cursors.map((c: Element, i) => gsap.quickTo(c, "y", { duration: 0.1 + i * 0.12, ease: "power3.out" }));

      let ticking = false;
      moveCursor = (e: MouseEvent) => {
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
    }

    // 3. Card Animations (Desktop Only)
    if (!isMobileView) {
      const cards = gsap.utils.toArray('.sticky-card') as Element[];
      
      cards.forEach((card: Element, i: number) => {
      
      // Text Entrance Animation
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
      
      // Card Background & Ghost Entrance Scaling
      const bg = card.querySelector('.sticky-card-bg');
      const g1 = card.querySelector('.ghost-1');
      const g2 = card.querySelector('.ghost-2');
      const g3 = card.querySelector('.ghost-3');
      const content = card.querySelector('.sticky-card-content');
      
      const enterTl = gsap.timeline({
        scrollTrigger: {
          trigger: card,
          start: "top bottom",
          end: "top top",
          scrub: 1
        }
      });
      
      if (!isMobileView) {
        enterTl.fromTo(g3, { scale: 0, opacity: 0.3 }, { scale: 1, opacity: 0, ease: 'none' }, 0.0);
        enterTl.fromTo(g2, { scale: 0, opacity: 0.6 }, { scale: 1, opacity: 0, ease: 'none' }, 0.1);
        enterTl.fromTo(g1, { scale: 0, opacity: 1.0 }, { scale: 1, opacity: 0, ease: 'none' }, 0.2);
      }
      enterTl.fromTo([bg, content], { scale: 0 }, { scale: 1, ease: 'none' }, 0.3);

      // Final Card Exit Shrink Animation
      if (i === cards.length - 1) {
        const exitTl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "bottom bottom", 
            end: "bottom top",      
            scrub: 1,
          }
        });
        
        exitTl.to(content, { opacity: 0, scale: 0, ease: 'none', duration: 0.2 }, 0);
        exitTl.fromTo(bg, { scale: 1, opacity: 1 }, { scale: 0, opacity: 0, ease: 'none', immediateRender: false }, 0);
        if (!isMobileView) {
          exitTl.fromTo(g1, { scale: 1, opacity: 1.0 }, { scale: 0, opacity: 0, ease: 'none', immediateRender: false }, 0.1);
          exitTl.fromTo(g2, { scale: 1, opacity: 0.6 }, { scale: 0, opacity: 0, ease: 'none', immediateRender: false }, 0.2);
          exitTl.fromTo(g3, { scale: 1, opacity: 0.3 }, { scale: 0, opacity: 0, ease: 'none', immediateRender: false }, 0.3);
        }
      }
      
      const bgImage = card.querySelector('.sticky-image');
      
      // Memory-Optimized Video Play Logic (All Devices) - Instant Play
      const placeholder = card.querySelector('.mobile-video-placeholder');

      ScrollTrigger.create({
        trigger: card,
        start: "top center",
        end: "bottom center",
        onEnter: () => {
          const vid = bgImage as HTMLVideoElement;
          if (vid && typeof vid.play === 'function') {
            const playPromise = vid.play();
            if (playPromise !== undefined) {
              playPromise.then(() => {
                if (placeholder) gsap.to(placeholder, { opacity: 0, duration: 1 });
              }).catch(() => {
                // play error on enter
              });
            } else {
              if (placeholder) gsap.to(placeholder, { opacity: 0, duration: 1 });
            }
          }
        },
        onLeave: () => {
          const vid = bgImage as HTMLVideoElement;
          if (vid && typeof vid.pause === 'function') {
            vid.pause();
            if (placeholder) gsap.set(placeholder, { opacity: 0.1 });
          }
        },
        onEnterBack: () => {
          const vid = bgImage as HTMLVideoElement;
          if (vid && typeof vid.play === 'function') {
            const playPromise = vid.play();
            if (playPromise !== undefined) {
              playPromise.then(() => {
                if (placeholder) gsap.to(placeholder, { opacity: 0, duration: 1 });
              }).catch(() => {
                // play error on enter back
              });
            } else {
              if (placeholder) gsap.to(placeholder, { opacity: 0, duration: 1 });
            }
          }
        },
        onLeaveBack: () => {
          const vid = bgImage as HTMLVideoElement;
          if (vid && typeof vid.pause === 'function') {
            vid.pause();
            if (placeholder) gsap.set(placeholder, { opacity: 0.1 });
          }
        },
      });
    });
    }

    return () => {
      if (moveCursor) {
        window.removeEventListener("mousemove", moveCursor);
      }
    };

  }, { scope: containerRef, dependencies: [isMobile] });

  return (
    <section ref={containerRef} id="works" className="sticky-works-section">
      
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

      <div className="container works-title-container mb-section-gap z-10 relative flex flex-wrap justify-between items-end gap-element-sm">
        <div>
          <div className="section-header-top works-label-anim mb-[clamp(0.5rem,2vw,1rem)] opacity-50 overflow-hidden">
            {isMobile ? (
              <span className="section-header-label type-label">Projects</span>
            ) : (
              <AnimatedText text="Projects" as="span" className="section-header-label type-label" splitType="chars" duration={0.8} stagger={0.02} delay={0} />
            )}
          </div>
          <h2 className="hs-intro-title works-title-anim mb-0 text-white overflow-hidden font-[family-name:var(--font-heading)] font-normal tracking-[2px] antialiased [WebkitTextStroke:1px_currentColor]">
            {isMobile ? (
              <span>Some of the work I&apos;ve done so far.</span>
            ) : (
              <AnimatedText text="Some of the work I've done so far." as="span" splitType="chars" colorfulAppearance={true} duration={0.8} stagger={0.02} delay={0.2} />
            )}
          </h2>
        </div>
      </div>

      <div className="sticky-cards-wrapper hidden md:block">
        {WORKS_DATA.map((work) => (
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

            <div className="sticky-card-bg z-[3] absolute top-0 left-0 w-full h-full" style={{ backgroundColor: '#111' }}>
              {/* Render video everywhere, but use preload="none" on mobile to save RAM until played */}
              <video 
                src={`${work.video}#t=0.001`}
                loop
                muted
                playsInline
                preload={isMobile ? "none" : "metadata"}
                className="sticky-image"
                style={{ display: 'block', objectFit: 'cover', width: '100%', height: '100%' }}
              />
              
              {(!mounted || isMobile) && (
                <div className="mobile-video-placeholder" style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.1, position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }}>
                  <Image src={work.logo} alt={work.title} width={200} height={100} style={{ width: '40%', height: 'auto', objectFit: 'contain', filter: 'brightness(0) invert(1)' }} />
                </div>
              )}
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

                  {work.description && (
                    <p className="my-4 text-[var(--color-text-light)] type-body-2 leading-relaxed max-w-[90%] md:max-w-[400px]">
                      {work.description}
                    </p>
                  )}
                  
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

      {/* Mobile Layout: Simplified Stacked Overlay List */}
      <div className="mobile-works-wrapper block md:hidden w-full flex flex-col gap-8 mt-8 pb-16">
        {WORKS_DATA.map((work) => (
          <div 
            key={`mobile-${work.id}`} 
            className="mobile-work-card w-full relative overflow-hidden bg-[#111]" 
            style={{ borderRadius: '12px' }}
          >
            {/* Video Container (Plays on click) */}
            <div className="w-full aspect-[4/5] relative">
               <video 
                  src={`${work.video}#t=0.001`}
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                  onClick={(e) => {
                    const vid = e.currentTarget;
                    if (vid.paused) vid.play();
                    else vid.pause();
                  }}
                />
            </div>
            
            {/* Info Container Overlay (Menimpa video di bawah) */}
            <div className="absolute bottom-0 left-0 w-full p-5 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/50 to-transparent pointer-events-none">
              
              {/* Logo & Title */}
              <div className="flex items-center gap-3 mb-1">
                {work.logo && (
                  <div className="relative w-6 h-6 flex-shrink-0 flex items-center justify-center">
                    <Image 
                      src={work.logo} 
                      alt={`${work.title} logo`} 
                      fill
                      style={{ 
                        objectFit: 'contain',
                        filter: 'brightness(0) invert(1)' 
                      }} 
                    />
                  </div>
                )}
                <h3 className="type-body-1 font-heading text-white m-0 uppercase tracking-widest text-[1.1rem]">
                  {work.title}
                </h3>
              </div>

              {/* Category & Country */}
              <p className="type-caption text-white/70 m-0 mt-1 tracking-wide">
                {work.category} <span className="mx-1 opacity-50">•</span> {work.country}
              </p>

              {/* Services */}
              <p className="type-caption text-white/50 mt-2 m-0 uppercase tracking-widest text-[0.65rem]">
                {work.services.join(', ')}
              </p>

              {/* Visit Link Button */}
              <a 
                href={work.link}
                target="_blank"
                rel="noopener noreferrer"
                className="pointer-events-auto mt-5 px-5 py-2.5 border border-white/20 rounded-full flex items-center gap-2 text-white text-[10px] uppercase tracking-[0.2em] w-fit backdrop-blur-md bg-black/20 hover:bg-white hover:text-black transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                Visit Link
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
              
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
