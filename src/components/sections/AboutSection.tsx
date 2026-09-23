'use client';

import { useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import dynamic from 'next/dynamic';
import { useAppearanceEffect } from '@/hooks/useAppearanceEffect';
import { SplitWords } from '../ui/SplitWords';
import SectionLabel from '@/components/ui/SectionLabel';


const HorseSculptureAscii = dynamic(() => import('../3d/HorseSculptureAscii'), { ssr: false });

export default function AboutSection() {
  const containerRef = useRef<HTMLElement>(null);
  const textRef1 = useRef<HTMLParagraphElement>(null);
  const textRef2 = useRef<HTMLParagraphElement>(null);
  const statsTextRef = useRef<HTMLDivElement>(null);

  useAppearanceEffect(textRef1);
  useAppearanceEffect(textRef2);
  // Stats row has no .split-word spans — animate the container itself with fade
  useAppearanceEffect(statsTextRef, { type: 'fade', targetClass: undefined });

  return (
    <section
      id="about"
      ref={containerRef}
      className="section-spacing w-full relative z-20 flex flex-col justify-center"
    >
      <div className="container section-rows">

        {/* ROW 1: Section Header */}
        <div className="grid-12">
          <div className="col-span-12 md:col-span-4 lg:col-span-4 flex flex-col items-start">
            <SectionLabel code="MT001" label="ABOUT" />
          </div>
            <div className="hidden md:flex md:col-span-4 lg:col-span-4 items-center text-ivory text-label leading-none uppercase tracking-[0.15em] font-switzer">
              reading time &lt; 1 min
            </div>
        </div>

        {/* ROW 2 & 3 Wrapper */}
        <div className="section-rows">

          {/* ROW 2: Text Kiri */}
          <div className="grid-12">
            <div className="col-span-12 md:col-span-8 lg:col-span-8 md:col-start-1 lg:col-start-1">
              <p
                ref={textRef1}
                className="font-normal tracking-tight text-ivory text-left w-full max-w-none text-body-main leading-relaxed mb-0 items-baseline"
              >
                <SplitWords>
                  <span className="text-[1.2em] font-heading uppercase translate-y-[2px] inline-block">MULA</span> is a Jakarta-based studio crafting digital experiences{' '}
                  <span className="text-[1.2em] font-heading uppercase translate-y-[2px] inline-block">full-cycle</span>, from research and design to development and launch, for brands who want to be seen, not just online.
                </SplitWords>
              </p>
            </div>
          </div>

          {/* ROW 3: Text Kanan */}
          <div className="grid-12">
            <div className="col-span-12 md:col-span-8 lg:col-span-8 md:col-start-5 lg:col-start-5 flex flex-col justify-start md:justify-end">
              <p
                ref={textRef2}
                className="font-normal tracking-tight text-ivory text-left md:text-right w-full max-w-none text-body-main leading-relaxed mb-0 items-baseline"
              >
                <SplitWords>
                  Every project we build rests on three things:{' '}
                  <span className="text-[1.2em] font-heading uppercase translate-y-[2px] inline-block">visuals</span> that feel like the brand,{' '}
                  <span className="text-[1.2em] font-heading uppercase translate-y-[2px] inline-block">performance</span> that holds up in the real world, and{' '}
                  <span className="text-[1.2em] font-heading uppercase translate-y-[2px] inline-block">usability</span> that never gets in the way.
                </SplitWords>
              </p>
            </div>
          </div>
        </div>

        {/* ROW 4: Horse Sculpture (hidden on mobile - guard is inside HorseSculptureAscii) */}
        <div className="grid-12 relative min-h-0 md:min-h-[500px]" style={{ zIndex: 10 }}>
          
          <div className="col-span-12 md:col-span-6 lg:col-span-6 md:col-start-4 lg:col-start-4 flex flex-col justify-center items-center relative" style={{ zIndex: 50 }}>
          <div className="horse-sculpture-wrapper opacity-100 w-full flex justify-center items-center relative" style={{ zIndex: 50 }}>
              <HorseSculptureAscii />
            </div>
          </div>
        </div>

        {/* ROW 5: Stats */}
        <div className="grid-12">
          <div className="col-span-12 md:col-span-10 lg:col-span-10 md:col-start-2 lg:col-start-2 flex flex-col justify-center items-center">
            <div ref={statsTextRef} className="text-center w-full max-w-[1200px] mx-auto">
              <div className="font-serif text-ivory uppercase lining-nums font-normal leading-none flex flex-col md:flex-row flex-nowrap justify-center items-center gap-x-6 gap-y-4 text-body-main md:text-heading-2 px-4 md:px-0 whitespace-nowrap">
                <span className="text-center">we <em className="italic lowercase font-light tracking-wide text-[1.4em] md:text-[inherit]">Listen</em></span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="hidden md:block opacity-100 mx-2 text-ivory/80">
                  <path d="M12 6v12" /><path d="M17.196 9 6.804 15" /><path d="m6.804 9 10.392 6" />
                </svg>
                <span className="text-center">we <em className="italic lowercase font-light tracking-wide text-[1.4em] md:text-[inherit]">Understand</em></span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="hidden md:block opacity-100 mx-2 text-ivory/80">
                  <path d="M12 6v12" /><path d="M17.196 9 6.804 15" /><path d="m6.804 9 10.392 6" />
                </svg>
                <span className="text-center">we <em className="italic lowercase font-light tracking-wide text-[1.4em] md:text-[inherit]">Build</em></span>
              </div>
              <div className="mt-8 md:mt-12 w-full flex justify-center text-center">
                <a 
                  href="#contact" 
                  className="btn-link-hover text-label uppercase tracking-widest font-heading opacity-100 text-ivory cursor-pointer pointer-events-auto"
                >
                  Start the conversation
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
