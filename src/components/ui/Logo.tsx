"use client";

import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './Logo.module.css';
import { STUDIO_NAME } from '@/constants/site';
import { APP_EVENTS } from '@/lib/events';
import { scrollToTarget } from '@/lib/scroll';

const TARGET_TEXT = 'mulaworks';
const SCRAMBLE_CHARS = 'abcdefghijklmnopqrstuvwxyz0123456789';
const NARROW_SCRAMBLE_CHARS = 'iljt1';
const SCRAMBLE_INTERVAL_MS = 24;
const SCRAMBLE_DURATION_MS = 950;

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

interface GlitchState {
  active: boolean;
  topShift: number;
  bottomShift: number;
  skew: number;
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
  const [scrambleChars, setScrambleChars] = useState<string[]>(() => TARGET_TEXT.split(''));
  const [lockedCount, setLockedCount] = useState(scrambleOnEntrance ? 0 : TARGET_TEXT.length);
  const [showEffects, setShowEffects] = useState(scrambleOnEntrance);
  const [glitch, setGlitch] = useState<GlitchState>({
    active: false,
    topShift: 0,
    bottomShift: 0,
    skew: 0,
  });
  const hasStartedRef = useRef(false);

  useEffect(() => {
    if (!scrambleOnEntrance) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let startTimer: ReturnType<typeof setTimeout> | null = null;
    let settleTimer: ReturnType<typeof setTimeout> | null = null;
    let cleanupTimer: ReturnType<typeof setTimeout> | null = null;

    if (prefersReducedMotion || window.scrollY > 40) {
      rafId = requestAnimationFrame(() => {
        setLockedCount(TARGET_TEXT.length);
        setShowEffects(false);
      });
      return () => cancelAnimationFrame(rafId);
    }

    const startScramble = () => {
      if (hasStartedRef.current) return;
      hasStartedRef.current = true;

      // Sync with Navbar's 0.1s entrance delay
      startTimer = setTimeout(() => {
        const startTime = performance.now();
        let lastTick = 0;

        const step = (now: number) => {
          const elapsed = Math.max(0, now - startTime);
          const progress = Math.min(elapsed / SCRAMBLE_DURATION_MS, 1);

          if (now - lastTick >= SCRAMBLE_INTERVAL_MS || progress >= 1) {
            lastTick = now;
            // Hold full-word scramble longer (~38%) before cascading smoothly left-to-right
            const lockProgress = Math.pow(progress, 1.85);
            const nextLocked = Math.floor(lockProgress * TARGET_TEXT.length);
            setLockedCount(nextLocked);

            setScrambleChars(
              TARGET_TEXT.split('').map((char, idx) => {
                if (idx < nextLocked) return char;
                const pool = idx === 2 ? NARROW_SCRAMBLE_CHARS : SCRAMBLE_CHARS;
                return pool[Math.floor(Math.random() * pool.length)];
              })
            );

            // Subtle, crisp horizontal-slice glitch bursts (no harsh heavy skew)
            const inGlitchBurst =
              (progress > 0.22 && progress < 0.32) ||
              (progress > 0.62 && progress < 0.72) ||
              (progress > 0.88 && progress < 0.96);

            if (inGlitchBurst) {
              setGlitch({
                active: true,
                topShift: (Math.random() > 0.5 ? 1 : -1) * (1.5 + Math.random() * 2.5),
                bottomShift: (Math.random() > 0.5 ? -1 : 1) * (1.5 + Math.random() * 2.5),
                skew: (Math.random() - 0.5) * 4,
              });
            } else {
              setGlitch({ active: false, topShift: 0, bottomShift: 0, skew: 0 });
            }
          }

          if (progress < 1) {
            rafId = requestAnimationFrame(step);
          } else {
            setLockedCount(TARGET_TEXT.length);
            setGlitch({ active: true, topShift: 2, bottomShift: -2, skew: -1.5 });
            settleTimer = setTimeout(() => {
              setGlitch({ active: false, topShift: 0, bottomShift: 0, skew: 0 });
              cleanupTimer = setTimeout(() => {
                setShowEffects(false);
              }, 90);
            }, 65);
          }
        };

        rafId = requestAnimationFrame(step);
      }, 100);
    };

    window.addEventListener(APP_EVENTS.HORSE_SIDEVIEW_READY, startScramble);
    const fallbackTimer = setTimeout(startScramble, 4200);

    return () => {
      clearTimeout(fallbackTimer);
      if (startTimer) clearTimeout(startTimer);
      if (settleTimer) clearTimeout(settleTimer);
      if (cleanupTimer) clearTimeout(cleanupTimer);
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener(APP_EVENTS.HORSE_SIDEVIEW_READY, startScramble);
    };
  }, [scrambleOnEntrance]);

  const handleClick = (e: MouseEvent) => {
    e.preventDefault();
    scrollToTarget(0);
  };

  const activeSlot =
    lockedCount > 0 && lockedCount < TARGET_TEXT.length
      ? LETTER_SLOTS[lockedCount - 1]
      : undefined;
  const revealRightPct =
    lockedCount >= TARGET_TEXT.length ? 0 : activeSlot ? 100 - activeSlot.end : 100;

  return (
    <Link
      href="/"
      onClick={handleClick}
      className={`${styles['brutalist-logo']} brutalist-logo relative inline-flex items-center ${className}`.trim()}
      aria-label={`${STUDIO_NAME} — Return to top`}
      style={style}
    >
      {/* Primary crisp PNG logo (progressively revealed left-to-right as letters lock) */}
      <Image
        src="/logo-mulaworks.png"
        alt={STUDIO_NAME}
        width={1200}
        height={148}
        className={`w-auto object-contain ${textClassName}`.trim()}
        style={
          showEffects
            ? {
                clipPath: `inset(0 ${revealRightPct}% 0 0)`,
                transform: glitch.active ? `skewX(${glitch.skew}deg)` : undefined,
              }
            : undefined
        }
        priority
      />

      {/* Horizontal slice glitch ghost layers (unmounted once entrance settles) */}
      {showEffects && glitch.active && (
        <>
          <Image
            src="/logo-mulaworks.png"
            alt=""
            aria-hidden="true"
            width={1200}
            height={148}
            className={`absolute inset-0 w-auto object-contain opacity-80 pointer-events-none select-none ${textClassName}`.trim()}
            style={{
              clipPath: `inset(0 ${revealRightPct}% 52% 0)`,
              transform: `translateX(${glitch.topShift}px)`,
            }}
            priority
          />
          <Image
            src="/logo-mulaworks.png"
            alt=""
            aria-hidden="true"
            width={1200}
            height={148}
            className={`absolute inset-0 w-auto object-contain opacity-75 pointer-events-none select-none ${textClassName}`.trim()}
            style={{
              clipPath: `inset(48% ${revealRightPct}% 0 0)`,
              transform: `translateX(${glitch.bottomShift}px)`,
            }}
            priority
          />
        </>
      )}

      {/* Exact-proportioned scramble slots for unlocked letters */}
      {showEffects && lockedCount < TARGET_TEXT.length && (
        <span
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none select-none"
        >
          {LETTER_SLOTS.map((slot, idx) => {
            if (idx < lockedCount) return null;
            return (
              <span
                key={idx}
                className="absolute top-0 bottom-[1px] flex items-end justify-center font-tech font-bold text-[24px] md:text-[29px] leading-[0.74] text-white"
                style={{
                  left: `${slot.left}%`,
                  width: `${slot.width}%`,
                  transform: `scaleX(1.22)${glitch.active ? ` skewX(${glitch.skew}deg)` : ''}`,
                }}
              >
                {scrambleChars[idx]}
              </span>
            );
          })}
        </span>
      )}
    </Link>
  );
}
