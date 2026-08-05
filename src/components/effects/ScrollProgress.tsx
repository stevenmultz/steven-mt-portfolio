"use client";

import { useRef, useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ScrollProgress() {
  const progressRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const bottomArrowRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const isDragging = useRef(false);
  const [isDraggingState, setIsDraggingState] = useState(false); // For reactivity on styles

  // No need for updateTicks, we use clipPath for the dash track

  useEffect(() => {
    // Sembunyikan secara default saat di home/top
    gsap.set(containerRef.current, { opacity: 0 });

    // Animasi garis naik ke atas
    gsap.fromTo('.arrow-up-fill-line',
      { y: 15 },
      { y: -40, duration: 1.5, ease: 'power2.inOut', repeat: -1 }
    );

    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max", 
      onUpdate: (self) => {
        if (!progressRef.current || isDragging.current) return;
        // Gunakan scaleX untuk garis tipis solid
        gsap.set(progressRef.current, { scaleX: self.progress });

        // Stage Logic
        if (self.progress <= 0.01) { 
          // Stage 1: Hero (Top)
          gsap.to(containerRef.current, { opacity: 0, y: 10, duration: 0.3, overwrite: 'auto' });
          if (bottomArrowRef.current) gsap.to(bottomArrowRef.current, { opacity: 0, y: 20, duration: 0.3, pointerEvents: 'none', overwrite: 'auto' });
        } else if (self.progress >= 0.99) { 
          // Stage 3: Bottom
          gsap.to(containerRef.current, { opacity: 0, y: 10, duration: 0.3, overwrite: 'auto' });
          if (bottomArrowRef.current) gsap.to(bottomArrowRef.current, { opacity: 1, y: 0, duration: 0.3, pointerEvents: 'auto', overwrite: 'auto' });
        } else { 
          // Stage 2: Middle (Scrolling)
          gsap.to(containerRef.current, { opacity: 1, y: 0, duration: 0.3, overwrite: 'auto' });
          if (bottomArrowRef.current) gsap.to(bottomArrowRef.current, { opacity: 0, y: 20, duration: 0.3, pointerEvents: 'none', overwrite: 'auto' });
        }
      }
    });

    // Handle dynamic height changes from Lazy Loading
    const resizeObserver = new ResizeObserver(() => {
      ScrollTrigger.refresh();
    });
    
    if (document.documentElement) {
      resizeObserver.observe(document.documentElement);
    }

    return () => {
      trigger.kill();
      resizeObserver.disconnect();
    };
  }, []);

  const handleSeek = (clientX: number) => {
    if (!containerRef.current || !progressRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const clickX = clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, clickX / rect.width));
    
    // Visually update immediately for responsiveness
    gsap.set(progressRef.current, { scaleX: percentage });
    
    const maxScroll = ScrollTrigger.maxScroll(window);
    window.scrollTo({ top: percentage * maxScroll, behavior: 'auto' });
  };

  const onPointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    setIsDraggingState(true);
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
    setIsDraggingState(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const active = isHovered || isDraggingState;

  return (
    <>
      <div 
        className="scroll-progress-container"
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      style={{ 
        position: 'relative',
        width: '100%', 
        height: '20px', 
        display: 'flex',
        alignItems: 'center',
        cursor: active ? 'grabbing' : 'pointer',
        touchAction: 'none',
        mixBlendMode: 'difference',
        zIndex: 50
      }}
      title="Drag or click to scroll"
    >
      {/* Track Background */}
      <div style={{
        position: 'absolute',
        left: 0,
        bottom: '8px',
        width: '100%',
        height: '1px',
        backgroundColor: 'rgba(255,255,255,0.1)'
      }}></div>

      {/* Progress Fill */}
      <div 
        ref={progressRef}
        style={{
          position: 'absolute',
          left: 0,
          bottom: '8px',
          width: '100%',
          height: '1px',
          backgroundColor: '#ffffff',
          transformOrigin: 'left center',
          transform: 'scaleX(0)',
          boxShadow: active ? '0 0 5px rgba(255,255,255,0.8)' : 'none',
          transition: 'box-shadow 0.3s ease'
        }}
      />
    </div>

      {/* Stage 3: Upward Scroll Indicator */}
      <div 
        ref={bottomArrowRef}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="flex flex-col items-center hover:opacity-70 transition-opacity"
        style={{
          position: 'fixed',
          bottom: '8vh',
          left: '50%',
          transform: 'translateX(-50%) translateY(20px)',
          opacity: 0,
          zIndex: 60,
          pointerEvents: 'none',
          cursor: 'pointer'
        }}
      >
        <div className="w-[1px] h-[40px] bg-white/20 relative overflow-hidden">
          {/* Garis putih kecil yang naik ke atas secara berulang */}
          <div className="arrow-up-fill-line absolute bottom-0 left-0 w-full h-[15px] bg-white" />
        </div>
      </div>

    </>
  );
}
