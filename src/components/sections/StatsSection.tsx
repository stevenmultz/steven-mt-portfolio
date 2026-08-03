"use client";
import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import dynamic from 'next/dynamic';

const HorseSculptureAscii = dynamic(() => import('../3d/HorseSculptureAscii'), { ssr: false });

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

    // Sculpture animation
    gsap.fromTo('.horse-sculpture-wrapper',
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.horse-sculpture-wrapper',
          start: 'top 85%',
          end: 'bottom 15%',
          toggleActions: 'play reverse play reverse'
        }
      }
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="section w-full relative z-20 border-y border-white/5">
      <div className="container mx-auto px-4 flex flex-col justify-center items-center">
        <div className="horse-sculpture-wrapper opacity-0 w-full">
          <HorseSculptureAscii />
        </div>
        <div ref={textRef} className="text-center w-full max-w-[1200px] mx-auto" style={{ marginTop: 'var(--spacing-section-gap)' }}>
          <div className="font-body text-white font-semibold leading-relaxed flex flex-nowrap whitespace-nowrap justify-center items-center gap-x-2 sm:gap-x-4 md:gap-x-6" style={{ fontSize: 'clamp(0.85rem, 3.5vw, var(--text-heading-3))' }}>
            <span className="text-center">[5] Projects</span>
            <span className="text-white/20">*</span>
            <span className="text-center">[2] Countries</span>
            <span className="text-white/20">*</span>
            <span className="text-center">[5] Services</span>
          </div>
        </div>
      </div>
    </section>
  );
}
