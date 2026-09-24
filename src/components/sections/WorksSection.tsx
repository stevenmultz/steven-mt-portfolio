'use client';

import React, { useRef, useState, useEffect } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import Image from 'next/image';
import styles from './WorksSection.module.css';
import { DURATION, EASE } from '@/lib/animation';
import { WORKS_DATA } from '@/constants/data';
import { FILTER_IVORY, FILTER_IVORY_CURSOR, FILTER_INVERT_CURSOR } from '@/constants/colors';
import SectionLabel from '@/components/ui/SectionLabel';
import { BREAKPOINTS } from '@/constants/breakpoints';
import { useIsMobile } from '@/hooks/useIsMobile';
import { useAppearanceEffect } from '@/hooks/useAppearanceEffect';
import { scrambleTextNodes } from '@/lib/scrambleText';


/**
 * LazyVideo: loads video metadata only when the card is near the viewport.
 * Uses IntersectionObserver (rootMargin 200px) to assign src before the card enters view.
 * This prevents all 5 videos from opening network connections simultaneously on page load.
 */
function LazyVideo({ src, poster, isMobile, className, style }: { src: string; poster?: string; isMobile: boolean; className?: string; style?: React.CSSProperties }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (isMobile) return;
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

  if (isMobile) {
    return (
      <img
        src={poster || src.replace('.mp4', '-poster.jpg').replace('#t=0.001', '')}
        alt="Thumbnail"
        className={className}
        style={style}
      />
    );
  }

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
  const [mounted, setMounted] = useState(false);

  const isMobile = useIsMobile(BREAKPOINTS.MOBILE_CSS);

  // We will handle the appearance of titleContainerRef via GSAP ScrollTrigger for better timing control

  useEffect(() => {
    const mountTimer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(mountTimer);
  }, []);

  useGSAP(() => {
    if (!containerRef.current) return;
    
    // Quick links and Works headers animation with precise scroll timing
    const headerElements = gsap.utils.toArray('.quick-link-anim') as HTMLElement[];
    gsap.set(headerElements, { opacity: 0, y: 15, filter: isMobile ? 'none' : 'blur(4px)' });

    ScrollTrigger.create({
      trigger: titleContainerRef.current,
      start: 'top 65%', // Start only when the container is 65% down the screen
      once: true,
      onEnter: () => {
        gsap.to(headerElements, {
          opacity: 1, 
          y: 0, 
          filter: isMobile ? 'none' : 'blur(0px)', 
          duration: DURATION.MEDIUM, 
          stagger: 0.05, 
          ease: EASE.OUT, 
          overwrite: 'auto',
          clearProps: 'filter,transform'
        });
        
        if (!isMobile) {
          headerElements.forEach((el, i) => {
            setTimeout(() => {
              scrambleTextNodes(el, DURATION.MEDIUM * 0.5);
            }, i * 50); // Match the stagger (0.05s)
          });
        }
      },
    });
    // Custom Cursor tracking (Desktop ONLY)
    let moveCursor: ((e: MouseEvent) => void) | null = null;
    if (!isMobile) {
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

      window.addEventListener('mousemove', moveCursor);
    }

    // Card Animations
    const cards = gsap.utils.toArray(`.${styles['sticky-card']}`) as Element[];

    cards.forEach((card: Element) => {

      // Text Entrance Animation
      const textElements = card.querySelectorAll('.card-anim-element') as NodeListOf<HTMLElement>;
      gsap.set(textElements, { filter: isMobile ? 'none' : 'blur(6px)', opacity: 0, y: 30 });

      ScrollTrigger.create({
        trigger: card,
        start: 'top 40%',
        once: true,
        onEnter: () => {
          gsap.to(textElements, {
            keyframes: [
              { filter: isMobile ? 'none' : 'blur(0px)', opacity: 1, y: 0, duration: 0.15, ease: EASE.OUT },
              { opacity: 0.2, duration: 0.05 },
              { opacity: 1, duration: 0.1 },
              { opacity: 0, duration: 0.08 },
              { opacity: 1, duration: 0.1 }
            ],
            stagger: 0.1,
            overwrite: 'auto',
          });
        },
      });

      // Card Background & Ghost Entrance Scaling (Desktop only)
      if (!isMobile) {
        const bg = card.querySelector(`.${styles['sticky-card-bg']}`);
        const g1 = card.querySelector('.ghost-1');
        const g2 = card.querySelector('.ghost-2');
        const g3 = card.querySelector('.ghost-3');
        const contentWrapper = card.querySelector(`.${styles['sticky-card-content-wrapper']}`);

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
      }

      // Removed video autoplay logic to keep video as a static thumbnail
    });

    return () => {
      if (moveCursor) {
        window.removeEventListener('mousemove', moveCursor);
      }
    };
  }, { scope: containerRef, dependencies: [isMobile] });

  return (
    <section ref={containerRef} id="works" className={`${styles['sticky-works-section']} section-spacing ${hoveredLogo ? styles['hide-global-cursor'] : ''}`}>

      {/* Custom Floating Logo Cursor with Ghost Snake Effect (Desktop only) */}
      {!isMobile && (
        <div 
          className="hide-on-mobile pointer-events-none" 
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
      )}

      <div ref={titleContainerRef} className="container works-title-container section-rows">

        {/* ROW 1: Section Header */}
        <div className="grid-12 w-full">
          <div className="col-span-12 md:col-span-4 lg:col-span-4 flex flex-col items-start">
            <SectionLabel code="MT003" label="PROJECTS" />
          </div>
          <div className="hidden md:block md:col-span-4 lg:col-span-4">
            {/* Empty middle */}
          </div>
          <div className="hidden md:flex md:col-span-4 lg:col-span-4 items-center justify-end text-right text-ivory/60 text-label uppercase tracking-[0.15em] font-switzer quick-link-anim">
            recent project
          </div>
        </div>

        {/* ROW 1.5: Trusted Across */}
        <div className="hidden md:block w-full">
          <div className="grid-12 w-full">
            <div className="hidden md:block md:col-span-2"></div>
            <div className="col-span-12 md:col-span-8 flex justify-start md:justify-center text-left md:text-center items-center text-ivory text-label leading-none uppercase tracking-[0.15em] font-switzer quick-link-anim">
              trusted across indonesia, malaysia & singapore
            </div>
            <div className="hidden md:block md:col-span-2"></div>
          </div>
        </div>

        {/* ROW 2: Quick Links */}
        <div className="w-full">
          <div className="grid-12 w-full">
            <div className="col-span-12 flex flex-col items-center text-center">
              <div className={`hover-dim-container flex flex-wrap justify-center items-center gap-x-4 gap-y-3 md:gap-x-6 md:gap-y-4 text-ivory text-body-main md:text-heading-4 font-body uppercase leading-tight max-w-[1000px]`}>
                {WORKS_DATA.map((work, index) => (
                  <React.Fragment key={`quick-link-${work.id}`}>
                    <div className="quick-link-anim inline-block">
                      <a
                        href={work.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`btn-link-hover hover:text-ivory`}
                      >
                        {work.title}
                      </a>
                    </div>
                  </React.Fragment>
                ))}
                
                {/* Incoming projects note */}
                <div className="quick-link-anim inline-flex items-center justify-center">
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
      <div className={`${styles['sticky-cards-wrapper']}`} style={{ marginTop: 'var(--spacing-section-gap)' }}>
        {WORKS_DATA.map((work) => (
          <div
            key={work.id}
            className={`${styles['sticky-card']} ${hoveredLogo ? 'cursor-none' : ''}`}
            onMouseEnter={() => {
              if (work.logo && !isMobile) {
                setHoveredLogo({ src: work.logo, size: work.logoSize || 60, invert: work.invertLogo });
              }
            }}
            onMouseLeave={(e) => {
              if (!isMobile) {
                setHoveredLogo(null);
                
                // Reset tilt
                gsap.to(e.currentTarget.querySelector(`.${styles['sticky-card-content-wrapper']}`), {
                  rotateX: 0,
                  rotateY: 0,
                  duration: 0.6,
                  ease: 'power2.out',
                  overwrite: 'auto'
                });
              }
            }}
          >

            {/* Echo Ghosts */}
            {!isMobile && (
              <>
                <div className={`${styles['sticky-card-ghost']} ghost-3`} style={{ backgroundColor: 'var(--color-ghost-3)', zIndex: 0 }} />
                <div className={`${styles['sticky-card-ghost']} ghost-2`} style={{ backgroundColor: 'var(--color-ghost-2)', zIndex: 1 }} />
                <div className={`${styles['sticky-card-ghost']} ghost-1`} style={{ backgroundColor: 'var(--color-ghost-1)', zIndex: 2 }} />
              </>
            )}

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
                          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-ivory opacity-60">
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

                  {/* R1: Thumbnail (4) */}
                  <div className="hidden md:flex md:col-span-4 justify-center items-center card-anim-element overflow-hidden">
                    {work.thumbnail && (
                      <a 
                        href={work.link} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="relative w-full h-auto brightness-50 opacity-80 transition-all duration-500 cursor-pointer block group image-flicker-hover overflow-hidden grayscale hover:grayscale-0 hover:brightness-75 hover:opacity-100"
                        onMouseMove={(e) => {
                          const rect = e.currentTarget.getBoundingClientRect();
                          const y = e.clientY - rect.top;
                          const banner = e.currentTarget.querySelector('.hover-banner') as HTMLElement;
                          if (banner) {
                            banner.style.top = `${y}px`;
                          }
                        }}
                      >
                        <Image
                          src={work.thumbnail}
                          alt={`${work.title} thumbnail`}
                          width={600}
                          height={400}
                          className="w-full h-auto object-contain"
                        />
                        <div 
                          className="hover-banner absolute left-0 w-full flex items-center justify-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          style={{ top: '50%', transform: 'translateY(-50%)', transition: 'opacity 0.3s' }}
                        >
                          <span className="w-full text-center text-ivory text-label uppercase tracking-widest font-switzer bg-off-black/90 py-3 backdrop-blur-md border-y border-ivory/10">
                            show website
                          </span>
                        </div>
                      </a>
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
                        <span className="normal-case">by </span>{work.partners[0]}
                      </span>
                    )}
                  </div>

                  {/* R2: Tag Kedua (2) - Align Right */}
                  <div className="col-span-6 md:col-span-2 flex justify-end items-start card-anim-element mt-2 md:mt-0">
                    {work.services?.[1] && (
                      <span className={`${styles['sticky-tag']} m-0 opacity-60 text-right uppercase`}>
                        {work.services[1]}
                      </span>
                    )}
                  </div>

                  {/* R2: Nama (Partner 2) (2) - Align Right */}
                  <div className="col-span-6 md:col-span-2 flex justify-end items-start card-anim-element mt-2 md:mt-0">
                    {work.partners?.[1] && (
                      <span className={`${styles['sticky-tag']} m-0 opacity-60 text-right uppercase`} style={{ fontFamily: 'var(--font-switzer)' }}>
                        <span className="normal-case">by </span>{work.partners[1]}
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
      </div>

    </section>
  );
}
