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
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const checkMobile = () => {
      const isTouch = window.matchMedia('(pointer: coarse)').matches;
      const isSmallScreen = window.innerWidth <= 991;
      setIsMobile(isTouch || isSmallScreen);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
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
      const cursors = gsap.utils.toArray('.cursor-ghost');
      gsap.set(cursors, { xPercent: -50, yPercent: -50 });
      
      const xTos = cursors.map((c: any, i) => gsap.quickTo(c, "x", { duration: 0.1 + i * 0.12, ease: "power3.out" }));
      const yTos = cursors.map((c: any, i) => gsap.quickTo(c, "y", { duration: 0.1 + i * 0.12, ease: "power3.out" }));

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

    // 3. Card Animations (enabled for ALL devices to match desktop smoothness)
    const cards = gsap.utils.toArray('.sticky-card');
    
    cards.forEach((card: any, i: number) => {
      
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
          scrub: true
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
            scrub: true,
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
      
      // Memory-Optimized Video Play Logic (All Devices)
      const progressBar = card.querySelector('.card-progress-bar');
      const placeholder = card.querySelector('.mobile-video-placeholder');
      let playTimeout: ReturnType<typeof setTimeout>;
      let progressTween: gsap.core.Tween;

      ScrollTrigger.create({
        trigger: card,
        start: "top center",
        end: "bottom center",
        onEnter: () => {
          const vid = bgImage as HTMLVideoElement;
          if (vid) {
            // Lazy load video source to prevent memory leak
            if (!vid.src && vid.dataset.src) {
              vid.src = vid.dataset.src;
              vid.load();
            }
            
            if (progressBar && !isMobileView) {
              progressTween = gsap.fromTo(progressBar, 
                { width: '0%' }, 
                { width: '100%', duration: 3, ease: 'linear' }
              );
              playTimeout = setTimeout(() => {
                vid.play().catch(() => console.log('play error'));
                gsap.to(progressBar, { opacity: 0, duration: 0.5 });
              }, 3000);
            } else {
              // Mobile: Play almost instantly when in view
              playTimeout = setTimeout(() => {
                vid.play().catch(() => console.log('play error'));
                if (placeholder) gsap.to(placeholder, { opacity: 0, duration: 1 });
              }, 500);
            }
          }
        },
        onLeave: () => {
          const vid = bgImage as HTMLVideoElement;
          if (vid) {
            clearTimeout(playTimeout);
            if (progressTween) progressTween.kill();
            if (progressBar) gsap.set(progressBar, { width: '0%', opacity: 1 });
            vid.pause();
            vid.removeAttribute('src'); // Free GPU/RAM memory immediately!
            vid.load();
            if (placeholder) gsap.set(placeholder, { opacity: 0.1 });
          }
        },
        onEnterBack: () => {
          const vid = bgImage as HTMLVideoElement;
          if (vid) {
            if (!vid.src && vid.dataset.src) {
              vid.src = vid.dataset.src;
              vid.load();
            }
            if (progressBar && !isMobileView) {
              progressTween = gsap.fromTo(progressBar, 
                { width: '0%' }, 
                { width: '100%', duration: 3, ease: 'linear' }
              );
              playTimeout = setTimeout(() => {
                vid.play().catch(() => console.log('play error'));
                gsap.to(progressBar, { opacity: 0, duration: 0.5 });
              }, 3000);
            } else {
              playTimeout = setTimeout(() => {
                vid.play().catch(() => console.log('play error'));
                if (placeholder) gsap.to(placeholder, { opacity: 0, duration: 1 });
              }, 500);
            }
          }
        },
        onLeaveBack: () => {
          const vid = bgImage as HTMLVideoElement;
          if (vid) {
            clearTimeout(playTimeout);
            if (progressTween) progressTween.kill();
            if (progressBar) gsap.set(progressBar, { width: '0%', opacity: 1 });
            vid.pause();
            vid.removeAttribute('src'); // Free GPU/RAM memory immediately!
            vid.load();
            if (placeholder) gsap.set(placeholder, { opacity: 0.1 });
          }
        },
      });
      
    });

    return () => {
      if (moveCursor) {
        window.removeEventListener("mousemove", moveCursor);
      }
    };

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
            <div className="sticky-card-bg z-[3] absolute top-0 left-0 w-full h-full" style={{ backgroundColor: '#111' }}>
              {/* Always render video tag (data-src prevents load, so no SSR memory leak!) */}
              <video 
                data-src={`${work.video}#t=0.001`}
                loop
                muted
                playsInline
                preload="none"
                className="sticky-image"
                style={{ display: 'block', objectFit: 'cover', width: '100%', height: '100%' }}
              />
              
              {(!mounted || isMobile) && (
                <div className="mobile-video-placeholder" style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.1, position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }}>
                  <img src={work.logo} alt={work.title} style={{ width: '40%', objectFit: 'contain', filter: 'brightness(0) invert(1)' }} />
                </div>
              )}
              <div className="sticky-overlay"></div>
            </div>

            {/* Content inside the card */}
            <div className="sticky-card-content container">
              
              <div className="sticky-content-inner">
                
                {/* Left Column: Identity & Tags */}
                <div className="sticky-col-left card-anim-element">

                  {/* Progress bar container (Stay to play indicator) - Hidden on Mobile */}
                  {!isMobile && (
                    <div className="card-progress-bar-container" style={{ width: '100%', maxWidth: '120px', height: '2px', backgroundColor: 'rgba(255,255,255,0.2)', marginBottom: '1rem', overflow: 'hidden', borderRadius: '2px' }}>
                      <div className="card-progress-bar" style={{ width: '0%', height: '100%', backgroundColor: '#fff' }}></div>
                    </div>
                  )}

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

    </section>
  );
}
