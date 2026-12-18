'use client';

import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { FLICKER_KEYFRAMES } from '@/lib/animation';
import { WORKS_DATA } from '@/constants/data';
import { FILTER_IVORY } from '@/constants/colors';
import { SECTION_IDS } from '@/constants/site';
import Image from 'next/image';

const SLOT_COUNT = 6;
const TICK_INTERVAL_MS = 50; // 20fps stepped cadence matching Logo.tsx
const REVEAL_DURATION_MS = 850;
const STAGGER_MS = 110;

type SlotState = 'init' | 'fill' | 'border' | 'accentFill' | 'accent' | 'settled';

const CYCLE_STATES: readonly Exclude<SlotState, 'init' | 'settled'>[] = [
  'border',
  'accentFill',
  'fill',
  'accent',
  'border',
  'fill',
];

function easeSlotProgress(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return clamped < 0.5
    ? 0.5 * Math.pow(clamped * 2, 0.65)
    : 1 - 0.5 * Math.pow((1 - clamped) * 2, 1.35);
}

interface ClientLogoRevealProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className: string;
  index: number;
  isActive: boolean;
}

function ClientLogoReveal({
  src,
  alt,
  width,
  height,
  className,
  index,
  isActive,
}: ClientLogoRevealProps) {
  const [slotStates, setSlotStates] = useState<SlotState[]>(() =>
    Array.from({ length: SLOT_COUNT }, () => 'init')
  );
  const [showEffects, setShowEffects] = useState(true);

  useEffect(() => {
    let rafId = 0;
    let startTimer: ReturnType<typeof setTimeout> | null = null;
    let cleanupTimer: ReturnType<typeof setTimeout> | null = null;

    if (!isActive) {
      rafId = requestAnimationFrame(() => {
        setSlotStates(Array.from({ length: SLOT_COUNT }, () => 'init'));
        setShowEffects(true);
      });
      return () => cancelAnimationFrame(rafId);
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      rafId = requestAnimationFrame(() => {
        setSlotStates(Array.from({ length: SLOT_COUNT }, () => 'settled'));
        setShowEffects(false);
      });
      return () => cancelAnimationFrame(rafId);
    }

    startTimer = setTimeout(() => {
      const startTime = performance.now();
      let lastTick = 0;

      const step = (now: number) => {
        const elapsed = Math.max(0, now - startTime);
        const rawProgress = Math.min(elapsed / REVEAL_DURATION_MS, 1);

        if (now - lastTick >= TICK_INTERVAL_MS || rawProgress >= 1) {
          lastTick = now;
          const qProgress = Math.round(rawProgress * 20) / 20;
          const cycleTick = Math.floor(elapsed / TICK_INTERVAL_MS);

          const nextStates: SlotState[] = Array.from({ length: SLOT_COUNT }, (_, idx) => {
            const slotOffset = (idx / SLOT_COUNT) * 0.55;
            const slotSpan = 0.45;
            const localT = (qProgress - slotOffset) / slotSpan;

            if (localT <= 0.02) return 'init';
            if (localT >= 1 || rawProgress >= 1) return 'settled';

            const shaped = easeSlotProgress(localT);
            const cycleIdx = (Math.floor(shaped * 5) + cycleTick + idx * 2) % CYCLE_STATES.length;
            return CYCLE_STATES[cycleIdx];
          });

          setSlotStates(nextStates);
        }

        if (rawProgress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setSlotStates(Array.from({ length: SLOT_COUNT }, () => 'settled'));
          cleanupTimer = setTimeout(() => {
            setShowEffects(false);
          }, 80);
        }
      };

      rafId = requestAnimationFrame(step);
    }, index * STAGGER_MS);

    return () => {
      if (startTimer) clearTimeout(startTimer);
      if (cleanupTimer) clearTimeout(cleanupTimer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isActive, index]);

  let settledPrefix = 0;
  for (let i = 0; i < slotStates.length; i++) {
    if (slotStates[i] === 'settled') settledPrefix++;
    else break;
  }

  const revealRightPct =
    settledPrefix >= SLOT_COUNT ? 0 : 100 - (settledPrefix / SLOT_COUNT) * 100;

  return (
    <div className="relative inline-flex items-center justify-center">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        style={{
          filter: FILTER_IVORY,
          ...(showEffects ? { clipPath: `inset(0 ${revealRightPct}% 0 0)` } : undefined),
        }}
      />

      {showEffects && settledPrefix < SLOT_COUNT && (
        <span aria-hidden="true" className="absolute inset-0 pointer-events-none select-none">
          {slotStates.map((state, idx) => {
            if (state === 'init' || state === 'settled') return null;

            let boxClasses = '';
            if (state === 'fill') {
              boxClasses = 'bg-[#FFFFFF]';
            } else if (state === 'border') {
              boxClasses = 'border border-[#FFFFFF]/90 bg-transparent';
            } else if (state === 'accentFill') {
              boxClasses = 'bg-[#FFFFFF]/80';
            } else if (state === 'accent') {
              boxClasses = 'bg-[#666666]';
            }

            return (
              <span
                key={idx}
                className={`absolute top-[6%] bottom-[6%] ${boxClasses}`}
                style={{
                  left: `${(idx / SLOT_COUNT) * 100}%`,
                  width: `${100 / SLOT_COUNT - 1.5}%`,
                }}
              />
            );
          })}
        </span>
      )}
    </div>
  );
}

export default function ClientsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useGSAP(
    () => {
      if (!containerRef.current) return;
      gsap.set('.clients-label', { opacity: 0 });

      const trigger = ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top 90%',
        once: true,
        onEnter: () => {
          setIsVisible(true);
          gsap.to('.clients-label', {
            keyframes: FLICKER_KEYFRAMES,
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
      className="section-spacing overflow-x-hidden bg-transparent w-full relative z-20 flex flex-col justify-center border-t border-white/20"
    >
      <div className="container section-rows text-[var(--color-white)]">
        {/* ROW 1: Small Label */}
        <div className="grid-12 w-full">
          <div className="col-span-12 flex justify-center">
            <span className="clients-label section-header-label inline-flex items-center font-tech text-label uppercase tracking-[0.15em] text-[var(--color-text)]">
              &lt; our clients &gt;
            </span>
          </div>
        </div>

        {/* ROW 2: Logos Grid */}
        <div className="grid-12 w-full">
          <div className="col-span-12">
            <div className="hidden md:flex flex-wrap justify-center items-center gap-16 md:gap-24 lg:gap-32">
              {WORKS_DATA.map((work, idx) => (
                <div key={work.id}>
                  <div className="client-logo flex justify-center items-center">
                    <ClientLogoReveal
                      src={work.logo}
                      alt={work.title}
                      width={140}
                      height={60}
                      className="object-contain max-h-[30px] md:max-h-[40px] w-auto"
                      index={idx}
                      isActive={isVisible}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile Scrollable Row */}
            <div className="flex md:hidden w-full overflow-x-auto snap-x snap-mandatory py-4 hide-scrollbar">
              <div className="flex flex-nowrap items-center gap-8 w-max px-4">
                {WORKS_DATA.map((work, idx) => (
                  <div key={`mobile-${work.id}`} className="snap-center shrink-0">
                    <div className="client-logo-mobile flex justify-center items-center">
                      <ClientLogoReveal
                        src={work.logo}
                        alt={work.title}
                        width={120}
                        height={50}
                        className="object-contain max-h-[30px] w-auto opacity-100"
                        index={idx}
                        isActive={isVisible}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
