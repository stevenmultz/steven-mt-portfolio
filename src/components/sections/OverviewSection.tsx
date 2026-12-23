'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap';
import { EASE } from '@/lib/animation';
import { SECTION_IDS } from '@/constants/site';

function renderWordSpans(text: string, extraClassName = '') {
  return text.split(' ').map((word, idx, arr) => (
    <span key={`${word}-${idx}`}>
      <span className={`overview-word inline-block ${extraClassName}`.trim()}>
        {word}
      </span>
      {idx < arr.length - 1 ? ' ' : ''}
    </span>
  ));
}

export default function OverviewSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const words = gsap.utils.toArray('.overview-word') as HTMLElement[];
      if (words.length === 0) return;

      if (prefersReducedMotion) {
        gsap.set(words, { opacity: 1, y: 0 });
        return;
      }

      gsap.set(words, { opacity: 0.14, y: 8 });

      const tween = gsap.to(words, {
        opacity: 1,
        y: 0,
        ease: EASE.NONE,
        stagger: 0.06,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          end: 'center 52%',
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id={SECTION_IDS.ABOUT}
      className="pb-[var(--section-spacing-y)] pt-0 overflow-x-clip bg-transparent w-full relative z-20 flex flex-col justify-center"
    >
      <div className="container relative py-6 md:py-8 text-[var(--color-white)] flex justify-center">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-[var(--layout-padding-x)] font-tech text-label leading-none text-[var(--color-white)]/55 select-none"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-[var(--layout-padding-x)] font-tech text-label leading-none text-[var(--color-white)]/55 select-none"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-[var(--layout-padding-x)] font-tech text-label leading-none text-[var(--color-white)]/55 select-none"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-[var(--layout-padding-x)] font-tech text-label leading-none text-[var(--color-white)]/55 select-none"
        >
          +
        </span>

        <p className="font-heading font-normal text-heading-3 uppercase tracking-tight text-[var(--color-silver)]/70 leading-[1.42] text-center m-0 max-w-[58ch]">
          {renderWordSpans('Founded and led by')}{' '}
          {renderWordSpans('Steven Mulya Tjendratama', 'text-[#FFFFFF] font-medium')}
          {renderWordSpans(', a full-stack engineer based in Jakarta. We handle')}{' '}
          {renderWordSpans('design,', 'text-[#FFFFFF] font-medium')}{' '}
          {renderWordSpans('development,', 'text-[#FFFFFF] font-medium')}{' '}
          {renderWordSpans('and')}{' '}
          {renderWordSpans('deployment,', 'text-[#FFFFFF] font-medium')}{' '}
          {renderWordSpans('bringing together the right designers and developers for each project.')}
        </p>
      </div>
    </section>
  );
}
