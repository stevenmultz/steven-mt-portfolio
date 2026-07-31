"use client";
import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function StatsSection() {
  const containerRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Scroll trigger effect (scrub)
    gsap.fromTo(textRef.current,
      { opacity: 0.1, filter: 'blur(10px)', y: 60, scale: 0.9 },
      { 
        opacity: 1, 
        filter: 'blur(0px)',
        y: 0, 
        scale: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          end: 'center center',
          scrub: 1
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="w-full relative z-20 bg-transparent border-y border-white/5" style={{ paddingTop: '30vh', paddingBottom: '30vh', marginTop: '10vh', marginBottom: '15vh' }}>
      <div className="container mx-auto px-4 flex justify-center items-center">
        <div ref={textRef} className="text-center w-full max-w-[1200px] mx-auto">
          <div className="font-heading text-white tracking-widest uppercase font-semibold leading-relaxed flex flex-wrap justify-center items-center gap-x-3 md:gap-x-6 gap-y-4" style={{ fontSize: 'var(--text-heading-3)' }}>
            <span className="text-center">5 Projects</span>
            <span className="text-white/20 hidden md:inline-block">*</span>
            <span className="text-center">2 Countries</span>
            <span className="text-white/20 hidden md:inline-block">*</span>
            <span className="text-center">5+ Tech Stacks</span>
          </div>
        </div>
      </div>
    </section>
  );
}
