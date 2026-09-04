'use client';

import { useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';

export default function ScrollProgress() {
  const progressRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  useGSAP(() => {
    // Hide by default at home/top
    gsap.set(containerRef.current, { opacity: 0, y: 10 });
    let isVisible = false;

    const trigger = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        if (!progressRef.current || isDragging.current) return;
        gsap.set(progressRef.current, { scaleX: self.progress });

        if (numberRef.current) {
          gsap.set(numberRef.current, { left: `${self.progress * 100}%`, xPercent: -50 });
          numberRef.current.innerText = Math.round(self.progress * 100).toString().padStart(3, '0');
        }

        const shouldBeVisible = self.progress > 0.01 && self.progress < 0.99;
        
        if (shouldBeVisible !== isVisible) {
          isVisible = shouldBeVisible;
          if (isVisible) {
            gsap.to(containerRef.current, { opacity: 1, y: 0, duration: 0.3, overwrite: 'auto' });
          } else {
            gsap.to(containerRef.current, { opacity: 0, y: 10, duration: 0.3, overwrite: 'auto' });
          }
        }
      },
    });

    // ResizeObserver with debounce to prevent ScrollTrigger.refresh() spam
    let resizeTimeout: ReturnType<typeof setTimeout>;
    const resizeObserver = new ResizeObserver(() => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 250);
    });

    if (document.documentElement) {
      resizeObserver.observe(document.documentElement);
    }

    return () => {
      trigger.kill();
      clearTimeout(resizeTimeout);
      resizeObserver.disconnect();
    };
  }, { scope: containerRef, dependencies: [] });

  const handleSeek = (clientX: number) => {
    if (!containerRef.current || !progressRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const clickX = clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, clickX / rect.width));

    gsap.set(progressRef.current, { scaleX: percentage });
    if (numberRef.current) {
      gsap.set(numberRef.current, { left: `${percentage * 100}%`, xPercent: -50 });
      numberRef.current.innerText = Math.round(percentage * 100).toString().padStart(3, '0');
    }

    const maxScroll = ScrollTrigger.maxScroll(window);
    window.scrollTo({ top: percentage * maxScroll, behavior: 'auto' });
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
    <>
      <div
        className="scroll-progress-container relative w-full h-6 flex items-center z-50 mix-blend-difference"
        ref={containerRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        style={{
          cursor: 'pointer',
          touchAction: 'pan-y',
        }}
      >
        {/* Floating Measurement Number */}
        <div
          ref={numberRef}
          className="font-heading tracking-widest text-white opacity-80 absolute bottom-3 pointer-events-none text-[10px]"
          style={{
            left: 0,
            transform: 'translateX(-50%)',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          000
        </div>

        {/* Track Background Line */}
        <div className="absolute left-0 bottom-1 w-full h-[1px] bg-white/10" />

        {/* Progress Fill Line */}
        <div
          ref={progressRef}
          className="absolute left-0 bottom-1 w-full h-[1px] bg-white origin-left"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
    </>
  );
}
