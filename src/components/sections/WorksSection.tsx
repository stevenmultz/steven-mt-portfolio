'use client';

import React, { useRef, useState, useEffect } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import Image from 'next/image';
import styles from './WorksSection.module.css';
import { DURATION, EASE } from '@/lib/animation';
import { WORKS_DATA } from '@/constants/data';
import { FILTER_IVORY, FILTER_IVORY_CURSOR, FILTER_INVERT_CURSOR } from '@/constants/colors';
import { STUDIO_NAME } from '@/constants/site';
import SectionLabel from '@/components/ui/SectionLabel';
import { BREAKPOINTS } from '@/constants/breakpoints';
import { useIsMobile } from '@/hooks/useIsMobile';
import { useAppearanceEffect } from '@/hooks/useAppearanceEffect';


/**
 * LazyVideo: loads video metadata only when the card is near the viewport.
 * Uses IntersectionObserver (rootMargin 200px) to assign src before the card enters view.
 * This prevents all 5 videos from opening network connections simultaneously on page load.
 */
function LazyVideo({ src, className, style }: { src: string; className?: string; style?: React.CSSProperties }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !el.src) {
          el.src = src;
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [src]);

  return (
    <video
      ref={videoRef}
      muted
      playsInline
      preload="none"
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

  useAppearanceEffect(titleContainerRef, {
    type: 'scramble',
    targetClass: '.quick-link-anim',
    stagger: 0.1,
    yOffset: 10
  });

  useEffect(() => {
    const mountTimer = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(mountTimer);
  }, []);

  useGSAP(() => {
    if (!containerRef.current) return;

    // Quick links animation now handled by useAppearanceEffect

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

      // Text Entrance Animation — reduced blur from 10px to 6px
      const textElements = card.querySelectorAll('.card-anim-element') as NodeListOf<HTMLElement>;
      gsap.set(textElements, { filter: isMobile ? 'none' : 'blur(6px)', opacity: 0, y: 10 });

      ScrollTrigger.create({
        trigger: card,
        start: 'top 70%',
        once: true,
        onEnter: () => {
          gsap.to(textElements, {
            filter: isMobile ? 'none' : 'blur(0px)', opacity: 1, y: 0, duration: DURATION.SLOW, stagger: 0.1, ease: EASE.OUT, overwrite: 'auto',
          });
        },
      });

      // Card Background & Ghost Entrance Scaling (Desktop only)
      if (!isMobile) {
        const bg = card.querySelector(`.${styles['sticky-card-bg']}`);
        const g1 = card.querySelector('.ghost-1');
        const g2 = card.querySelector('.ghost-2');
        const g3 = card.querySelector('.ghost-3');
        const content = card.querySelector(`.${styles['sticky-card-content']}`);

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
        enterTl.fromTo([bg, content], { scale: 0 }, { scale: 1, ease: 'none' }, 0.3);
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
          <div className="col-span-12 md:col-span-5 lg:col-span-5 flex flex-col items-start">
            <SectionLabel code="MT003" label="PROJECTS" />
          </div>
        </div>

        {/* ROW 2: Quick Links  Desktop only */}
        <div className="hidden md:block">
          <div className="grid-12 w-full">
            <div className="col-span-12 md:col-span-12 lg:col-span-12 flex flex-col items-start">
              <div className={`hover-dim-container flex flex-wrap items-center gap-2 text-ivory text-body-main font-body uppercase`}>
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
                    {index < WORKS_DATA.length - 1 && (
                      <div className="quick-link-anim inline-flex items-center justify-center">
                        <div className="opacity-50 mx-2 flex items-center justify-center">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 6v12" /><path d="M17.196 9 6.804 15" /><path d="m6.804 9 10.392 6" />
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

      {/* Spacer between title/quick-links and sticky cards */}
      <div className={`${styles['sticky-cards-wrapper']}`} style={{ marginTop: 'var(--spacing-section-gap)' }}>
        {WORKS_DATA.map((work) => (
          <div
            key={work.id}
            role="button"
            tabIndex={0}
            aria-label={`View ${work.title} project`}
            className={`${styles['sticky-card']} ${hoveredLogo ? 'cursor-none' : 'cursor-pointer'}`}
            onClick={(e) => {
              if ((e.target as HTMLElement).closest('a')) return;
              window.open(work.link, '_blank');
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                window.open(work.link, '_blank');
              }
            }}
            onMouseEnter={() => {
              if (work.logo && !isMobile) {
                setHoveredLogo({ src: work.logo, size: work.logoSize || 60, invert: work.invertLogo });
              }
            }}
            onMouseLeave={(e) => {
              if (!isMobile) {
                setHoveredLogo(null);
                
                // Reset tilt
                gsap.to(e.currentTarget.querySelector(`.${styles['sticky-card-content']}`), {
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
            <div className={`${styles['sticky-card-ghost']} ghost-3 hide-on-mobile`} style={{ backgroundColor: 'var(--color-ghost-3)', zIndex: 0 }} />
            <div className={`${styles['sticky-card-ghost']} ghost-2 hide-on-mobile`} style={{ backgroundColor: 'var(--color-ghost-2)', zIndex: 1 }} />
            <div className={`${styles['sticky-card-ghost']} ghost-1 hide-on-mobile`} style={{ backgroundColor: 'var(--color-ghost-1)', zIndex: 2 }} />

            <div className={`${styles['sticky-card-bg']} z-[3] absolute top-0 left-0 w-full h-full`} style={{ backgroundColor: 'var(--color-bg)' }}>
              <LazyVideo
                  src={`${work.video}#t=0.001`}
                  className={`${styles['sticky-image']}`}
                  style={{ display: 'block', objectFit: 'cover', width: '100%', height: '100%' }}
                />
              <div className={`${styles['sticky-overlay']}`} />
            </div>

            {/* Content inside the card */}
            <div className={`${styles['sticky-card-content']} section-spacing-pt container`}>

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
                        filter: FILTER_IVORY,
                      }}
                    />
                  )}
                  <h2 className={`${styles['sticky-title']}`} style={{ margin: 0 }}>
                    {work.title}
                  </h2>
                  {isMobile && (
                    <a href={work.link} target="_blank" rel="noopener noreferrer" className="ml-2 hover:opacity-70 transition-opacity" onClick={(e) => e.stopPropagation()}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-ivory opacity-60">
                        <line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" />
                      </svg>
                    </a>
                  )}
                </div>

                {/* ROW 2: Category & Country */}
                <div className="col-span-12 md:col-span-5 flex items-center gap-[0.4em] card-anim-element">
                  <span className={`${styles['sticky-country']} flex items-center gap-[0.4em]`}>
                    {work.category} <span className="opacity-50">-</span> {work.country}
                  </span>
                </div>



                {/* ROW 4: Tags */}
                <div className="col-span-12 md:col-span-5 flex flex-wrap gap-2 card-anim-element mt-4">
                  {work.services.map((svc, i) => (
                    <span key={i} className={`${styles['sticky-tag']}`}>
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 6v12" /><path d="M17.196 9 6.804 15" /><path d="m6.804 9 10.392 6" />
                      </svg>
                      {svc}
                    </span>
                  ))}
                </div>

                {/* MIDDLE COLUMN: Credits 1-2 */}
                <div className="col-span-6 md:col-span-2 md:col-start-8 md:row-start-1 md:row-span-4 flex flex-col justify-center gap-4 card-anim-element mt-8 md:mt-0">
                  {work.credits && work.credits.slice(0, 2).map((credit, i) => (
                    <div key={i} className={`${styles['sticky-credit-item']} flex flex-col gap-1 items-start w-full`}>
                      <span className={`${styles['sticky-credit-key']} text-ivory/50 text-label uppercase tracking-wider font-heading`}>{credit.key}</span>
                      <span className={`${styles['sticky-credit-value']} text-body-main ${credit.value === STUDIO_NAME ? 'font-heading tracking-widest uppercase' : ''}`}>{credit.value}</span>
                    </div>
                  ))}
                </div>

                {/* RIGHT COLUMN: Credits 3-4 */}
                <div className="col-span-6 md:col-span-2 md:col-start-11 md:row-start-1 md:row-span-4 flex flex-col justify-center gap-4 card-anim-element mt-8 md:mt-0">
                  {work.credits && work.credits.slice(2, 4).map((credit, i) => (
                    <div key={i} className={`${styles['sticky-credit-item']} flex flex-col gap-1 items-start w-full`}>
                      <span className={`${styles['sticky-credit-key']} text-ivory/50 text-label uppercase tracking-wider font-heading`}>{credit.key}</span>
                      <span className={`${styles['sticky-credit-value']} text-body-main ${credit.value === STUDIO_NAME ? 'font-heading tracking-widest uppercase' : ''}`}>{credit.value}</span>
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
