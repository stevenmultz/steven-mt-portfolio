'use client';

import { useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import dynamic from 'next/dynamic';
import { useAppearanceEffect } from '@/hooks/useAppearanceEffect';
import { SplitWords } from '../ui/SplitWords';
import SectionLabel from '@/components/ui/SectionLabel';
import { SECTION_IDS, STUDIO_NAME } from '@/constants/site';

const HorseSculpture = dynamic(() => import('../3d/HorseSculpture'), { ssr: false });

export default function AboutSection() {
  const containerRef = useRef<HTMLElement>(null);
  const textRef1 = useRef<HTMLParagraphElement>(null);
  const textRef2 = useRef<HTMLParagraphElement>(null);
  const statsTextRef = useRef<HTMLDivElement>(null);
  const sculptureRef = useRef<HTMLDivElement>(null);

  useAppearanceEffect(textRef1);
  useAppearanceEffect(textRef2);
  useAppearanceEffect(sculptureRef, { duration: 1.5, yOffset: 50 });
  // Stats row animation with scramble effect on specific words
  useAppearanceEffect(statsTextRef, { type: 'scramble', targetClass: '.stat-word', stagger: 0.1 });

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
        </div>

        {/* ROW 2 & 3 Wrapper */}
        <div className="section-rows">

          {/* ROW 2: Text Kiri */}
          <div className="grid-12">
            <div className="col-span-12 md:col-span-8 lg:col-span-8 md:col-start-1 lg:col-start-1">
              <p
                ref={textRef1}
                className="font-normal tracking-tight text-ivory text-left w-full max-w-none text-heading-5 leading-snug mb-0"
              >
                <SplitWords>
                  <span className="text-heading-2 font-heading uppercase translate-y-[2px] inline-block mr-2">{STUDIO_NAME}</span> is a Jakarta-Based Digital Studio Founded in 2025. We Oversee Research, Design, Development, and Launch Under One Team, From the First Conversation Through to Delivery, Ensuring Every Stage of the Process Stays Aligned With the Brand's Goals.
                </SplitWords>
              </p>
            </div>
          </div>

          {/* ROW 3: Text Kanan */}
          <div className="grid-12">
            <div className="col-span-12 md:col-span-8 lg:col-span-8 md:col-start-5 lg:col-start-5 flex flex-col justify-start md:justify-end">
              <p
                ref={textRef2}
                className="font-normal tracking-tight text-ivory text-left md:text-right w-full max-w-none text-heading-5 leading-snug mb-0"
              >
                <SplitWords>
                  A Digital Presence Alone Is Not Enough. We Build Brands That Are Noticed, Used, and Trusted Online, Through Design That Reflects Who They Are and Performance That Holds Up Under Real Use.
                </SplitWords>
              </p>
            </div>
          </div>
        </div>

        {/* ROW 4: Horse Sculpture */}
        <div className="grid-12 relative min-h-0 md:min-h-[500px]" style={{ zIndex: 'var(--z-sculpture-bg)' as unknown as number }}>
          
          <div className="col-span-12 md:col-span-6 lg:col-span-6 md:col-start-4 lg:col-start-4 flex flex-col justify-center items-center relative" style={{ zIndex: 'var(--z-sculpture)' as unknown as number }}>
          <div ref={sculptureRef} className="horse-sculpture-wrapper w-full flex justify-center items-center relative" style={{ zIndex: 'var(--z-sculpture)' as unknown as number }}>
              <HorseSculpture />
            </div>
          </div>
        </div>

        {/* ROW 5: Stats */}
        <div className="grid-12">
          <div className="col-span-12 md:col-span-10 lg:col-span-10 md:col-start-2 lg:col-start-2 flex flex-col justify-center items-center">
            <div ref={statsTextRef} className="text-center w-full max-w-[1200px] mx-auto">
              <div className="text-ivory leading-none flex flex-col md:flex-row flex-nowrap justify-center items-center gap-x-6 gap-y-4 px-4 md:px-0 whitespace-nowrap w-full">
                <span className="flex items-center gap-3 self-start md:self-auto">
                  <span className="font-body text-heading-4 lowercase translate-y-[-2px] stat-word">we</span>
                  <span className="font-switzer text-heading-2 uppercase font-bold stat-word">RESEARCH</span>
                </span>
                <span className="flex items-center gap-3 self-center md:self-auto">
                  <span className="font-body text-heading-4 lowercase translate-y-[-2px] stat-word">we</span>
                  <span className="font-switzer text-heading-2 uppercase font-bold stat-word">DESIGN</span>
                </span>
                <span className="flex items-center gap-3 self-end md:self-auto">
                  <span className="font-body text-heading-4 lowercase translate-y-[-2px] stat-word">we</span>
                  <span className="font-switzer text-heading-2 uppercase font-bold stat-word">BUILD</span>
                </span>
              </div>
              <div className="w-full flex justify-center text-center" style={{ marginTop: 'var(--spacing-content-gap)' }}>
                <a 
                  href={SECTION_IDS.CONTACT}
                  onClick={(e) => {
                    e.preventDefault();
                    const target = document.querySelector(SECTION_IDS.CONTACT);
                    if (target) {
                      target.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="btn-link-hover text-label uppercase tracking-widest font-heading text-ivory cursor-pointer pointer-events-auto stat-word inline-block"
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
