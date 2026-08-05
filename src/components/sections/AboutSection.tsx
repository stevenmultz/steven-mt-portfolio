"use client";
import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import AnimatedText from '../ui/AnimatedText';
import dynamic from 'next/dynamic';

const HorseSculptureAscii = dynamic(() => import('../3d/HorseSculptureAscii'), { ssr: false });

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const SplitWords = ({ children }: { children: React.ReactNode }) => {
  return React.Children.map(children, (child, index) => {
    if (typeof child === 'string') {
      const tokens = child.split(/(\s+)/);
      return tokens.map((token, i) => {
        if (token.trim() === '') return token;
        return <span key={`${index}-${i}`} className="scrub-word opacity-20 inline-block">{token}</span>;
      });
    }
    if (React.isValidElement(child)) {
      return <span key={index} className="scrub-word opacity-20 inline-block">{child}</span>;
    }
    return child;
  });
};

export default function AboutSection() {
  const containerRef = useRef<HTMLElement>(null);
  const textRef1 = useRef<HTMLParagraphElement>(null);
  const textRef2 = useRef<HTMLParagraphElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const statsTextRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // 1. Initial fade up for the whole section container
    gsap.fromTo(containerRef.current,
      { y: 40, opacity: 0, filter: 'blur(10px)' },
      {
        y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.2, ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Header animation
    gsap.fromTo('.works-label-anim', 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: containerRef.current, start: 'top 85%' } }
    );

    // 2. Scrub animation for words (dark to light)
    const words = containerRef.current?.querySelectorAll('.scrub-word');
    if (words && words.length > 0) {
      gsap.to(words, {
        opacity: 1,
        stagger: 0.02,
        ease: 'none',
        scrollTrigger: {
          trigger: textContainerRef.current,
          start: 'top 70%', 
          end: 'bottom 60%', // Finishes much faster, purely based on the text block's height
          scrub: true,
        }
      });
    }

    // Sculpture animation
    gsap.fromTo('.horse-sculpture-wrapper',
      { opacity: 0 },
      { opacity: 1, duration: 1.2, ease: 'power2.out',
        scrollTrigger: {
          trigger: '.horse-sculpture-wrapper',
          start: 'top 85%',
          end: 'bottom 15%',
          toggleActions: 'play reverse play reverse'
        }
      }
    );

    // Scroll trigger effect for stats text
    gsap.fromTo(statsTextRef.current,
      { opacity: 0.1, filter: 'blur(10px)', y: 60, scale: 0.9 },
      { 
        opacity: 1, filter: 'blur(0px)', y: 0, scale: 1, duration: 0.6, ease: 'power2.out',
        scrollTrigger: {
          trigger: statsTextRef.current,
          start: 'top 95%',
          toggleActions: 'play reverse play reverse'
        }
      }
    );
  }, { scope: containerRef });

  // Extracted SplitWords to outer scope

  return (
    <section 
      id="about" 
      ref={containerRef} 
      className="section w-full relative z-20 flex flex-col justify-center"
    >
      <div className="container w-full max-w-[1600px] mx-auto px-4 md:px-8 flex flex-col items-start overflow-hidden">
        {/* Section Header */}
        <div className="w-full mb-section-gap">
          <div className="section-header-top works-label-anim about-title mb-[clamp(0.5rem,2vw,1rem)] opacity-0 overflow-hidden">
            <AnimatedText text="About" as="span" className="section-header-label type-label" splitType="chars" colorfulAppearance={true} duration={0.8} stagger={0.02} delay={0} />
          </div>
          <h2 className="hs-intro-title works-title-anim about-title mb-[clamp(1.5rem,5vw,4rem)] text-white overflow-hidden">
            <AnimatedText text="Where the Journey Begins" as="span" splitType="chars" colorfulAppearance={true} duration={0.8} stagger={0.02} delay={0.2} />
          </h2>
        </div>

        {/* Text Content */}
        <div 
          ref={textContainerRef}
          className="flex flex-col flex-1 w-full"
          style={{ gap: '2vh' }}
        >
          <div className="flex w-full justify-start">
            <p 
              ref={textRef1}
              className={`font-normal leading-[1.1] tracking-tight text-white text-left md:pr-[2%] w-full type-body`}
            >
              <SplitWords>
                Every journey starts small — a first step that often goes unnoticed, yet quietly holds the shape of everything that follows. No beginning is too small to matter; it only needs to be taken. That's where Mulatama begins.
              </SplitWords>
            </p>
          </div>
          
          <div className="flex w-full justify-end">
            <p 
              ref={textRef2}
              className={`font-normal leading-[1.1] tracking-tight text-white text-right md:pl-[2%] w-full type-body`}
            >
              <SplitWords>
                <i className="font-serif italic text-white/70">Mula</i> means the beginning. <i className="font-serif italic text-white/70">Tama</i>, from utama, means first, foremost. Together: a first step, taken with care — and every step since, a steady walk of growing, learning, and going further than before.
              </SplitWords>
            </p>
          </div>
        </div>

        {/* Horse Sculpture & Stats */}
        <div className="w-full border-t border-white/5 mt-16 md:mt-32 pt-16 flex flex-col justify-center items-center">
          <div className="horse-sculpture-wrapper opacity-0 w-full -mt-4 md:-mt-10">
            <HorseSculptureAscii />
          </div>
          <div ref={statsTextRef} className="text-center w-full max-w-[1200px] mx-auto" style={{ marginTop: 'calc(var(--spacing-section-gap) + 4rem)' }}>
            <div className="font-[family-name:var(--font-heading)] text-white font-normal leading-tight flex flex-col md:flex-row flex-nowrap whitespace-nowrap justify-center items-center gap-y-6 md:gap-y-0 gap-x-2 sm:gap-x-4 md:gap-x-6 text-[length:var(--text-heading-2)] md:text-[clamp(0.85rem,3.5vw,var(--text-heading-3))] px-4 md:px-0">
              <span className="text-center">5 Projects</span>
              <span className="text-white/20 hidden md:inline">*</span>
              <span className="text-center">2 Countries</span>
              <span className="text-white/20 hidden md:inline">*</span>
              <span className="text-center">5 Services</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
