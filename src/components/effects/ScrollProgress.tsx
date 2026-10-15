'use client';

import React, { useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';

export default function ScrollProgress() {
  const progressRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [percentageText, setPercentageText] = useState('0%');
  const [isHovered, setIsHovered] = useState(false);
  const isDragging = useRef(false);

  useGSAP(
    () => {
      if (!progressRef.current) return;

      const trigger = ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          if (!progressRef.current || isDragging.current) return;
          gsap.set(progressRef.current, { scaleX: self.progress });
          const pct = Math.round(self.progress * 100);
          setPercentageText(`${pct}%`);
        },
      });

      return () => {
        trigger.kill();
      };
    },
    { scope: containerRef, dependencies: [] }
  );

  const handleSeek = (clientX: number) => {
    if (!containerRef.current || !progressRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const clickX = clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, clickX / rect.width));

    gsap.set(progressRef.current, { scaleX: percentage });
    const pct = Math.round(percentage * 100);
    setPercentageText(`${pct}%`);

    const maxScroll = ScrollTrigger.maxScroll(window);
    const targetScroll = percentage * maxScroll;

    const lenis = (
      window as unknown as {
        __lenis?: { scrollTo: (target: number, opts?: { immediate?: boolean }) => void };
      }
    ).__lenis;

    if (lenis) {
      lenis.scrollTo(targetScroll, { immediate: false });
    } else {
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    }
  };

  const onPointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    handleSeek(e.clientX);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (isDragging.current) {
      handleSeek(e.clientX);
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    isDragging.current = false;
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className="scroll-progress-container group relative w-full h-8 flex flex-col justify-center cursor-pointer select-none"
      style={{
        touchAction: 'none',
      }}
      title="Click or drag to navigate"
    >
      {/* Top Label: Progress Percentage & Subtle Hint */}
      <div className="flex items-center justify-between text-[9px] font-switzer font-medium uppercase tracking-widest text-[var(--color-white)]/60 group-hover:text-[var(--color-white)] transition-colors mb-1.5 pointer-events-none">
        <span>NAV</span>
        <span className="font-mono">{percentageText}</span>
      </div>

      {/* Progress Track Bar */}
      <div className="relative w-full h-[2px] group-hover:h-[3px] bg-[var(--color-white)]/20 group-hover:bg-[var(--color-white)]/30 rounded-full transition-all duration-200 overflow-hidden">
        {/* Active Fill Line */}
        <div
          ref={progressRef}
          className="absolute left-0 top-0 w-full h-full bg-[var(--color-white)] origin-left rounded-full"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
    </div>
  );
}
