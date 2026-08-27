"use client";

import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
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
    let resizeTimer: ReturnType<typeof setTimeout>;
    const checkMobile = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
        const isSmallScreen = window.innerWidth <= 991;
        setIsMobile(isTouch || isSmallScreen);
      }, 150);
    };
    
    // Run immediately without delay for initial check, but queued to avoid cascading render error
    setTimeout(() => {
      const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
      const isSmallScreen = window.innerWidth <= 991;
      setIsMobile(isTouch || isSmallScreen);
    }, 0);

    window.addEventListener('resize', checkMobile);
    return () => {
      clearTimeout(timer);
      clearTimeout(resizeTimer);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  useGSAP(() => {
    if (!containerRef.current) return;
    
    const isMobileView = isMobile || (typeof window !== 'undefined' && window.innerWidth <= 991);

    const mm = gsap.matchMedia();

    mm.add("(min-width: 769px)", () => {
      gsap.fromTo('.quick-link-anim', 
        { opacity: 0, filter: 'blur(20px)' },
        {
          opacity: 1, filter: 'blur(0px)', duration: 1.2, stagger: 0.05, ease: 'power2.out', 
          scrollTrigger: { trigger: '.works-title-container', start: 'top 95%', toggleActions: 'play reverse play reverse' }
        }
      );
    });

    mm.add("(max-width: 768px)", () => {
      gsap.fromTo('.quick-link-anim', 
        { opacity: 0, y: 10 },
        {
          opacity: 1, y: 0, duration: 1.2, stagger: 0.05, ease: 'power2.out', 
          scrollTrigger: { trigger: '.works-title-container', start: 'top 95%', toggleActions: 'play reverse play reverse' }
        }
      );
    });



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

    // 3. Card Animations (enabled for ALL devices to match desktop smoothness)
    const cards = gsap.utils.toArray('.sticky-card') as Element[];
    
    cards.forEach((card: Element) => {
      
      // Text Entrance Animation
      const textElements = card.querySelectorAll('.card-anim-element');
      
      mm.add("(min-width: 769px)", () => {
        gsap.fromTo(textElements, 
          { filter: 'blur(10px)', opacity: 0 }, 
          {
            filter: 'blur(0px)', opacity: 1, duration: 1.0, stagger: 0.15, ease: 'power3.out',
            scrollTrigger: {
              trigger: card, start: "top 35%", end: "bottom top", toggleActions: "play reverse play reverse",
            }
          }
        );
      });

      mm.add("(max-width: 768px)", () => {
        gsap.fromTo(textElements, 
          { y: 10, opacity: 0 }, 
          {
            y: 0, opacity: 1, duration: 1.0, stagger: 0.15, ease: 'power3.out',
            scrollTrigger: {
              trigger: card, start: "top 35%", end: "bottom top", toggleActions: "play reverse play reverse",
            }
          }
        );
      });
      
      // Card Background & Ghost Entrance Scaling
      // Mobile: SKIP seluruh enterTl — tidak ada scale-in scrub.
      // Kartu langsung muncul full-size; sticky stacking effect tetap berjalan.
      // Ini menghilangkan 5 scrub ScrollTrigger (update transform per frame) dari mobile.
      if (!isMobileView) {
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

        enterTl.fromTo(g3, { scale: 0, opacity: 0.3 }, { scale: 1, opacity: 0, ease: 'none' }, 0.0);
        enterTl.fromTo(g2, { scale: 0, opacity: 0.6 }, { scale: 1, opacity: 0, ease: 'none' }, 0.1);
        enterTl.fromTo(g1, { scale: 0, opacity: 1.0 }, { scale: 1, opacity: 0, ease: 'none' }, 0.2);
        enterTl.fromTo([bg, content], { scale: 0 }, { scale: 1, ease: 'none' }, 0.3);
      }

      // Final Card will natively scroll out of view (no exit animation needed)
      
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

    return () => {
      if (moveCursor) {
        window.removeEventListener("mousemove", moveCursor);
      }
    };

  }, { scope: containerRef, dependencies: [isMobile] });

  return (
    <section ref={containerRef} id="works" className="sticky-works-section section-spacing">
      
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

      <div className="container works-title-container section-rows">
        
        {/* ROW 1: Section Header */}
        <div className="grid-12 w-full">
          <div className="col-span-12 md:col-span-5 lg:col-span-5 flex flex-col items-start">
            <div className="section-header-top overflow-hidden">
              <span className="text-label inline-flex items-center gap-3 font-heading uppercase tracking-[0.15em]">
                <span className="w-1.5 h-1.5 bg-[var(--color-text)] inline-block -translate-y-[1px]"></span>
                MT003-PROJECTS
              </span>
            </div>
          </div>
        </div>
        
        {/* ROW 2: Quick Links — Desktop only, hidden on mobile */}
        <div className="hidden md:block">
          <div className="grid-12 w-full">
            <div className="col-span-12 md:col-span-12 lg:col-span-12 flex flex-col items-start">
              <div className="projects-quick-links flex flex-wrap items-center gap-2 text-white text-body-main font-body uppercase">
                {WORKS_DATA.map((work, index) => (
                   <React.Fragment key={`quick-link-${work.id}`}>
                     <div className="quick-link-anim inline-block">
                       <a 
                         href={work.link} 
                         target="_blank" 
                         rel="noopener noreferrer"
                         className="project-quick-link transition-opacity duration-300 hover:text-white"
                       >
                         {work.title}
                       </a>
                     </div>
                     {index < WORKS_DATA.length - 1 && (
                       <div className="quick-link-anim inline-flex items-center justify-center">
                         <div className="opacity-50 mx-2 flex items-center justify-center">
                           <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                             <path d="M12 6v12"/><path d="M17.196 9 6.804 15"/><path d="m6.804 9 10.392 6"/>
                           </svg>
                         </div>
                       </div>
                     )}
                   </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Spacer konsisten antara judul/quick-links dan sticky cards */}
      <div className="sticky-cards-wrapper" style={{ marginTop: 'var(--spacing-section-gap)' }}>
        {WORKS_DATA.map((work) => (
          <div 
            key={work.id} 
            className="sticky-card cursor-pointer"
            onClick={(e) => {
              if ((e.target as HTMLElement).closest('a')) return;
              if (isMobile) {
                const vid = e.currentTarget.querySelector('video');
                if (vid) {
                  if (vid.paused) vid.play();
                  else vid.pause();
                }
              } else {
                window.open(work.link, '_blank');
              }
            }}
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
                preload="metadata"
                className="sticky-image"
                style={{ display: 'block', objectFit: 'cover', width: '100%', height: '100%' }}
              />
              
              {(!mounted || isMobile) && (
                <div className="mobile-video-placeholder" style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0.1, position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }}>
                  <Image src={work.logo} alt={work.title} width={200} height={100} loading="lazy" style={{ width: '40%', height: 'auto', objectFit: 'contain', filter: 'brightness(0) invert(1)' }} />
                </div>
              )}
              <div className="sticky-overlay"></div>
            </div>

            {/* Content inside the card */}
            <div className="sticky-card-content section-spacing-pt container">
              
              {/* Card Inner - 12 Column Grid */}
              <div className="grid-12 max-w-[1500px] mx-auto">
                
                {/* ROW 1: Title & Logo */}
                <div className="col-span-12 md:col-span-5 flex items-center gap-[0.5em] card-anim-element">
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
                  {isMobile && (
                    <a href={work.link} target="_blank" rel="noopener noreferrer" className="ml-2 hover:opacity-70 transition-opacity" onClick={(e) => e.stopPropagation()}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white opacity-60">
                        <line x1="7" y1="17" x2="17" y2="7"></line>
                        <polyline points="7 7 17 7 17 17"></polyline>
                      </svg>
                    </a>
                  )}
                </div>

                {/* ROW 2: Category & Country */}
                <div className="col-span-12 md:col-span-5 flex items-center gap-[0.4em] card-anim-element">
                  <span className="sticky-country flex items-center gap-[0.4em]">
                    {work.category} <span className="opacity-50">•</span> {work.country} 
                  </span>
                </div>

                {/* ROW 3: Description */}
                <div className="col-span-12 md:col-span-5 card-anim-element">
                  {work.description && (
                    <p className="sticky-desc max-w-[90%] md:max-w-[400px]">
                      {work.description}
                    </p>
                  )}
                </div>
                
                {/* ROW 4: Tags */}
                <div className="col-span-12 md:col-span-5 flex flex-wrap gap-2 card-anim-element">
                  {work.services.map((svc, i) => (
                    <span key={i} className="sticky-tag">{svc}</span>
                  ))}
                </div>

                {/* MIDDLE COLUMN: Credits 1-2 (Spans all 4 rows) */}
                <div className="col-span-6 md:col-span-2 md:col-start-8 md:row-start-1 md:row-span-4 flex flex-col justify-center gap-4 card-anim-element">
                  {work.credits && work.credits.slice(0, 2).map((credit, i) => (
                    <div key={i} className="sticky-credit-item flex flex-col md:grid md:grid-cols-3 gap-1 md:gap-2 items-start w-full">
                      <span className="sticky-credit-key text-white/50 text-[10px] md:text-[var(--text-label)] md:text-white uppercase tracking-wider font-heading">{credit.key}</span>
                      <span className="sticky-credit-value text-xs md:text-body-main md:col-span-2">{credit.value}</span>
                    </div>
                  ))}
                </div>

                {/* RIGHT COLUMN: Credits 3-4 (Spans all 4 rows) */}
                <div className="col-span-6 md:col-span-3 md:col-start-10 md:row-start-1 md:row-span-4 flex flex-col justify-center gap-4 card-anim-element">
                  {work.credits && work.credits.slice(2, 4).map((credit, i) => (
                    <div key={i} className="sticky-credit-item flex flex-col md:grid md:grid-cols-3 gap-1 md:gap-2 items-start w-full">
                      <span className="sticky-credit-key text-white/50 text-[10px] md:text-[var(--text-label)] md:text-white uppercase tracking-wider font-heading">{credit.key}</span>
                      <span className="sticky-credit-value text-xs md:text-body-main md:col-span-2">{credit.value}</span>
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


