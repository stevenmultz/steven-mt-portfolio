"use client";

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Draggable } from 'gsap/Draggable';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, Draggable);
}

export default function ScrollProgress() {
  const manRef = useRef<HTMLDivElement>(null);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);

  useGSAP(() => {
    let isDragging = false;

    Draggable.create(manRef.current, {
      type: "x",
      bounds: { minX: 0, maxX: 80 },
      onPress: () => {
        isDragging = true;
      },
      onRelease: () => {
        isDragging = false;
      },
      onDrag: function() {
        const progress = this.x / 80;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        window.scrollTo({ top: progress * maxScroll, behavior: 'instant' });
      }
    });

    ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "max", 
      onUpdate: (self) => {
        if (!manRef.current) return;
        if (!isDragging) {
          gsap.to(manRef.current, { x: self.progress * 80, duration: 0.1, ease: 'none', overwrite: 'auto' });
        }
        
        // Update DOM classes directly instead of React state
        const iconDiv = manRef.current.querySelector('.running-anim-target') as HTMLDivElement;
        if (iconDiv) {
          iconDiv.style.transform = `scaleX(${self.direction})`;
          iconDiv.classList.add('running-anim');
        }

        if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
        scrollTimeout.current = setTimeout(() => {
          if (iconDiv) iconDiv.classList.remove('running-anim');
        }, 150);
      }
    });
  }, []);

  return (
    <div 
      className="scroll-progress-nav"
      style={{ 
        position: 'relative',
        width: '120px', 
        height: '40px', 
        display: 'flex',
        alignItems: 'center',
        borderBottom: '1px solid rgba(255,255,255,0.2)'
      }}
      title="Drag to scroll"
    >
      <style>{`
        .running-anim svg {
          animation: walk-cycle 0.5s infinite ease-in-out;
        }
        @keyframes walk-cycle {
          0% { transform: translateY(0px) rotate(0deg); }
          25% { transform: translateY(-2.5px) rotate(6deg); }
          50% { transform: translateY(0px) rotate(0deg); }
          75% { transform: translateY(-2.5px) rotate(-4deg); }
          100% { transform: translateY(0px) rotate(0deg); }
        }
      `}</style>

      <div 
        ref={manRef}
        style={{
          position: 'absolute',
          left: 0,
          bottom: '0', 
          width: '24px',
          height: '24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'inherit',
          cursor: 'grab',
          touchAction: 'none' // Important for draggable
        }}
      >
        <div 
          className="running-anim-target"
          style={{
            transition: 'transform 0.2s ease',
            display: 'flex'
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style={{ transformOrigin: 'center bottom' }}>
            <path d="M13.5 5.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM9.8 8.9L7 23h2.1l1.8-8 2.1 2v6h2v-7.5l-2.1-2 .6-3C14.8 12 16.8 13 19 13v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1L6 8.3V13h2V9.6l1.8-.7"/>
          </svg>
        </div>
      </div>
    </div>
  );
}
