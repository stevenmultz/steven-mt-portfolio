'use client';

import React, { useRef, useState, useEffect } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import styles from './WorksSection.module.css';
import { EASE, FLICKER_KEYFRAMES } from '@/lib/animation';
import { WORKS_DATA } from '@/constants/data';
import { FILTER_IVORY, FILTER_IVORY_CURSOR, FILTER_INVERT_CURSOR } from '@/constants/colors';
import SectionLabel from '@/components/ui/SectionLabel';
import { BREAKPOINTS } from '@/constants/breakpoints';
import { useIsMobile } from '@/hooks/useIsMobile';
import { SECTION_IDS } from '@/constants/site';

import ProjectBrowserTab from '@/components/ui/ProjectBrowserTab';


/**
 * LazyVideo: loads video metadata only when the card is near the viewport.
 * Uses IntersectionObserver (rootMargin 200px) to assign src before the card enters view.
 * This prevents all 5 videos from opening network connections simultaneously on page load.
 */
function LazyVideo({ src, poster, isMobile, className, style }: { src: string; poster?: string; isMobile: boolean; className?: string; style?: React.CSSProperties }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!el.src) el.src = src;
          el.play().catch(() => {}); // Play silently if possible
        } else {
          el.pause();
        }
      },
      { rootMargin: '100px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [src, isMobile]);

  return (
    <video
      ref={videoRef}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      className={className}
      style={style}
    />
  );
}

export default function WorksSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleContainerRef = useRef<HTMLDivElement>(null);
  const [hoveredLogo, setHoveredLogo] = useState<{ src: string; size: number, invert: boolean } | null>(null);
  const isMobile = useIsMobile(BREAKPOINTS.MOBILE_CSS);

  // We will handle the appearance of titleContainerRef via GSAP ScrollTrigger for better timing control

  useGSAP(() => {
    if (!containerRef.current) return;
    const mm = gsap.matchMedia();

    // 1. Shared Initial States (No isMobile checks here)
    const headerElements = gsap.utils.toArray('.quick-link-anim') as HTMLElement[];
    gsap.set(headerElements, { opacity: 0, y: 15 });
    
    const cards = gsap.utils.toArray(`.${styles['sticky-card']}`) as Element[];
    cards.forEach((card: Element) => {
      const textElements = card.querySelectorAll('.card-anim-element') as NodeListOf<HTMLElement>;
      gsap.set(textElements, { opacity: 0, y: 30 });
    });

    mm.add({
      isDesktop: `(min-width: ${BREAKPOINTS.MOBILE_CSS + 1}px)`,
      isMobile: `(max-width: ${BREAKPOINTS.MOBILE_CSS}px)`,
    }, (context) => {
      const { isDesktop } = context.conditions as { isDesktop: boolean; isMobile: boolean };

      // Apply initial filters based on screen size safely inside matchMedia
      gsap.set(headerElements, { filter: isDesktop ? 'blur(4px)' : 'none' });
      cards.forEach((card: Element) => {
        const textElements = card.querySelectorAll('.card-anim-element') as NodeListOf<HTMLElement>;
        gsap.set(textElements, { filter: isDesktop ? 'blur(6px)' : 'none' });
      });

      // Quick links and Works headers animation with precise scroll timing (Recurring Flicker appearance)
      ScrollTrigger.create({
        trigger: titleContainerRef.current,
        start: 'top 65%',
        onEnter: () => {
          gsap.to(headerElements, {
            keyframes: FLICKER_KEYFRAMES,
            y: 0,
            filter: 'none',
            stagger: 0.06,
            overwrite: 'auto',
          });
        },
        onEnterBack: () => {
          gsap.to(headerElements, {
            keyframes: FLICKER_KEYFRAMES,
            y: 0,
            filter: 'none',
            stagger: 0.06,
            overwrite: 'auto',
          });
        },
        onLeave: () => {
          gsap.set(headerElements, { opacity: 0 });
        },
        onLeaveBack: () => {
          gsap.set(headerElements, { opacity: 0 });
        },
      });

      // Custom Cursor tracking (Desktop ONLY)
      let moveCursor: ((e: MouseEvent) => void) | null = null;
      if (isDesktop) {
        const cursors = gsap.utils.toArray('.cursor-ghost') as Element[];
        gsap.set(cursors, { xPercent: -50, yPercent: -50 });
        const xTos = cursors.map((c: Element, i) => gsap.quickTo(c, 'x', { duration: 0.1 + i * 0.12, ease: EASE.OUT }));
        const yTos = cursors.map((c: Element, i) => gsap.quickTo(c, 'y', { duration: 0.1 + i * 0.12, ease: EASE.OUT }));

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
        if (containerRef.current) {
          containerRef.current.addEventListener('mousemove', moveCursor as EventListener);
        } else {
          window.addEventListener('mousemove', moveCursor);
        }
      }

      // Card Animations
      cards.forEach((card: Element, index: number) => {
        const textElements = card.querySelectorAll('.card-anim-element') as NodeListOf<HTMLElement>;
        const contentWrapper = card.querySelector(`.${styles['sticky-card-content-wrapper']}`);
        
        ScrollTrigger.create({
          trigger: card,
          start: 'top 40%',
          onEnter: () => {
            gsap.to(textElements, {
              keyframes: [
                { filter: isDesktop ? 'blur(0px)' : 'none', y: 0, ease: EASE.OUT, opacity: 1, duration: 0.15 },
                ...FLICKER_KEYFRAMES.slice(1)
              ],
              stagger: 0.08,
              overwrite: 'auto',
            });
          },
          onEnterBack: () => {
            gsap.to(textElements, {
              keyframes: [
                { filter: isDesktop ? 'blur(0px)' : 'none', y: 0, ease: EASE.OUT, opacity: 1, duration: 0.15 },
                ...FLICKER_KEYFRAMES.slice(1)
              ],
              stagger: 0.08,
              overwrite: 'auto',
            });
          },
          onLeave: () => {
            gsap.to(textElements, {
              opacity: 0,
              y: -20,
              filter: isDesktop ? 'blur(6px)' : 'none',
              duration: 0.6,
              ease: 'power2.out',
              overwrite: 'auto',
            });
          },
          onLeaveBack: () => {
            gsap.to(textElements, {
              opacity: 0,
              y: 20,
              filter: isDesktop ? 'blur(6px)' : 'none',
              duration: 0.5,
              ease: 'power2.out',
              overwrite: 'auto',
            });
          },
        });

        // Card Background & Ghost Entrance Scaling (Desktop only)
        if (isDesktop) {
          const bg = card.querySelector(`.${styles['sticky-card-bg']}`);
          const g1 = card.querySelector('.ghost-1');
          const g2 = card.querySelector('.ghost-2');
          const g3 = card.querySelector('.ghost-3');

          const enterTl = gsap.timeline({
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'top top',
              scrub: 1,
            },
          });

          enterTl.fromTo(g3, { scale: 0, opacity: 0.3 }, { scale: 1, opacity: 0, ease: 'none' }, 0.0);
          enterTl.fromTo(g2, { scale: 0, opacity: 0.6 }, { scale: 1, opacity: 0, ease: 'none' }, 0.1);
          enterTl.fromTo(g1, { scale: 0, opacity: 1.0 }, { scale: 1, opacity: 0, ease: 'none' }, 0.2);
          enterTl.fromTo([bg, contentWrapper], { scale: 0 }, { scale: 1, ease: 'none' }, 0.3);

          // Smooth exit parallax when the next card scrolls in
          if (contentWrapper && index < cards.length - 1) {
            const nextCard = cards[index + 1];
            gsap.to(contentWrapper, {
              opacity: 0.2,
              scale: 0.94,
              y: -50,
              ease: 'none',
              scrollTrigger: {
                trigger: nextCard,
                start: 'top bottom',
                end: 'top top',
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            });
          }
        }
      });

      return () => {
        if (moveCursor) {
          if (containerRef.current) containerRef.current.removeEventListener('mousemove', moveCursor as EventListener);
          else window.removeEventListener('mousemove', moveCursor);
        }
      };
    });

  }, { scope: containerRef, dependencies: [] });

  return (
    <section ref={containerRef} id={SECTION_IDS.PROJECTS} className={`${styles['sticky-works-section']} section-spacing ${hoveredLogo ? styles['hide-global-cursor'] : ''}`}>

      {/* Custom Floating Logo Cursor with Ghost Snake Effect (Desktop only) */}
      <div 
        className="hidden md:block pointer-events-none" 
        style={{ position: 'fixed', zIndex: 'var(--z-cursor-works)' as unknown as number, top: 0, left: 0, width: '100%', height: '100%' }}
      >
        {[...Array(7)].map((_, ghostIndex) => (
          <div
            key={ghostIndex}
            className="cursor-ghost"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              opacity: hoveredLogo ? (ghostIndex === 0 ? 1 : Math.max(0.05, 0.7 - (ghostIndex * 0.1))) : 0,
              transition: 'opacity 0.3s ease',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              pointerEvents: 'none',
              zIndex: `calc(var(--z-cursor-works) - ${ghostIndex})` as unknown as number,
              willChange: 'transform',
              width: '100px',
              height: '100px'
            }}
          >
            {hoveredLogo && (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={hoveredLogo.src}
                alt="Cursor Logo"
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: `${(hoveredLogo.size || 60) * 1.2}px`,
                  height: `${(hoveredLogo.size || 60) * 1.2}px`,
                  objectFit: 'contain',
                  filter: hoveredLogo.invert ? FILTER_INVERT_CURSOR : FILTER_IVORY_CURSOR,
                  transform: `translate(-50%, -50%) scale(${1 - ghostIndex * 0.1})`,
                }}
              />
            )}
          </div>
        ))}
      </div>

      <div ref={titleContainerRef} className="container works-title-container section-rows">

        {/* ROW 1: Section Header */}
        <div className="grid-12 w-full">
          <div className="col-span-12 md:col-span-4 lg:col-span-4 flex flex-col items-start">
            <SectionLabel code="SECTION-II" label="PROJECTS" />
          </div>
          <div className="hidden md:block md:col-span-4 lg:col-span-4">
            {/* Empty middle */}
          </div>
          <div className="hidden md:flex md:col-span-4 lg:col-span-4 items-center justify-end text-right text-[var(--color-white)]/60 text-label uppercase tracking-[0.15em] font-switzer quick-link-anim">
            Recent Projects
          </div>
        </div>

        {/* ROW 1.5: Trusted Across */}
        <div className="w-full">
          <div className="grid-12 w-full">
            <div className="hidden md:block md:col-span-2"></div>
            <div className="col-span-12 md:col-span-8 flex justify-center text-center items-center text-[var(--color-white)] text-label leading-[1.8] uppercase tracking-[0.15em] font-switzer quick-link-anim opacity-50 py-1">
              <span>Trusted Across Indonesia,<br className="block md:hidden" /> Malaysia & Singapore</span>
            </div>
            <div className="hidden md:block md:col-span-2"></div>
          </div>
        </div>

        {/* ROW 2: Quick Links (Project Names above list) */}
        <div className="w-full">
          <div className="grid-12 w-full">
            <div className="col-span-12 flex flex-col items-center text-center">
              <div className="hover-dim-container flex flex-wrap justify-center items-center gap-x-6 gap-y-4 sm:gap-x-8 sm:gap-y-5 md:gap-x-8 md:gap-y-4 text-[var(--color-white)] text-base sm:text-lg md:text-heading-4 font-body uppercase leading-normal tracking-wide max-w-[1000px]">
                {WORKS_DATA.map((work) => (
                  <React.Fragment key={`quick-link-${work.id}`}>
                    <div className="quick-link-anim inline-block px-1 py-0.5">
                      <a
                        href={work.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-link-hover hover:text-[var(--color-white)]"
                      >
                        {work.title}
                      </a>
                    </div>
                  </React.Fragment>
                ))}
                
                {/* Incoming projects note */}
                <div className="quick-link-anim inline-flex items-center justify-center px-1 py-0.5">
                  <span className="text-label font-switzer uppercase tracking-widest opacity-50">
                    AND MORE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Spacer between title/quick-links and sticky cards */}
      <div className={`${styles['sticky-cards-wrapper']} mt-10 md:mt-20`}>
        {WORKS_DATA.map((work) => (
          <div
            key={work.id}
            className={`${styles['sticky-card']} ${hoveredLogo ? 'cursor-none' : ''}`}
            onMouseEnter={() => {
              if (work.logo && !isMobile) {
                setHoveredLogo({ src: work.logo, size: work.logoSize || 60, invert: work.invertLogo });
              }
            }}
            onMouseLeave={() => {
              if (!isMobile) {
                setHoveredLogo(null);
              }
            }}
          >

            {/* Echo Ghosts */}
            <div className={`${styles['sticky-card-ghost']} ghost-3 hidden md:block`} style={{ backgroundColor: 'var(--color-ghost-3)', zIndex: 0 }} />
            <div className={`${styles['sticky-card-ghost']} ghost-2 hidden md:block`} style={{ backgroundColor: 'var(--color-ghost-2)', zIndex: 1 }} />
            <div className={`${styles['sticky-card-ghost']} ghost-1 hidden md:block`} style={{ backgroundColor: 'var(--color-ghost-1)', zIndex: 2 }} />

            <div className={`${styles['sticky-card-bg']} z-[3] absolute top-0 left-0 w-full h-full`} style={{ backgroundColor: 'var(--color-bg)' }}>
              <LazyVideo
                src={`${work.video}#t=0.001`}
                poster={work.thumbnail}
                isMobile={isMobile}
                className={`${styles['sticky-image']}`}
                style={{ display: 'block', objectFit: 'cover', width: '100%', height: '100%' }}
              />
              <div className={`${styles['sticky-overlay']}`} />
            </div>

            {/* Content inside the card */}
            <div className={`${styles['sticky-card-content-wrapper']}`}>
              <div className={`${styles['sticky-card-content']} container flex flex-col justify-center gap-6 md:gap-8`}>
                
                {/* --- ROW 1 --- */}
                <div className="grid-12 items-center max-w-[1500px] mx-auto w-full">
                  {/* R1: Blank (2) */}
                  <div className="hidden md:block md:col-span-2"></div>

                  {/* R1: Logo (1) */}
                  <div className="col-span-12 md:col-span-1 flex items-center card-anim-element">
                    {work.logo && (
                      <Image
                        src={work.logo}
                        alt={`${work.title} logo`}
                        width={120}
                        height={40}
                        style={{
                          height: '2em',
                          width: 'auto',
                          objectFit: 'contain',
                          filter: FILTER_IVORY,
                        }}
                      />
                    )}
                  </div>

                  {/* R1: Name, Category, Country (3) */}
                  <div className="col-span-12 md:col-span-3 flex flex-col justify-center items-start gap-1 card-anim-element mt-4 md:mt-0">
                    <h2 className={`${styles['sticky-title']} flex items-center uppercase`} style={{ fontFamily: 'var(--font-switzer)' }}>
                      {work.title}
                      {isMobile && (
                        <a href={work.link} target="_blank" rel="noopener noreferrer" className="ml-3 hover:opacity-70 transition-opacity" onClick={(e) => e.stopPropagation()}>
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[var(--color-white)] opacity-60">
                            <line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" />
                          </svg>
                        </a>
                      )}
                    </h2>
                    <span className={`${styles['sticky-country']} opacity-60 hidden md:block uppercase`}>
                      {work.category}
                    </span>
                    <span className={`${styles['sticky-country']} opacity-60 hidden md:block uppercase`}>
                      {work.country}
                    </span>
                  </div>

                  {/* R1: Thumbnail (4) - Modern Browser Tab Showcase */}
                  <div className="flex col-span-12 md:col-span-4 justify-start md:justify-end items-center card-anim-element overflow-hidden mt-8 md:mt-0">
                    {work.thumbnail && (
                      <ProjectBrowserTab
                        thumbnail={work.thumbnail}
                        link={work.link}
                        title={work.title}
                        isMobile={isMobile}
                      />
                    )}
                  </div>

                  {/* R1: Blank (2) */}
                  <div className="hidden md:block md:col-span-2"></div>
                </div>

                {/* --- ROW 2 --- */}
                <div className="grid-12 items-start max-w-[1500px] mx-auto w-full mt-2 md:mt-4">
                  {/* R2: Blank (2) */}
                  <div className="hidden md:block md:col-span-2"></div>

                  {/* R2: Tag Pertama (2) - Align Left */}
                  <div className="col-span-6 md:col-span-2 flex justify-start items-start card-anim-element">
                    {work.services?.[0] && (
                      <span className={`${styles['sticky-tag']} m-0 opacity-60 text-left uppercase`}>
                        {work.services[0]}
                      </span>
                    )}
                  </div>

                  {/* R2: Nama (Partner 1) (2) - Align Left */}
                  <div className="col-span-6 md:col-span-2 flex justify-start items-start card-anim-element">
                    {work.partners?.[0] && (
                      <span className={`${styles['sticky-tag']} m-0 opacity-60 text-left uppercase`} style={{ fontFamily: 'var(--font-switzer)' }}>
                        {work.partners[0]}
                      </span>
                    )}
                  </div>

                  {/* R2: Tag Kedua (2) - Align Right */}
                  <div className="col-span-6 md:col-span-2 flex justify-start md:justify-end items-start card-anim-element mt-2 md:mt-0">
                    {work.services?.[1] && (
                      <span className={`${styles['sticky-tag']} m-0 opacity-60 text-left md:text-right uppercase`}>
                        {work.services[1]}
                      </span>
                    )}
                  </div>

                  {/* R2: Nama (Partner 2) (2) - Align Right */}
                  <div className="col-span-6 md:col-span-2 flex justify-start md:justify-end items-start card-anim-element mt-2 md:mt-0">
                    {work.partners?.[1] && (
                      <span className={`${styles['sticky-tag']} m-0 opacity-60 text-left md:text-right uppercase`} style={{ fontFamily: 'var(--font-switzer)' }}>
                        {work.partners[1]}
                      </span>
                    )}
                  </div>

                  {/* R2: Blank (2) */}
                  <div className="hidden md:block md:col-span-2"></div>
                </div>

              </div>
            </div>
          </div>
        ))}
        <div className="w-full h-[50vh] pointer-events-none" />
      </div>
    </section>
  );
}
