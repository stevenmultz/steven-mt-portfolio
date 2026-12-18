'use client';

import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { APP_EVENTS } from '@/lib/events';
import { EASE, FLICKER_KEYFRAMES_ENTRANCE } from '@/lib/animation';
import { SECTION_IDS } from '@/constants/site';

const HorseHero = dynamic(() => import('../3d/HorseHero'), { ssr: false });

const GRID_COLS = 20;
const GRID_ROWS = 4;
const TOTAL_TILES = GRID_COLS * GRID_ROWS;
const TILE_TICK_MS = 45;
const TILE_REVEAL_MS = 2200;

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

  useGSAP(() => {
    if (!heroRef.current || !bgRef.current) return;

    // Parallax for the 3D Horse on scroll (Moves Down)
    gsap.to(bgRef.current, {
      yPercent: 40,
      ease: EASE.NONE,
      scrollTrigger: {
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });

    gsap.set('.hero-horse-shift', { yPercent: 0 });
    gsap.set('.hero-bottom-content', { opacity: 0 });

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

      gsap.to('.hero-bottom-content', {
        delay: 0.15,
        keyframes: FLICKER_KEYFRAMES_ENTRANCE,
        clearProps: 'opacity',
      });
    };

    window.addEventListener(APP_EVENTS.LANDING_COMPLETE, runSplitTransition);
    window.addEventListener(APP_EVENTS.HORSE_SIDEVIEW_READY, runTextEntrance);
    const splitFallbackTimer = setTimeout(runSplitTransition, 1200);
    const textFallbackTimer = setTimeout(runTextEntrance, 4200);

    return () => {
      clearTimeout(splitFallbackTimer);
      clearTimeout(textFallbackTimer);
      window.removeEventListener(APP_EVENTS.LANDING_COMPLETE, runSplitTransition);
      window.removeEventListener(APP_EVENTS.HORSE_SIDEVIEW_READY, runTextEntrance);
    };
  }, { scope: heroRef });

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
            // Ensure all tiles are solid AND solid background is painted before unmounting tiles
            setTileStates(Array.from({ length: TOTAL_TILES }, () => 'solid'));
            setBarSolid(true);
            cleanupTimer = setTimeout(() => {
              setShowTiles(false);
            }, 60);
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

      {/* ── Bottom Black Bar (30% mobile breathing room, 25% desktop): pixel-by-pixel monochrome block entrance ── */}
      <div
        className={`hero-bottom-bar absolute bottom-0 left-0 right-0 h-[30%] md:h-[25%] text-[var(--color-white)] flex items-center z-10 ${
          barSolid ? 'bg-[var(--color-black)]' : 'bg-transparent'
        }`}
      >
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
                    className={`w-full h-full border border-[#111111]/45 bg-transparent flex items-center justify-center font-tech text-[10px] md:text-[11px] leading-none text-[#111111]/75 select-none ${responsiveClass}`}
                  >
                    {glyph}
                  </div>
                );
              }
              if (state === 'mid') {
                return (
                  <div
                    key={idx}
                    className={`w-full h-full bg-[#888888]/65 border border-[#111111]/25 flex items-center justify-center font-tech text-[10px] md:text-[11px] leading-none text-[#FFFFFF]/90 select-none ${responsiveClass}`}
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

        <div className="container relative z-10 py-5 md:py-0">
          <div
            className="hero-bottom-content grid-12 w-full items-stretch gap-y-3 md:gap-y-0"
            style={{ opacity: 0 }}
          >
            <div className="col-span-12 md:col-span-5 flex items-center">
              <h1 className="font-heading text-[1.125rem] md:text-heading-2 uppercase tracking-tight text-[var(--color-white)] m-0 leading-[1.12] md:leading-[1.08]">
                Your
                <span className="md:hidden"> </span>
                <br className="hidden md:block" />
                Digital
                <br />
                Companion
              </h1>
            </div>

            <div className="hidden md:flex md:col-span-1 justify-center" aria-hidden="true">
              <div className="w-px h-full bg-white/20" />
            </div>

            <div className="col-span-12 md:col-span-6 flex items-center">
              <p className="font-body text-[0.8125rem] md:text-body-main text-[var(--color-silver)] leading-[1.5] md:leading-relaxed m-0 max-w-none">
                Mulaworks is a full-cycle digital studio based in Jakarta, working remotely with clients worldwide. We handle design, development, and deployment for websites, e-commerce, and custom web apps.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
