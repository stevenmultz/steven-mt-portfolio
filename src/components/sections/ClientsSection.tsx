'use client';

import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from '@/lib/gsap';
import { WORKS_DATA } from '@/constants/data';
import { FILTER_IVORY } from '@/constants/colors';
import { SECTION_IDS } from '@/constants/site';
import DiagonalArrow from '@/components/ui/DiagonalArrow';
import Image from 'next/image';

const SLOT_COUNT = 6;
const TOTAL_LOGOS = WORKS_DATA.length;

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
  progress: number;
}

function ClientLogoReveal({
  src,
  alt,
  width,
  height,
  className,
  index,
  progress,
}: ClientLogoRevealProps) {
  const logoStart = (index / TOTAL_LOGOS) * 0.45;
  const logoSpan = 0.55;
  const rawProgress = Math.max(0, Math.min(1, (progress - logoStart) / logoSpan));
  const qProgress = Math.round(rawProgress * 20) / 20;
  const scrollTick = Math.floor(rawProgress * 18);

  const slotStates: SlotState[] = Array.from({ length: SLOT_COUNT }, (_, idx) => {
    const slotOffset = (idx / SLOT_COUNT) * 0.55;
    const slotSpan = 0.45;
    const localT = (qProgress - slotOffset) / slotSpan;

    if (localT <= 0.02) return 'init';
    if (localT >= 1 || rawProgress >= 1) return 'settled';

    const shaped = easeSlotProgress(localT);
    const cycleIdx = (Math.floor(shaped * 5) + scrollTick + idx * 2) % CYCLE_STATES.length;
    return CYCLE_STATES[cycleIdx];
  });

  let settledPrefix = 0;
  for (let i = 0; i < slotStates.length; i++) {
    if (slotStates[i] === 'settled') settledPrefix++;
    else break;
  }

  const showEffects = settledPrefix < SLOT_COUNT;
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
  const [logoProgress, setLogoProgress] = useState(0);
  const [hoveredClient, setHoveredClient] = useState<string | null>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReducedMotion) {
        requestAnimationFrame(() => setLogoProgress(1));
        return;
      }

      const logoTrigger = ScrollTrigger.create({
        trigger: containerRef.current,
        start: 'top 85%',
        end: 'top 35%',
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          setLogoProgress((prev) => Math.max(prev, self.progress));
        },
      });

      return () => {
        logoTrigger.kill();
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
        <div className="flex items-center">
          <span
            key={hoveredClient ?? 'default'}
            className={`font-body text-label font-medium uppercase tracking-[0.14em] text-[var(--color-white)] whitespace-nowrap ${
              hoveredClient ? 'animate-[hover-flicker_0.35s_ease-in-out_forwards]' : ''
            }`.trim()}
          >
            Trusted by {hoveredClient ?? 'visionaries'}
          </span>
        </div>

        {/* Infinite Horizontal Marquee with Left/Right Fade Mask */}
        <div className="grid-12 w-full">
          <div className="col-span-12">
            <div
              className="clients-marquee-viewport relative w-full overflow-hidden"
              style={{
                maskImage:
                  'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)',
              }}
            >
              <div className="clients-marquee-track flex w-max">
                {[0, 1].map((trackIdx) => (
                  <div
                    key={trackIdx}
                    aria-hidden={trackIdx === 1}
                    className="flex shrink-0"
                  >
                    {WORKS_DATA.map((work, idx) => (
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
                        className="client-logo group relative flex flex-col items-center justify-center w-[140px] sm:w-[160px] md:w-[180px] h-20 sm:h-24 md:h-26 px-3 py-3 border-y border-r border-white/15 bg-transparent hover:bg-white/[0.04] transition-colors duration-300 shrink-0 focus-visible:outline-none focus-visible:bg-white/[0.06]"
                      >
                        <span className="absolute top-2.5 right-3 text-[var(--color-white)]/0 group-hover:text-[var(--color-white)]/75 transition-colors duration-300">
                          <DiagonalArrow className="!w-[9px] !h-[9px]" />
                        </span>

                        <div className="flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity duration-300">
                          <ClientLogoReveal
                            src={work.logo}
                            alt={work.title}
                            width={160}
                            height={72}
                            className="object-contain max-h-[34px] sm:max-h-[38px] md:max-h-[44px] w-auto max-w-[120px] sm:max-w-[140px] md:max-w-[155px]"
                            index={idx}
                            progress={logoProgress}
                          />
                        </div>
                      </a>
                    ))}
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
