'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { APP_EVENTS } from '@/lib/events';
import { EASE, FLICKER_KEYFRAMES_ENTRANCE } from '@/lib/animation';
import { BREAKPOINTS } from '@/constants/breakpoints';
import { SECTION_IDS } from '@/constants/site';
import { scrollToTarget } from '@/lib/scroll';
import DiagonalArrow from '@/components/ui/DiagonalArrow';

const HorseHero = dynamic<{ onFrameChange?: (index: number) => void }>(
  () => import('../3d/HorseHero'),
  { ssr: false }
);

const GRID_COLS = 20;
const GRID_ROWS = 4;
const TOTAL_TILES = GRID_COLS * GRID_ROWS;
const TILE_TICK_MS = 45;
const TILE_REVEAL_MS = 2200;
const HERO_LEAD_TEXT = 'Full-cycle digital studio\nDesign and code';
const TYPEWRITER_CHAR_MS = 22;

function HeroCtaButton({ className = '' }: { className?: string }) {
  const btnRef = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = btnRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 5;
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (btnRef.current) {
      btnRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  return (
    <a
      ref={btnRef}
      href={`#${SECTION_IDS.CONTACT}`}
      onClick={(e) => {
        e.preventDefault();
        scrollToTarget(`#${SECTION_IDS.CONTACT}`);
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`hero-bottom-text group relative overflow-hidden items-center shrink-0 bg-[var(--color-black)] text-[var(--color-white)] border border-[var(--color-white)]/45 hover:border-[var(--color-white)] font-heading font-normal text-label uppercase tracking-tight leading-none transition-[border-color,transform] duration-200 ease-out ${className}`.trim()}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[var(--color-white)] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out"
      />
      <span className="relative z-10 inline-flex items-center gap-1.5 transition-colors duration-300 group-hover:text-[var(--color-black)] group-hover:animate-[hover-flicker_0.4s_ease-in-out_forwards]">
        <span>Start a Project</span>
        <DiagonalArrow />
      </span>
    </a>
  );
}

type TileState = 'init' | 'border' | 'mid' | 'solid';
const TILE_CYCLE: readonly Exclude<TileState, 'init' | 'solid'>[] = ['border', 'mid', 'border'];
const TILE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

// Deterministic staggered order per tile (bottom-center outward + organic pixel scatter)
const TILE_OFFSETS = Array.from({ length: TOTAL_TILES }, (_, i) => {
  const row = Math.floor(i / GRID_COLS); // 0 (top) .. GRID_ROWS - 1 (bottom)
  const col = i % GRID_COLS;
  const rowProgress = (GRID_ROWS - 1 - row) / (GRID_ROWS - 1); // bottom row starts first
  const centerDist = Math.abs(col - (GRID_COLS - 1) / 2) / ((GRID_COLS - 1) / 2);
  const jitter = Math.abs(Math.sin(i * 12.9898 + 78.233)) * 0.14;
  return Math.max(0, Math.min(0.62, rowProgress * 0.34 + centerDist * 0.16 + jitter));
});

export default function SimpleHeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const [tileStates, setTileStates] = useState<TileState[]>(() =>
    Array.from({ length: TOTAL_TILES }, () => 'init')
  );
  const [tileTick, setTileTick] = useState(0);
  const [barSolid, setBarSolid] = useState(false);
  const [showTiles, setShowTiles] = useState(true);
  const [leadTypingActive, setLeadTypingActive] = useState(false);
  const [introCount, setIntroCount] = useState(0);
  const [jakartaTime, setJakartaTime] = useState('');

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const updateTime = () => setJakartaTime(formatter.format(new Date()));
    updateTime();
    const id = window.setInterval(updateTime, 10000);
    return () => window.clearInterval(id);
  }, []);

  useGSAP(() => {
    if (!heroRef.current || !bgRef.current) return;

    // Cinematic lens-pull parallax for the 3D Horse on scroll
    gsap.to(bgRef.current, {
      yPercent: 32,
      scale: 1.07,
      opacity: 0.45,
      ease: EASE.NONE,
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    // Smoothly slide "Your / Digital / Companion" sequentially to the right on scroll (Desktop only)
    const mm = gsap.matchMedia();
    mm.add(`(min-width: ${BREAKPOINTS.MOBILE_CSS}px)`, () => {
      gsap.to('.hero-title-word', {
        x: 170,
        ease: EASE.OUT,
        stagger: 0.22,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
          invalidateOnRefresh: true,
        },
      });
    });

    gsap.set('.hero-horse-shift', { yPercent: 0 });
    gsap.set('.hero-bottom-text', { opacity: 0 });

    let hasSplitStarted = false;
    const runSplitTransition = () => {
      if (hasSplitStarted) return;
      hasSplitStarted = true;

      gsap.to('.hero-horse-shift', {
        yPercent: -10,
        duration: 2.4,
        delay: 0.25,
        ease: EASE.POWER2_IN_OUT,
      });
    };

    let hasTextRun = false;
    const runTextEntrance = () => {
      if (hasTextRun) return;
      hasTextRun = true;

      gsap.to('.hero-bottom-text', {
        delay: 0.15,
        keyframes: FLICKER_KEYFRAMES_ENTRANCE,
        stagger: 0.14,
        clearProps: 'opacity',
      });
      setLeadTypingActive(true);
    };

    window.addEventListener(APP_EVENTS.LANDING_COMPLETE, runSplitTransition);
    window.addEventListener(APP_EVENTS.HORSE_SIDEVIEW_READY, runTextEntrance);
    const splitFallbackTimer = setTimeout(runSplitTransition, 1200);
    const textFallbackTimer = setTimeout(runTextEntrance, 4200);

    return () => {
      mm.revert();
      clearTimeout(splitFallbackTimer);
      clearTimeout(textFallbackTimer);
      window.removeEventListener(APP_EVENTS.LANDING_COMPLETE, runSplitTransition);
      window.removeEventListener(APP_EVENTS.HORSE_SIDEVIEW_READY, runTextEntrance);
    };
  }, { scope: heroRef });

  // Initial typewriter appearance on load (combines with scrollFactor for reverse erase on scroll)
  useEffect(() => {
    if (!leadTypingActive) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let delayTimer: ReturnType<typeof setTimeout> | null = null;

    if (prefersReducedMotion) {
      rafId = requestAnimationFrame(() => setIntroCount(HERO_LEAD_TEXT.length));
      return () => cancelAnimationFrame(rafId);
    }

    delayTimer = setTimeout(() => {
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = Math.max(0, now - startTime);
        const nextCount = Math.min(HERO_LEAD_TEXT.length, Math.floor(elapsed / TYPEWRITER_CHAR_MS));
        setIntroCount(nextCount);

        if (nextCount < HERO_LEAD_TEXT.length) {
          rafId = requestAnimationFrame(step);
        }
      };

      rafId = requestAnimationFrame(step);
    }, 200);

    return () => {
      if (delayTimer) clearTimeout(delayTimer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [leadTypingActive]);

  const visibleCount = introCount;
  const showCursor = leadTypingActive && visibleCount > 0 && visibleCount < HERO_LEAD_TEXT.length;

  // Pixel/tile block-by-block entrance for the 25% black bottom bar (matching Logo.tsx)
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let startTimer: ReturnType<typeof setTimeout> | null = null;
    let cleanupTimer: ReturnType<typeof setTimeout> | null = null;

    if (prefersReducedMotion) {
      rafId = requestAnimationFrame(() => {
        setBarSolid(true);
        setShowTiles(false);
      });
      return () => cancelAnimationFrame(rafId);
    }

    let hasStarted = false;
    const startTiles = () => {
      if (hasStarted) return;
      hasStarted = true;

      startTimer = setTimeout(() => {
        const startTime = performance.now();
        let lastTick = 0;

        const step = (now: number) => {
          const elapsed = Math.max(0, now - startTime);
          const rawProgress = Math.min(elapsed / TILE_REVEAL_MS, 1);

          if (now - lastTick >= TILE_TICK_MS || rawProgress >= 1) {
            lastTick = now;
            const qProgress = Math.round(rawProgress * 20) / 20;
            const tick = Math.floor(elapsed / TILE_TICK_MS);

            const next = TILE_OFFSETS.map((offset, idx): TileState => {
              const localT = (qProgress - offset) / 0.38;
              if (localT <= 0.02) return 'init';
              if (localT >= 1 || rawProgress >= 1) return 'solid';
              const cyclePos = (Math.floor(localT * 4) + tick + idx) % 3;
              return TILE_CYCLE[cyclePos] === 'mid' ? 'mid' : 'border';
            });

            setTileStates(next);
            setTileTick(tick);
          }

          if (rawProgress < 1) {
            rafId = requestAnimationFrame(step);
          } else {
            // Paint solid background immediately underneath solid tiles, then unmount tiles on next frame
            setTileStates(Array.from({ length: TOTAL_TILES }, () => 'solid'));
            setBarSolid(true);
            cleanupTimer = setTimeout(() => {
              setShowTiles(false);
            }, 80);
          }
        };

        rafId = requestAnimationFrame(step);
      }, 250);
    };

    window.addEventListener(APP_EVENTS.LANDING_COMPLETE, startTiles);
    const fallbackTimer = setTimeout(startTiles, 1200);

    return () => {
      clearTimeout(fallbackTimer);
      if (startTimer) clearTimeout(startTimer);
      if (cleanupTimer) clearTimeout(cleanupTimer);
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener(APP_EVENTS.LANDING_COMPLETE, startTiles);
    };
  }, []);

  return (
    <div
      id={SECTION_IDS.HOME}
      ref={heroRef}
      className="w-full h-[100svh] relative z-[var(--z-hero)] pointer-events-auto overflow-hidden hero-solar-silver"
    >
      {/* ── Fixed 100% 3D Canvas (never resized, avoiding WebGL stutter) ── */}
      <div className="hero-horse-shift absolute inset-0 w-full h-full">
        <div ref={bgRef} className="w-full h-full">
          <HorseHero />
        </div>
      </div>

      {/* ── Contemporary Experimental Corner Registration Marks ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[76px] md:top-[92px] bottom-[34%] md:bottom-[27%] z-10 hidden sm:block"
      >
        <div className="container relative h-full">
          <span className="hero-bottom-text absolute top-0 left-[var(--layout-padding-x)] font-tech text-label text-[var(--color-white)]/55 select-none leading-none">
            +
          </span>
          <span className="hero-bottom-text absolute top-0 right-[var(--layout-padding-x)] font-tech text-label text-[var(--color-white)]/55 select-none leading-none">
            +
          </span>
          <span className="hero-bottom-text absolute bottom-0 left-[var(--layout-padding-x)] font-tech text-label text-[var(--color-white)]/55 select-none leading-none">
            +
          </span>
          <span className="hero-bottom-text absolute bottom-0 right-[var(--layout-padding-x)] font-tech text-label text-[var(--color-white)]/55 select-none leading-none">
            +
          </span>
        </div>
      </div>

      {/* ── Flanking Hero Meta Labels (live time left & @2026 right; above Mulaworks on mobile) ── */}
      <div
        className="pointer-events-none absolute inset-x-0 top-[calc(37.5%-36px)] md:top-[37.5%] -translate-y-1/2 z-10"
        aria-hidden="false"
      >
        <div className="container flex items-center justify-between">
          <span className="hero-bottom-text font-tech font-normal text-label uppercase tracking-[0.14em] text-[var(--color-white)]/65 tabular-nums whitespace-nowrap">
            {jakartaTime || '--:--'} UTC+7
          </span>

          <span className="hero-bottom-text font-tech font-normal text-label uppercase tracking-[0.14em] text-[var(--color-white)]/75 tabular-nums whitespace-nowrap">
            @2026
          </span>
        </div>
      </div>

      {/* ── Bottom Black Bar (auto-fit min 32% mobile breathing room, 25% desktop): pixel-by-pixel monochrome block entrance ── */}
      <div
        className={`hero-bottom-bar absolute bottom-0 left-0 right-0 min-h-[32%] h-auto md:h-[25%] text-[var(--color-white)] flex items-center z-10 ${
          barSolid ? 'bg-[var(--color-black)]' : 'bg-transparent'
        }`}
      >
        {/* Top border fades in only after pixel reveal settles solid */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 left-0 right-0 h-px bg-white/15 transition-opacity duration-300 ${
            barSolid ? 'opacity-100' : 'opacity-0'
          }`}
        />
        {/* Pixel / block grid reveal layer (unmounts after bar settles solid) */}
        {showTiles && (
          <div
            aria-hidden="true"
            className="absolute inset-0 grid pointer-events-none"
            style={{
              gridTemplateColumns: `repeat(${GRID_COLS}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${GRID_ROWS}, minmax(0, 1fr))`,
            }}
          >
            {tileStates.map((state, idx) => {
              const col = idx % GRID_COLS;
              const responsiveClass = col % 2 === 0 ? 'col-span-2 md:col-span-1' : 'hidden md:block';
              const glyph = TILE_GLYPHS[(idx * 7 + tileTick * 3) % TILE_GLYPHS.length];

              if (state === 'init') {
                return <div key={idx} className={`w-full h-full opacity-0 ${responsiveClass}`} />;
              }
              if (state === 'border') {
                return (
                  <div
                    key={idx}
                    className={`w-full h-full border border-[#FFFFFF]/25 bg-transparent flex items-center justify-center font-tech text-[10px] md:text-[11px] leading-none text-[#FFFFFF]/65 select-none ${responsiveClass}`}
                  >
                    {glyph}
                  </div>
                );
              }
              if (state === 'mid') {
                return (
                  <div
                    key={idx}
                    className={`w-full h-full bg-[#FFFFFF]/20 border border-[#FFFFFF]/35 flex items-center justify-center font-tech text-[10px] md:text-[11px] leading-none text-[#FFFFFF]/90 select-none ${responsiveClass}`}
                  >
                    {glyph}
                  </div>
                );
              }
              return (
                <div
                  key={idx}
                  className={`w-full h-full bg-[var(--color-black)] scale-[1.03] ${responsiveClass}`}
                />
              );
            })}
          </div>
        )}

        <div className="container relative z-10 py-5 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] md:py-0">
          <div className="hero-bottom-content grid-12 w-full items-center md:items-stretch gap-x-3 gap-y-4 md:gap-4">
            <div className="col-span-5 md:col-span-4 flex items-center">
              <h1 className="hero-bottom-text font-heading font-medium text-heading-3 sm:text-heading-2 uppercase tracking-tight text-[var(--color-white)] m-0 leading-[1.12] md:leading-[1.08]">
                <span className="hero-title-mobile-line-1 inline-block md:contents">
                  <span className="hero-title-word inline-block">Your</span>
                  <span className="md:hidden"> </span>
                  <br className="hidden md:block" />
                  <span className="hero-title-word inline-block">Digital</span>
                </span>
                <br />
                <span className="hero-title-word hero-title-mobile-line-2 inline-block">
                  Companion
                </span>
              </h1>
            </div>

            <div className="hidden md:flex md:col-span-1 justify-center items-center" aria-hidden="true">
              <div className="hero-bottom-text w-px h-4/5 bg-white/25" />
            </div>

            <div className="col-span-7 md:col-span-7 flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-8">
              <div className="flex flex-col justify-center gap-2.5 md:gap-3 min-w-0">
                <p className="hero-bottom-text font-body font-normal text-body-main uppercase text-[var(--color-white)] leading-[1.4] md:leading-relaxed m-0 max-w-none">
                  <span className="relative inline-block">
                    <span className="sr-only">{HERO_LEAD_TEXT}</span>
                    <span aria-hidden="true" className="invisible select-none pointer-events-none whitespace-pre-line">
                      {HERO_LEAD_TEXT}
                    </span>
                    <span aria-hidden="true" className="absolute inset-0 whitespace-pre-line">
                      {HERO_LEAD_TEXT.slice(0, visibleCount)}
                      {showCursor && (
                        <span className="inline-block w-[0.45ch] h-[0.9em] align-[-0.1em] ml-[2px] bg-current animate-pulse" />
                      )}
                    </span>
                  </span>
                </p>

                {/* Desktop-only location (mobile moves below both columns) */}
                <span className="hidden md:inline-flex hero-bottom-text items-center gap-2 font-tech font-normal text-label uppercase tracking-[0.14em] text-[var(--color-silver)]/75">
                  <span className="w-1.5 h-1.5 bg-[var(--color-silver)]/75 inline-block shrink-0" aria-hidden="true" />
                  Based in Jakarta, Indonesia
                </span>
              </div>

              <HeroCtaButton className="hidden md:inline-flex px-3.5 py-2.5" />
            </div>

            {/* Mobile-only bottom row: Based in Jakarta, Indonesia with Start a Project directly below */}
            <div
              className={`col-span-12 flex md:hidden flex-col items-start gap-3 pt-3 border-t transition-colors duration-300 ${
                barSolid ? 'border-white/10' : 'border-transparent'
              }`}
            >
              <span className="hero-bottom-text inline-flex items-center gap-1.5 font-tech font-normal text-micro uppercase tracking-[0.12em] text-[var(--color-silver)]/75">
                <span className="w-1.5 h-1.5 bg-[var(--color-silver)]/75 inline-block shrink-0" aria-hidden="true" />
                Based in Jakarta, Indonesia
              </span>

              <HeroCtaButton className="inline-flex px-3 py-2 shrink-0" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
