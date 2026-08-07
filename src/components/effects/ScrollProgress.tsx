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
  const [isHovered, setIsHovered] = useState(false);
  const isDragging = useRef(false);
  const [isDraggingState, setIsDraggingState] = useState(false); // For reactivity on styles

  // No need for updateTicks, we use clipPath for the dash track

  useEffect(() => {
    // Sembunyikan secara default saat di home/top
    gsap.set(containerRef.current, { opacity: 0 });

    // Animasi garis naik ke atas dihapus

    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max", 
      onUpdate: (self) => {
        if (!progressRef.current || isDragging.current) return;
        // Gunakan scaleX untuk garis tipis solid
        gsap.set(progressRef.current, { scaleX: self.progress });

        // Stage Logic
        if (self.progress <= 0.01 || self.progress >= 0.99) { 
          // Sembunyikan saat di paling atas atau paling bawah
          gsap.to(containerRef.current, { opacity: 0, y: 10, duration: 0.3, overwrite: 'auto' });
        } else { 
          // Tampilkan saat sedang scroll di tengah-tengah
          gsap.to(containerRef.current, { opacity: 1, y: 0, duration: 0.3, overwrite: 'auto' });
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



    </>
  );
}

