'use client';

import { useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import dynamic from 'next/dynamic';
import { useAppearanceEffect } from '@/hooks/useAppearanceEffect';
import { SplitWords } from '../ui/SplitWords';
import SectionLabel from '@/components/ui/SectionLabel';
import { COLORS } from '@/constants/colors';

const HorseSculptureAscii = dynamic(() => import('../3d/HorseSculptureAscii'), { ssr: false });

export default function AboutSection() {
  const containerRef = useRef<HTMLElement>(null);
  const textRef1 = useRef<HTMLParagraphElement>(null);
  const textRef2 = useRef<HTMLParagraphElement>(null);
  const statsTextRef = useRef<HTMLDivElement>(null);

  useAppearanceEffect(textRef1);
  useAppearanceEffect(textRef2);
  useAppearanceEffect(statsTextRef);

  useGSAP(() => {
    // Horse sculpture fade in
    gsap.fromTo(
      '.horse-sculpture-wrapper',
      { opacity: 0 },
      {
        opacity: 1,
        duration: 1.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.horse-sculpture-wrapper',
          start: 'top 95%',
          toggleActions: 'play none none none',
        },
      }
    );
  }, { scope: containerRef });

  return (
    <section
      id="about"
      ref={containerRef}
      className="section-spacing w-full relative z-20 flex flex-col justify-center"
    >
      <div className="container section-rows">

        {/* ROW 1: Section Header */}
        <div className="grid-12">
          <div className="col-span-12 md:col-span-5 lg:col-span-5 flex flex-col items-start">
            <SectionLabel code="MT001" label="ABOUT" />
          </div>
        </div>

        {/* ROW 2 & 3 Wrapper */}
        <div className="section-rows">

          {/* ROW 2: Text Kiri */}
          <div className="grid-12">
            <div className="col-span-12 md:col-span-7 lg:col-span-7 md:col-start-1 lg:col-start-1">
              <p
                ref={textRef1}
                className="font-normal tracking-tight text-white text-left w-full max-w-none text-body-main leading-relaxed mb-0"
              >
                <SplitWords>
                  &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Mulatama is an independent web development studio running the full <span className="italic font-medium" style={{ color: COLORS.ASCII_BRIGHT }}>software development life cycle</span>, from planning and analytics to development and deployment. We build portfolio sites, company profiles, and e-commerce stores, and when a project needs it, we work with trusted UI/UX designers, copywriters, and market researchers to get it right.
                </SplitWords>
              </p>
            </div>
          </div>

          {/* ROW 3: Text Kanan */}
          <div className="grid-12">
            <div className="col-span-12 md:col-span-7 lg:col-span-7 md:col-start-6 lg:col-start-6 flex flex-col justify-start md:justify-end">
              <p
                ref={textRef2}
                className="font-normal tracking-tight text-white text-right md:text-right w-full max-w-none text-body-main leading-relaxed mb-0"
              >
                <SplitWords>
                  We build websites that are visually strong, comfortable to use, and genuinely useful. Each one comes with analytics and basic SEO built in, so you can measure, monitor, and understand how your customers actually behave, whether it&apos;s a personal portfolio or a full online store.
                </SplitWords>
              </p>
            </div>
          </div>
        </div>

        {/* ROW 4: Horse Sculpture (hidden on mobile — guard is inside HorseSculptureAscii) */}
        <div className="grid-12 relative min-h-[500px]" style={{ zIndex: 10 }}>
          
          <div className="col-span-12 md:col-span-6 lg:col-span-6 md:col-start-4 lg:col-start-4 flex flex-col justify-center items-center relative" style={{ zIndex: 50 }}>
            <div className="horse-sculpture-wrapper opacity-0 w-full flex justify-center items-center relative" style={{ zIndex: 50 }}>
              <HorseSculptureAscii />
            </div>
          </div>
        </div>

        {/* ROW 5: Stats */}
        <div className="grid-12">
          <div className="col-span-12 md:col-span-10 lg:col-span-10 md:col-start-2 lg:col-start-2 flex flex-col justify-center items-center">
            <div ref={statsTextRef} className="text-center w-full max-w-[1200px] mx-auto">
              <div className="font-serif text-white lining-nums font-normal leading-none flex flex-row flex-nowrap whitespace-nowrap justify-center items-center gap-x-3 md:gap-x-8 text-body-main md:text-heading-2 px-4 md:px-0">
                <span className="text-center flex items-center">005 Projects</span>
                <span className="opacity-30 text-[8px] md:hidden">●</span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="hidden md:block opacity-100 mx-2 text-white/80">
                  <path d="M12 6v12" /><path d="M17.196 9 6.804 15" /><path d="m6.804 9 10.392 6" />
                </svg>
                <span className="text-center flex items-center">002 Countries</span>
                <span className="opacity-30 text-[8px] md:hidden">●</span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="hidden md:block opacity-100 mx-2 text-white/80">
                  <path d="M12 6v12" /><path d="M17.196 9 6.804 15" /><path d="m6.804 9 10.392 6" />
                </svg>
                <span className="text-center flex items-center">005 Services</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
