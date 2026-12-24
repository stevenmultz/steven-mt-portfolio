'use client';

import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { FLICKER_KEYFRAMES } from '@/lib/animation';
import { WORKS_DATA } from '@/constants/data';
import { FILTER_IVORY } from '@/constants/colors';
import { SECTION_IDS } from '@/constants/site';
import DiagonalArrow from '@/components/ui/DiagonalArrow';
import Image from 'next/image';

function ClientLogoReveal({
  src,
  alt,
  width,
  height,
  className,
  spinGen,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className: string;
  spinGen: number;
}) {
  return (
    <div className="relative h-[46px] sm:h-[50px] md:h-[56px] w-full overflow-hidden flex items-start justify-center">
      <div
        key={spinGen}
        className="flex flex-col items-center w-full will-change-transform"
        style={
          spinGen > 0
            ? {
                animation: 'casino-spin 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards',
              }
            : { transform: 'translate3d(0, -66.6667%, 0)' }
        }
      >
        {[0, 1, 2].map((reelIdx) => (
          <div
            key={reelIdx}
            className="h-[46px] sm:h-[50px] md:h-[56px] w-full flex items-center justify-center shrink-0"
          >
            <Image
              src={src}
              alt={reelIdx === 2 ? alt : ''}
              aria-hidden={reelIdx !== 2}
              width={width}
              height={height}
              className={className}
              style={{ filter: FILTER_IVORY }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ClientsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [spinGens, setSpinGens] = useState<number[]>(() =>
    Array.from({ length: WORKS_DATA.length }, () => 0)
  );
  const [inView, setInView] = useState(false);
  const [hoveredClient, setHoveredClient] = useState<string | null>(null);

  // Track section visibility so random casino reel loop pauses completely offscreen (0 CPU)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '50px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Randomly spin one client logo reel at a time in a loop while section is visible
  useEffect(() => {
    if (!inView || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let lastIdx = -1;
    const triggerRandomSpin = () => {
      let nextIdx = Math.floor(Math.random() * WORKS_DATA.length);
      if (WORKS_DATA.length > 1 && nextIdx === lastIdx) {
        nextIdx = (nextIdx + 1 + Math.floor(Math.random() * (WORKS_DATA.length - 1))) % WORKS_DATA.length;
      }
      lastIdx = nextIdx;
      setSpinGens((prev) => {
        const next = [...prev];
        next[nextIdx] = (next[nextIdx] ?? 0) + 1;
        return next;
      });
    };

    const initialTimer = setTimeout(triggerRandomSpin, 180);
    const interval = setInterval(triggerRandomSpin, 950);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, [inView]);

  // Subtle scroll-velocity playbackRate boost on the CSS marquee (idle = 0 CPU)
  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let lastScrollY = window.scrollY;
    let targetRate = 1;
    let currentRate = 1;
    let rafId = 0;

    const tick = () => {
      currentRate += (targetRate - currentRate) * 0.12;
      targetRate += (1 - targetRate) * 0.08;

      const anim = track.getAnimations?.()[0];
      if (anim && anim.playState === 'running') {
        anim.playbackRate = currentRate;
      }

      if (Math.abs(currentRate - 1) > 0.015 || Math.abs(targetRate - 1) > 0.015) {
        rafId = requestAnimationFrame(tick);
      } else {
        if (anim && anim.playState === 'running') {
          anim.playbackRate = 1;
        }
        rafId = 0;
      }
    };

    const handleScroll = () => {
      const nextY = window.scrollY;
      const delta = Math.abs(nextY - lastScrollY);
      lastScrollY = nextY;
      targetRate = Math.min(2.8, 1 + delta * 0.035);
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useGSAP(
    () => {
      if (!containerRef.current) return;
      const items = gsap.utils.toArray('.clients-appear') as HTMLElement[];
      if (items.length === 0) return;

      gsap.set(items, { opacity: 0 });
      const trigger = ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to(items, {
            keyframes: FLICKER_KEYFRAMES,
            stagger: 0.04,
            overwrite: 'auto',
          });
        },
      });

      return () => {
        trigger.kill();
      };
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id={SECTION_IDS.CLIENTS}
      className="py-[var(--section-spacing-y)] overflow-x-hidden bg-transparent w-full relative z-20 flex flex-col justify-center"
    >
      <div className="container flex flex-col gap-5 md:gap-4 text-[var(--color-white)]">
        <div className="clients-appear flex items-center">
          <span
            key={hoveredClient ?? 'default'}
            className={`font-body text-label font-medium uppercase tracking-[0.14em] text-[var(--color-white)] whitespace-nowrap ${
              hoveredClient ? 'animate-[hover-flicker_0.35s_ease-in-out_forwards]' : ''
            }`.trim()}
          >
            {hoveredClient
              ? `Trusted by ${hoveredClient}`
              : 'Trusted across Indonesia and Malaysia'}
          </span>
        </div>

        {/* Infinite Horizontal Marquee with Left/Right Fade Mask & 4 Corner + Marks */}
        <div className="grid-12 w-full">
          <div className="col-span-12 relative">
            <span
              aria-hidden="true"
              className="clients-appear pointer-events-none absolute -top-2.5 left-0 font-tech text-label leading-none text-[var(--color-white)]/55 select-none z-10"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="clients-appear pointer-events-none absolute -top-2.5 right-0 font-tech text-label leading-none text-[var(--color-white)]/55 select-none z-10"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="clients-appear pointer-events-none absolute -bottom-2.5 left-0 font-tech text-label leading-none text-[var(--color-white)]/55 select-none z-10"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="clients-appear pointer-events-none absolute -bottom-2.5 right-0 font-tech text-label leading-none text-[var(--color-white)]/55 select-none z-10"
            >
              +
            </span>
            <div
              className="clients-marquee-viewport relative w-full overflow-hidden"
              onMouseLeave={() => setHoveredClient(null)}
              style={{
                maskImage:
                  'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
              }}
            >
              <div
                ref={trackRef}
                className="clients-marquee-track flex w-max"
                style={{ animationPlayState: hoveredClient ? 'paused' : 'running' }}
              >
                {[0, 1].map((trackIdx) => (
                  <div
                    key={trackIdx}
                    aria-hidden={trackIdx === 1}
                    className="flex shrink-0"
                  >
                    {WORKS_DATA.map((work, idx) => {
                      const isDimmed = hoveredClient !== null && hoveredClient !== work.title;
                      return (
                        <a
                          key={`${trackIdx}-${work.id}`}
                          href={work.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={trackIdx === 1 ? -1 : undefined}
                          aria-label={`Visit ${work.title}`}
                          title={work.title}
                          onMouseEnter={() => setHoveredClient(work.title)}
                          onMouseLeave={() => setHoveredClient(null)}
                          onFocus={() => setHoveredClient(work.title)}
                          onBlur={() => setHoveredClient(null)}
                          className={`client-logo group relative flex flex-col items-center justify-center w-[140px] sm:w-[160px] md:w-[180px] h-20 sm:h-24 md:h-26 px-3 py-3 border-y border-r border-white/15 bg-transparent hover:bg-white/[0.05] transition-all duration-300 shrink-0 focus-visible:outline-none focus-visible:bg-white/[0.06] ${
                            isDimmed ? 'opacity-35' : 'opacity-100'
                          }`.trim()}
                        >
                          <span className="absolute top-2.5 right-3 text-[var(--color-white)]/0 group-hover:text-[var(--color-white)]/75 transition-colors duration-300">
                            <DiagonalArrow className="!w-[9px] !h-[9px]" />
                          </span>

                          <div className="flex items-center justify-center w-full opacity-85 group-hover:opacity-100 transition-opacity duration-300">
                            <ClientLogoReveal
                              src={work.logo}
                              alt={work.title}
                              width={160}
                              height={72}
                              className="object-contain max-h-[34px] sm:max-h-[38px] md:max-h-[44px] w-auto max-w-[120px] sm:max-w-[140px] md:max-w-[155px]"
                              spinGen={spinGens[idx] ?? 0}
                            />
                          </div>
                        </a>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="clients-appear flex justify-start md:justify-end mt-4 sm:mt-5 md:mt-0">
          <p className="font-body text-label uppercase tracking-[0.12em] text-[var(--color-silver)] text-left md:text-right leading-relaxed m-0 max-w-none">
            Available <span className="text-[var(--color-white)] font-medium">worldwide</span>
          </p>
        </div>
      </div>
    </section>
  );
}
