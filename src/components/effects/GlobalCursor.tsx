"use client";

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function GlobalCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(true);

  useEffect(() => {
    const checkMobile = () => {
      const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
      setIsMobile(isTouch || window.innerWidth <= 991);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useGSAP(() => {
    if (isMobile) return;

    const cursor = cursorRef.current;
    const dot = dotRef.current;
    if (!cursor || !dot) return;

    // Set initial position out of screen
    gsap.set([cursor, dot], { xPercent: -50, yPercent: -50, x: -100, y: -100 });

    const xTo = gsap.quickTo(cursor, "x", { duration: 0.15, ease: "power3.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.15, ease: "power3.out" });
    const xDotTo = gsap.quickTo(dot, "x", { duration: 0.05, ease: "power3.out" });
    const yDotTo = gsap.quickTo(dot, "y", { duration: 0.05, ease: "power3.out" });

    let isHovering = false;
    let isHidden = false;

    const onMouseMove = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      xDotTo(e.clientX);
      yDotTo(e.clientY);
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive = target.closest('a') || target.closest('button') || target.closest('.btn-link-hover');
      const isProjectCard = target.closest('.sticky-card');

      if (isProjectCard) {
        if (!isHidden) {
          isHidden = true;
          gsap.to([cursor, dot], { opacity: 0, duration: 0.2 });
        }
      } else {
        if (isHidden) {
          isHidden = false;
          gsap.to([cursor, dot], { opacity: 1, duration: 0.2 });
        }

        if (isInteractive) {
          if (!isHovering) {
            isHovering = true;
            gsap.to(cursor, { 
              scale: 2.5, 
              backgroundColor: 'rgba(255,255,255,0.05)', 
              boxShadow: '0 0 10px rgba(255,0,0,0.3), inset 0 0 10px rgba(0,255,255,0.3)',
              borderColor: 'rgba(255,255,255,0.2)',
              duration: 0.3 
            });
            gsap.to(dot, { scale: 0.5, opacity: 0.5, duration: 0.3 });
          }
        } else {
          if (isHovering) {
            isHovering = false;
            gsap.to(cursor, { 
              scale: 1, 
              backgroundColor: 'transparent', 
              boxShadow: '0 0 4px rgba(255,0,0,0.5), inset 0 0 4px rgba(0,255,255,0.5)',
              borderColor: 'rgba(255,255,255,0.6)',
              duration: 0.3 
            });
            gsap.to(dot, { scale: 1, opacity: 1, duration: 0.3 });
          }
        }
      }
    };

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseover", onMouseOver);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
    };
  }, [isMobile]);

  if (isMobile) return null;

  return (
    <>
      <style dangerouslySetInnerHTML={{__html: \
        @media (pointer: fine) {
          * {
            cursor: none !important;
          }
        }
      \}} />
      <div 
        ref={dotRef}
        className="fixed top-0 left-0 w-[4px] h-[4px] bg-white rounded-full pointer-events-none z-[100000]"
        style={{ mixBlendMode: 'difference' }}
      />
      <div 
        ref={cursorRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[99999]"
        style={{ 
          border: '1px solid rgba(255,255,255,0.6)', 
          mixBlendMode: 'difference',
          boxShadow: '0 0 4px rgba(255,0,0,0.5), inset 0 0 4px rgba(0,255,255,0.5)'
        }}
      />
    </>
  );
}
