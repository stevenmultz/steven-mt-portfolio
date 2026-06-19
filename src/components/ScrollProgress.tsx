"use client";

import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ScrollProgress() {
  const manRef = useRef<HTMLDivElement>(null);
  const [isScrolling, setIsScrolling] = useState(false);
  const [scrollDirection, setScrollDirection] = useState(1);
  const scrollTimeout = useRef<NodeJS.Timeout | null>(null);

  useGSAP(() => {
    ScrollTrigger.create({
      trigger: document.documentElement,
      start: "top top",
      end: "max", 
      onUpdate: (self) => {
        // Move the man horizontally across a 80px track (container is 120px)
        gsap.to(manRef.current, { x: self.progress * 80, duration: 0.1, ease: 'none', overwrite: 'auto' });

        setScrollDirection(self.direction);
        setIsScrolling(true);
        if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
        scrollTimeout.current = setTimeout(() => {
          setIsScrolling(false);
        }, 150);
      }
    });
  }, []);

  return (
    <div 
      className="scroll-progress-nav"
      style={{ 
        position: 'fixed', 
        bottom: '2rem',
        left: '4vw',
        width: '120px', 
        height: '40px', 
        display: 'flex',
        alignItems: 'center',
        cursor: 'pointer',
        borderBottom: '1px solid rgba(255,255,255,0.2)',
        zIndex: 50
      }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      title="Scroll to top"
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
        }}
      >
        <div 
          className={isScrolling ? 'running-anim' : ''}
          style={{
            transform: `scaleX(${-scrollDirection})`,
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
