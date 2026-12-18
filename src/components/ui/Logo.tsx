"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './Logo.module.css';
import { STUDIO_NAME } from '@/constants/site';
import { APP_EVENTS } from '@/lib/events';
import { scrollToTarget } from '@/lib/scroll';

const TARGET_TEXT = 'mulaworks';
const TICK_INTERVAL_MS = 50; // 20fps stepped cadence matching 2xa.studio Typer
const REVEAL_DURATION_MS = 1050;

type CharState = 'init' | 'fill' | 'border' | 'accentFill' | 'accent' | 'settled';

const CYCLE_STATES: readonly Exclude<CharState, 'init' | 'settled'>[] = [
  'border',
  'accentFill',
  'fill',
  'accent',
  'border',
  'fill',
];

// Exact horizontal slot bounds (percentage of 1200x148 logo-mulaworks.png)
const LETTER_SLOTS = [
  { left: 0, width: 17.32, end: 17.9 },     // m
  { left: 18.5, width: 10.57, end: 29.7 },  // u
  { left: 30.26, width: 1.97, end: 32.7 },  // l
  { left: 33.13, width: 10.35, end: 43.8 }, // a
  { left: 44.21, width: 15.52, end: 59.9 }, // w
  { left: 60.24, width: 11.14, end: 71.8 }, // o
  { left: 72.33, width: 6.41, end: 79.1 },  // r
  { left: 79.64, width: 9.9, end: 89.9 },   // k
  { left: 90.27, width: 9.67, end: 100 },   // s
] as const;

// Non-linear ease shaping (inspired by cubic-bezier(0, 0.75, 0.75, 0))
function easeCharProgress(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return clamped < 0.5
    ? 0.5 * Math.pow(clamped * 2, 0.65)
    : 1 - 0.5 * Math.pow((1 - clamped) * 2, 1.35);
}

interface LogoProps {
  className?: string;
  textClassName?: string;
  style?: CSSProperties;
  scrambleOnEntrance?: boolean;
}

export default function Logo({
  className = '',
  textClassName = 'h-[20px] md:h-[24px]',
  style,
  scrambleOnEntrance = false,
}: LogoProps) {
  const [charStates, setCharStates] = useState<CharState[]>(() =>
    TARGET_TEXT.split('').map(() => (scrambleOnEntrance ? 'init' : 'settled'))
  );
  const [showEffects, setShowEffects] = useState(scrambleOnEntrance);
  const hasStartedRef = useRef(false);

  useEffect(() => {
    if (!scrambleOnEntrance) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let startTimer: ReturnType<typeof setTimeout> | null = null;
    let cleanupTimer: ReturnType<typeof setTimeout> | null = null;

    if (prefersReducedMotion || window.scrollY > 40) {
      rafId = requestAnimationFrame(() => {
        setCharStates(TARGET_TEXT.split('').map(() => 'settled'));
        setShowEffects(false);
      });
      return () => cancelAnimationFrame(rafId);
    }

    const startReveal = () => {
      if (hasStartedRef.current) return;
      hasStartedRef.current = true;

      // Sync with Navbar's 0.1s entrance delay
      startTimer = setTimeout(() => {
        const startTime = performance.now();
        let lastTick = 0;
        const len = TARGET_TEXT.length;

        const step = (now: number) => {
          const elapsed = Math.max(0, now - startTime);
          const rawProgress = Math.min(elapsed / REVEAL_DURATION_MS, 1);

          if (now - lastTick >= TICK_INTERVAL_MS || rawProgress >= 1) {
            lastTick = now;
            // Quantize overall progress in 0.05 steps for snappy computational rhythm
            const qProgress = Math.round(rawProgress * 20) / 20;
            const cycleTick = Math.floor(elapsed / TICK_INTERVAL_MS);

            const nextStates: CharState[] = TARGET_TEXT.split('').map((_, idx) => {
              const charOffset = (idx / len) * 0.55;
              const charSpan = 0.45;
              const localT = (qProgress - charOffset) / charSpan;

              if (localT <= 0.02) return 'init';
              if (localT >= 1 || rawProgress >= 1) return 'settled';

              const shaped = easeCharProgress(localT);
              const cycleIdx = (Math.floor(shaped * 5) + cycleTick + idx * 2) % CYCLE_STATES.length;
              return CYCLE_STATES[cycleIdx];
            });

            setCharStates(nextStates);
          }

          if (rawProgress < 1) {
            rafId = requestAnimationFrame(step);
          } else {
            setCharStates(TARGET_TEXT.split('').map(() => 'settled'));
            cleanupTimer = setTimeout(() => {
              setShowEffects(false);
            }, 80);
          }
        };

        rafId = requestAnimationFrame(step);
      }, 100);
    };

    window.addEventListener(APP_EVENTS.HORSE_SIDEVIEW_READY, startReveal);
    const fallbackTimer = setTimeout(startReveal, 4200);

    return () => {
      clearTimeout(fallbackTimer);
      if (startTimer) clearTimeout(startTimer);
      if (cleanupTimer) clearTimeout(cleanupTimer);
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener(APP_EVENTS.HORSE_SIDEVIEW_READY, startReveal);
    };
  }, [scrambleOnEntrance]);

  const handleClick = (e: MouseEvent) => {
    e.preventDefault();
    scrollToTarget(0);
  };

  // Count contiguous settled prefix from left to right for crisp PNG clip reveal
  let settledPrefix = 0;
  for (let i = 0; i < charStates.length; i++) {
    if (charStates[i] === 'settled') settledPrefix++;
    else break;
  }

  const activeSlot =
    settledPrefix > 0 && settledPrefix < TARGET_TEXT.length
      ? LETTER_SLOTS[settledPrefix - 1]
      : undefined;
  const revealRightPct =
    settledPrefix >= TARGET_TEXT.length ? 0 : activeSlot ? 100 - activeSlot.end : 100;

  return (
    <Link
      href="/"
      onClick={handleClick}
      className={`${styles['brutalist-logo']} brutalist-logo relative inline-flex items-center ${className}`.trim()}
      aria-label={`${STUDIO_NAME} — Return to top`}
      style={style}
    >
      {/* Crisp PNG logo revealed progressively as each character slot settles */}
      <Image
        src="/logo-mulaworks.png"
        alt={STUDIO_NAME}
        width={1200}
        height={148}
        className={`w-auto object-contain ${textClassName}`.trim()}
        style={showEffects ? { clipPath: `inset(0 ${revealRightPct}% 0 0)` } : undefined}
        priority
      />

      {/* 2xa.studio-inspired character-state highlight blocks (unmounted after settle) */}
      {showEffects && settledPrefix < TARGET_TEXT.length && (
        <span aria-hidden="true" className="absolute inset-0 pointer-events-none select-none">
          {LETTER_SLOTS.map((slot, idx) => {
            const state = charStates[idx];
            if (state === 'init' || state === 'settled') return null;

            // Pure monochrome states (compensating for Navbar's mix-blend-mode: difference over white hero)
            let boxClasses = '';
            let hideGlyph = false;
            if (state === 'fill') {
              boxClasses = 'bg-[#FFFFFF] text-[#111111]';
            } else if (state === 'border') {
              boxClasses = 'border border-[#FFFFFF] text-[#FFFFFF]';
            } else if (state === 'accentFill') {
              boxClasses = 'bg-[#FFFFFF]';
              hideGlyph = true;
            } else if (state === 'accent') {
              boxClasses = 'bg-[#999999] text-[#FFFFFF]';
            }

            return (
              <span
                key={idx}
                className={`absolute top-[6%] bottom-[3%] flex items-end justify-center font-heading font-medium text-[21px] md:text-[25px] leading-[0.76] ${boxClasses}`}
                style={{
                  left: idx === 2 ? `calc(${slot.left}% - 1px)` : `${slot.left}%`,
                  width: idx === 2 ? `calc(${slot.width}% + 2px)` : `${slot.width}%`,
                }}
              >
                {hideGlyph ? '' : TARGET_TEXT[idx]}
              </span>
            );
          })}
        </span>
      )}
    </Link>
  );
}
