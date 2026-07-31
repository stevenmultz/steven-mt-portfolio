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
  const ticksRef = useRef<(HTMLDivElement | null)[]>([]);
  const [isHovered, setIsHovered] = useState(false);
  const isDragging = useRef(false);
  const [isDraggingState, setIsDraggingState] = useState(false); // For reactivity on styles

  const updateTicks = (progress: number) => {
    ticksRef.current.forEach((el, idx) => {
      if (el) {
        const percentage = idx * 2;
        const isMajor = percentage % 10 === 0;
        if (progress * 100 >= percentage) {
          el.style.backgroundColor = isMajor ? 'rgba(255, 255, 255, 1)' : 'rgba(255, 255, 255, 0.8)';
        } else {
          el.style.backgroundColor = isMajor ? 'rgba(255, 255, 255, 0.3)' : 'rgba(255, 255, 255, 0.1)';
        }
      }
    });
  };

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max", 
      onUpdate: (self) => {
        if (!progressRef.current || isDragging.current) return;
        // Use quick setter for high performance
        gsap.set(progressRef.current, { scaleX: self.progress });
        updateTicks(self.progress);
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
    updateTicks(percentage);
    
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
      {/* Ruler Ticks with Numbers */}
      <div style={{
        position: 'absolute',
        bottom: '8px',
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none'
      }}>
        {[...Array(51)].map((_, index) => {
          const percentage = index * 2; // 0, 2, 4 ... 100
          const isMajor = percentage % 10 === 0;
          
          return (
            <div 
              key={percentage}
              ref={(el) => {
                ticksRef.current[index] = el;
              }}
              style={{
                position: 'absolute',
                left: `${percentage}%`,
                bottom: 0,
                width: '1px',
                height: isMajor ? '5px' : '2px',
                backgroundColor: isMajor ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.1)',
                transform: 'translateX(-50%)',
                transition: 'background-color 0.2s ease-in-out'
              }}
            >
            </div>
          );
        })}
      </div>

      {/* Track Background */}
      <div style={{
        position: 'absolute',
        left: 0,
        bottom: '7px',
        width: '100%',
        height: active ? '2px' : '1px',
        backgroundColor: 'rgba(255,255,255,0.1)',
        transition: 'height 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
        overflow: 'hidden'
      }}>
        {/* Progress Fill */}
        <div 
          ref={progressRef}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundColor: '#ffffff',
            transformOrigin: 'left center',
            transform: 'scaleX(0)',
            boxShadow: active ? '0 0 10px rgba(255,255,255,0.6)' : 'none',
            transition: 'box-shadow 0.3s ease'
          }}
        />
      </div>
    </div>
  );
}
