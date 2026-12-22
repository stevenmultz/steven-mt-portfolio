'use client';

import React, { useRef, useState, useEffect } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import Image from 'next/image';
import styles from './WorksSection.module.css';
import { EASE, FLICKER_KEYFRAMES } from '@/lib/animation';
import { WORKS_DATA, CONTACT_INFO } from '@/constants/data';
import { FILTER_IVORY, FILTER_IVORY_CURSOR } from '@/constants/colors';
import DiagonalArrow from '@/components/ui/DiagonalArrow';
import { BREAKPOINTS } from '@/constants/breakpoints';
import { useIsMobile } from '@/hooks/useIsMobile';
import { SECTION_IDS, STUDIO_NAME } from '@/constants/site';
import { scrollToTarget } from '@/lib/scroll';

/**
 * LazyVideo: loads video metadata only when the card is near the viewport.
 * Uses IntersectionObserver (rootMargin 100px) to assign src before the card enters view.
 * This prevents all 5 videos from opening network connections simultaneously on page load.
 */
function LazyVideo({
  src,
  className,
  style,
}: {
  src: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const loadedSrcRef = useRef<string | null>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (loadedSrcRef.current !== src) {
            el.src = src;
            loadedSrcRef.current = src;
          }
          el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { rootMargin: '100px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [src]);

  return (
    <video
      ref={videoRef}
      muted
      loop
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
  const [hoveredLogo, setHoveredLogo] = useState<{ src: string; size: number } | null>(null);
  const [hasCursorPos, setHasCursorPos] = useState(false);
  const [collabCount, setCollabCount] = useState(0);
  const hasPlayedCountRef = useRef(false);
  const cursorQuickTosRef = useRef<{
    xTos: ((v: number) => gsap.core.Tween)[];
    yTos: ((v: number) => gsap.core.Tween)[];
  } | null>(null);
  const isMobile = useIsMobile(BREAKPOINTS.MOBILE_CSS);

  // Independent IntersectionObserver for crisp, clearly visible random-digit -> 5+ entrance
  useEffect(() => {
    const el = titleContainerRef.current;
    if (!el) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let stepTimer: ReturnType<typeof setInterval> | null = null;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasPlayedCountRef.current) return;
        hasPlayedCountRef.current = true;
        observer.disconnect();

        if (prefersReducedMotion) {
          setCollabCount(5);
          return;
        }

        const sequence = [1, 8, 3, 9, 2, 7, 4, 6, 5];
        let stepIdx = 0;
        setCollabCount(sequence[0]);

        stepTimer = setInterval(() => {
          stepIdx += 1;
          if (stepIdx >= sequence.length) {
            if (stepTimer) clearInterval(stepTimer);
            setCollabCount(5);
            return;
          }
          setCollabCount(sequence[stepIdx]);
        }, 110);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (stepTimer) clearInterval(stepTimer);
    };
  }, []);

  useGSAP(
    () => {
      if (!containerRef.current) return;
      const mm = gsap.matchMedia();

      // 1. Shared Initial States
      const headerElements = gsap.utils.toArray('.quick-link-anim') as HTMLElement[];
      gsap.set(headerElements, { opacity: 0, y: 15 });

      gsap.set('.contact-flicker', { opacity: 0 });
      ScrollTrigger.batch('.contact-flicker', {
        once: true,
        start: 'top 90%',
        onEnter: (batch) => {
          gsap.to(batch, {
            keyframes: FLICKER_KEYFRAMES,
            stagger: 0.1,
            overwrite: 'auto',
          });
        },
      });

      const cards = gsap.utils.toArray(`.${styles['sticky-card']}`) as Element[];
      cards.forEach((card: Element) => {
        const textElements = card.querySelectorAll('.card-anim-element') as NodeListOf<HTMLElement>;
        gsap.set(textElements, { opacity: 0, y: 30 });
      });

      mm.add(
        {
          isDesktop: `(min-width: ${BREAKPOINTS.MOBILE_CSS}px)`,
          isMobile: `(max-width: ${BREAKPOINTS.MOBILE_CSS - 0.02}px)`,
        },
        (context) => {
          const { isDesktop } = context.conditions as { isDesktop: boolean; isMobile: boolean };

          gsap.set(headerElements, { filter: isDesktop ? 'blur(4px)' : 'none' });
          cards.forEach((card: Element) => {
            const textElements = card.querySelectorAll('.card-anim-element') as NodeListOf<HTMLElement>;
            gsap.set(textElements, { filter: isDesktop ? 'blur(6px)' : 'none' });
          });

          const animateHeadersIn = () => {
            gsap.to(headerElements, {
              keyframes: [
                {
                  filter: isDesktop ? 'blur(0px)' : 'none',
                  y: 0,
                  ease: EASE.OUT,
                  opacity: FLICKER_KEYFRAMES[0].opacity,
                  duration: 0.12,
                },
                ...FLICKER_KEYFRAMES.slice(1),
              ],
              stagger: 0.06,
              overwrite: 'auto',
            });
          };

          // Quick links and Works headers animation (once-only entrance)
          ScrollTrigger.create({
            trigger: titleContainerRef.current,
            start: 'top 80%',
            once: true,
            onEnter: animateHeadersIn,
          });

          // Line-by-line horizontal ScrollTrigger slide-right on Works headline (Desktop only)
          if (isDesktop) {
            gsap.to('.works-headline-line', {
              x: 150,
              ease: EASE.OUT,
              stagger: 0.18,
              scrollTrigger: {
                trigger: titleContainerRef.current,
                start: 'top 80%',
                end: 'bottom 15%',
                scrub: 1.0,
                invalidateOnRefresh: true,
              },
            });
          }

          // Custom Cursor tracking (Desktop ONLY) — updates both on mousemove AND automatically on scroll
          let moveCursor: ((e: MouseEvent) => void) | null = null;
          let syncCursorOnScroll: (() => void) | null = null;
          if (isDesktop) {
            const cursors = gsap.utils.toArray('.cursor-ghost') as Element[];
            gsap.set(cursors, { xPercent: -50, yPercent: -50 });
            const xTos = cursors.map((c: Element, i) =>
              gsap.quickTo(c, 'x', { duration: 0.1 + i * 0.12, ease: EASE.OUT })
            );
            const yTos = cursors.map((c: Element, i) =>
              gsap.quickTo(c, 'y', { duration: 0.1 + i * 0.12, ease: EASE.OUT })
            );
            cursorQuickTosRef.current = { xTos, yTos };

            let lastX = -1;
            let lastY = -1;
            let currentWorkId: number | null = null;

            const syncHoveredCardAtPoint = (x: number, y: number) => {
              if (x < 0 || y < 0) return;

              // Check from topmost (last) card to bottommost (first) card
              let matchedWork: (typeof WORKS_DATA)[number] | null = null;
              for (let i = cards.length - 1; i >= 0; i--) {
                const rect = cards[i].getBoundingClientRect();
                if (
                  y >= rect.top &&
                  y <= rect.bottom &&
                  x >= rect.left &&
                  x <= rect.right
                ) {
                  matchedWork = WORKS_DATA[i] ?? null;
                  break;
                }
              }

              const nextId = matchedWork ? matchedWork.id : null;
              if (nextId !== currentWorkId) {
                currentWorkId = nextId;
                if (matchedWork && matchedWork.logo) {
                  gsap.set(cursors, { x, y });
                  xTos.forEach((fn) => fn(x));
                  yTos.forEach((fn) => fn(y));
                  setHasCursorPos(true);
                  setHoveredLogo({
                    src: matchedWork.logo,
                    size: matchedWork.logoSize || 60,
                  });
                } else {
                  setHoveredLogo(null);
                }
              }
            };

            let ticking = false;
            moveCursor = (e: MouseEvent) => {
              lastX = e.clientX;
              lastY = e.clientY;
              if (!ticking) {
                requestAnimationFrame(() => {
                  setHasCursorPos(true);
                  xTos.forEach((fn) => fn(lastX));
                  yTos.forEach((fn) => fn(lastY));
                  syncHoveredCardAtPoint(lastX, lastY);
                  ticking = false;
                });
                ticking = true;
              }
            };

            let scrollTicking = false;
            syncCursorOnScroll = () => {
              if (lastX < 0 || lastY < 0 || scrollTicking) return;
              scrollTicking = true;
              requestAnimationFrame(() => {
                syncHoveredCardAtPoint(lastX, lastY);
                scrollTicking = false;
              });
            };

            window.addEventListener('mousemove', moveCursor, { passive: true });
            window.addEventListener('scroll', syncCursorOnScroll, { passive: true });
          }

          // Card Animations
          cards.forEach((card: Element, index: number) => {
            const textElements = card.querySelectorAll('.card-anim-element') as NodeListOf<HTMLElement>;
            const contentWrapper = card.querySelector(`.${styles['sticky-card-content-wrapper']}`);

            const animateCardTextIn = () => {
              gsap.to(textElements, {
                keyframes: [
                  {
                    filter: isDesktop ? 'blur(0px)' : 'none',
                    y: 0,
                    ease: EASE.OUT,
                    opacity: 1,
                    duration: 0.15,
                  },
                  ...FLICKER_KEYFRAMES.slice(1),
                ],
                stagger: 0.08,
                overwrite: 'auto',
              });
            };

            ScrollTrigger.create({
              trigger: card,
              start: 'top 70%',
              once: true,
              onEnter: animateCardTextIn,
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
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              });

              enterTl.fromTo(g3, { scale: 0, opacity: 0.35 }, { scale: 1, opacity: 0, ease: EASE.NONE }, 0.0);
              enterTl.fromTo(g2, { scale: 0, opacity: 0.65 }, { scale: 1, opacity: 0, ease: EASE.NONE }, 0.1);
              enterTl.fromTo(g1, { scale: 0, opacity: 1.0 }, { scale: 1, opacity: 0, ease: EASE.NONE }, 0.2);
              enterTl.fromTo([bg, contentWrapper], { scale: 0 }, { scale: 1, ease: EASE.NONE }, 0.3);

              // Smooth fade away only once the next card is actively covering this card
              if (contentWrapper && index < cards.length - 1) {
                const nextCard = cards[index + 1];
                gsap.to(contentWrapper, {
                  opacity: 0,
                  ease: EASE.NONE,
                  scrollTrigger: {
                    trigger: nextCard,
                    start: 'top 75%',
                    end: 'top top',
                    scrub: true,
                    invalidateOnRefresh: true,
                  },
                });
              }
            }
          });

          return () => {
            if (moveCursor) {
              window.removeEventListener('mousemove', moveCursor);
            }
            if (syncCursorOnScroll) {
              window.removeEventListener('scroll', syncCursorOnScroll);
            }
          };
        }
      );
    },
    { scope: containerRef, dependencies: [] }
  );

  return (
    <section
      ref={containerRef}
      id={SECTION_IDS.PROJECTS}
      className={`${styles['sticky-works-section']} pt-0 pb-0 ${hoveredLogo ? styles['hide-global-cursor'] : ''}`}
    >
      {/* Custom Floating Logo Cursor with Ghost Snake Effect (Desktop only) */}
      <div className="hidden md:block pointer-events-none fixed top-0 left-0 w-full h-full z-[var(--z-cursor-works)]">
        {[...Array(7)].map((_, ghostIndex) => (
          <div
            key={ghostIndex}
            className="cursor-ghost"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              opacity: hoveredLogo && hasCursorPos ? (ghostIndex === 0 ? 1 : Math.max(0.05, 0.7 - ghostIndex * 0.1)) : 0,
              transition: 'opacity 0.3s ease',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              pointerEvents: 'none',
              zIndex: 999990 - ghostIndex,
              willChange: hoveredLogo ? 'transform' : 'auto',
              width: '100px',
              height: '100px',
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
                  filter: FILTER_IVORY_CURSOR,
                  transform: `translate(-50%, -50%) scale(${1 - ghostIndex * 0.1})`,
                }}
              />
            )}
          </div>
        ))}
      </div>

      <div ref={titleContainerRef} className="container works-title-container overflow-x-clip">
        <div className="grid-12 w-full items-end gap-y-8 md:gap-y-0">
          <div className="col-span-12 md:col-span-7">
            <h2 className="quick-link-anim font-heading font-medium text-heading-2 uppercase tracking-tight text-[var(--color-silver)]/60 m-0 leading-[1.12]">
              <span className="works-headline-line block indent-0 md:indent-28">
                We&apos;ve built websites for
              </span>
              <span className="works-headline-line block">
                businesses in <span className="text-[#FFFFFF]">Indonesia</span> and
              </span>
              <span className="works-headline-line block">
                <span className="text-[#FFFFFF]">Malaysia</span>, and we&apos;re open
              </span>
              <span className="works-headline-line block">
                to clients <span className="text-[#FFFFFF]">worldwide</span>.
              </span>
            </h2>
          </div>

          <div className="col-span-12 md:col-span-4 md:col-start-9 flex flex-col items-start md:items-end justify-end gap-2 md:text-right">
            <div className="flex flex-col items-start md:items-end gap-1">
              <span className="font-heading font-medium text-heading-1 text-[var(--color-white)] leading-none tabular-nums">
                {collabCount}+
              </span>
              <span className="quick-link-anim font-heading font-medium text-heading-3 uppercase tracking-tight text-[var(--color-white)] leading-none">
                Projects
              </span>
            </div>
            <p className="quick-link-anim font-tech font-normal text-label uppercase tracking-[0.14em] text-[var(--color-white)]/80 m-0">
              In collaboration with
              <br />
              designers and creative studios
            </p>
          </div>
        </div>
      </div>

      {/* Spacer between section header and sticky cards */}
      <div className={`${styles['sticky-cards-wrapper']} mt-14 md:mt-20`}>
        {WORKS_DATA.map((work) => (
          <div
            key={work.id}
            className={`${styles['sticky-card']} ${hoveredLogo ? 'cursor-none' : ''}`}
            onMouseEnter={(e) => {
              if (work.logo && !isMobile) {
                if (e.clientX > 0 || e.clientY > 0) {
                  gsap.set('.cursor-ghost', { x: e.clientX, y: e.clientY });
                  cursorQuickTosRef.current?.xTos.forEach((fn) => fn(e.clientX));
                  cursorQuickTosRef.current?.yTos.forEach((fn) => fn(e.clientY));
                  setHasCursorPos(true);
                }
                setHoveredLogo({ src: work.logo, size: work.logoSize || 60 });
              }
            }}
            onMouseLeave={() => {
              if (!isMobile) {
                setHoveredLogo(null);
              }
            }}
          >
            {/* Echo Ghosts */}
            <div
              className={`${styles['sticky-card-ghost']} ghost-3 hidden md:block`}
              style={{ backgroundColor: 'var(--color-ghost-3)', zIndex: 0 }}
            />
            <div
              className={`${styles['sticky-card-ghost']} ghost-2 hidden md:block`}
              style={{ backgroundColor: 'var(--color-ghost-2)', zIndex: 1 }}
            />
            <div
              className={`${styles['sticky-card-ghost']} ghost-1 hidden md:block`}
              style={{ backgroundColor: 'var(--color-ghost-1)', zIndex: 2 }}
            />

            <div
              className={`${styles['sticky-card-bg']} z-[3] absolute top-0 left-0 w-full h-full`}
              style={{ backgroundColor: 'var(--color-bg)' }}
            >
              <LazyVideo
                src={`${work.video}#t=0.001`}
                className={styles['sticky-image']}
                style={{ display: 'block', objectFit: 'cover', width: '100%', height: '100%' }}
              />
              <div className={styles['sticky-overlay']} />
            </div>

            {/* Content inside the card */}
            <div className={styles['sticky-card-content-wrapper']}>
              <div className={`${styles['sticky-card-content']} container flex flex-col justify-center`}>
                <div className="grid-12 items-center max-w-[1500px] mx-auto w-full gap-y-6 md:gap-y-0">
                  {/* Blank (1) */}
                  <div className="hidden md:block md:col-span-1" />

                  {/* Left Side: Logo + (Brand Name & Category) */}
                  <div className="col-span-12 md:col-span-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-6 md:gap-7 card-anim-element">
                    {work.logo && (
                      <div className="h-7 sm:h-8 md:h-11 shrink-0 flex items-center">
                        <Image
                          src={work.logo}
                          alt={`${work.title} logo`}
                          width={140}
                          height={44}
                          className="h-full w-auto object-contain"
                          style={{ filter: FILTER_IVORY }}
                        />
                      </div>
                    )}
                    <div className="flex flex-col items-start gap-1.5 min-w-0 w-full sm:flex-1">
                      <a
                        href={work.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block max-w-full hover:opacity-80 transition-opacity"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <h2 className="font-heading font-medium text-[clamp(0.95rem,4.1vw,1.875rem)] uppercase tracking-tight leading-[1.08] text-[var(--color-white)] m-0 whitespace-nowrap [text-shadow:0_2px_12px_rgba(0,0,0,0.45)]">
                          {work.title}
                        </h2>
                      </a>
                      <span className="font-tech font-normal text-label uppercase tracking-[0.14em] md:tracking-[0.18em] leading-[1.45] text-[var(--color-silver)]/85 max-w-[28ch] md:max-w-none">
                        {work.category}
                        <span className="mx-1.5 md:mx-2 text-[var(--color-white)]/35">/</span>
                        <span className="text-[var(--color-white)]/65 whitespace-nowrap">{work.country}</span>
                      </span>
                    </div>
                  </div>

                  {/* Right Side: Credits (4) — Clean 2-column stacked label/value */}
                  <div className="col-span-12 md:col-span-4 flex flex-wrap items-start md:justify-end gap-x-8 gap-y-3 pt-4 border-t border-white/10 md:border-t-0 md:pt-0 card-anim-element">
                    <div className="flex flex-col items-start md:items-end gap-0.5">
                      <span className="font-body text-micro uppercase tracking-[0.14em] text-[var(--color-silver)]/55">
                        Developed by
                      </span>
                      <span className="font-heading font-medium text-body-main uppercase tracking-tight text-[var(--color-white)] whitespace-nowrap">
                        {STUDIO_NAME}
                      </span>
                    </div>
                    {work.partners?.[1] && (
                      <div className="flex flex-col items-start md:items-end gap-0.5">
                        <span className="font-body text-micro uppercase tracking-[0.14em] text-[var(--color-silver)]/55">
                          Designed by
                        </span>
                        <span className="font-heading font-medium text-body-main uppercase tracking-tight text-[var(--color-white)] whitespace-nowrap">
                          {work.partners[1]}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Blank (1) */}
                  <div className="hidden md:block md:col-span-1" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Closing CTA between Projects and Footer */}
      <div
        id={SECTION_IDS.CONTACT}
        className="relative z-20 bg-[var(--color-bg)] pt-[var(--section-spacing-y)] pb-12"
      >
        <div className="container flex flex-col gap-10 md:gap-8">
          <h2 className="contact-flicker font-heading font-medium text-heading-2 uppercase tracking-tight text-[var(--color-white)] m-0 leading-[1.12] max-w-none">
            Let&apos;s build something together.
          </h2>

          <div className="contact-flicker flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-4">
            <button
              type="button"
              onClick={() => scrollToTarget(0)}
              aria-label="Back to top"
              className="group relative overflow-hidden inline-flex items-center bg-[#000000] text-[#FFFFFF] border border-[#FFFFFF]/55 hover:border-[#FFFFFF] px-3.5 py-2 font-heading font-normal text-label uppercase tracking-tight leading-none transition-colors cursor-pointer shrink-0"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[#FFFFFF] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
              />
              <span className="relative z-10 inline-flex items-center gap-1.5 transition-colors duration-300 group-hover:text-[#000000] group-hover:animate-[hover-flicker_0.4s_ease-in-out_forwards]">
                <span>Back to Top</span>
                <DiagonalArrow className="-rotate-45" />
              </span>
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={CONTACT_INFO.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden inline-flex items-center bg-[#000000] text-[#FFFFFF] border border-[#FFFFFF]/55 hover:border-[#FFFFFF] px-3.5 py-2 font-heading font-normal text-label uppercase tracking-tight leading-none transition-colors cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#FFFFFF] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                />
                <span className="relative z-10 inline-flex items-center gap-1.5 transition-colors duration-300 group-hover:text-[#000000] group-hover:animate-[hover-flicker_0.4s_ease-in-out_forwards]">
                  <span className="opacity-55">WhatsApp</span>
                  <span className="opacity-35" aria-hidden="true">/</span>
                  <span>{CONTACT_INFO.whatsapp.display}</span>
                  <DiagonalArrow />
                </span>
              </a>

              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="group relative overflow-hidden inline-flex items-center bg-[#000000] text-[#FFFFFF] border border-[#FFFFFF]/55 hover:border-[#FFFFFF] px-3.5 py-2 font-heading font-normal text-label uppercase tracking-tight leading-none transition-colors cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-[#FFFFFF] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
                />
                <span className="relative z-10 inline-flex items-center gap-1.5 transition-colors duration-300 group-hover:text-[#000000] group-hover:animate-[hover-flicker_0.4s_ease-in-out_forwards]">
                  <span className="opacity-55">Email</span>
                  <span className="opacity-35" aria-hidden="true">/</span>
                  <span>{CONTACT_INFO.email}</span>
                  <DiagonalArrow />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
