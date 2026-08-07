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

    // Scroll trigger effect for stats text (Blur In Fade In)
    gsap.fromTo(statsTextRef.current,
      { opacity: 0, filter: 'blur(20px)' },
      { 
        opacity: 1, filter: 'blur(0px)', duration: 1.2, ease: 'power2.out',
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
      className="section-spacing overflow-x-hidden w-full relative z-20 flex flex-col justify-center"
    >
      <div className="container w-full max-w-[1600px] mx-auto px-4 md:px-8 flex flex-col items-start gap-[var(--spacing-content-gap)] overflow-hidden">
        
        {/* ROW 1: Section Header */}
        <div className="grid-12">
          <div className="col-span-12 md:col-span-5 lg:col-span-5 flex flex-col items-start">
            <div className="section-header-top works-label-anim opacity-0 overflow-hidden">
              <AnimatedText text="About" as="span" className="section-header-label text-label uppercase tracking-[0.15em]" splitType="chars" colorfulAppearance={true} duration={0.8} stagger={0.02} delay={0} />
            </div>

          </div>
        </div>

        {/* ROW 2 & 3 Wrapper (Untuk Animasi GSAP textContainerRef) */}
        <div ref={textContainerRef} className="w-full flex flex-col gap-[var(--spacing-content-gap)]">
          
          {/* ROW 2: Text Kiri */}
          <div className="grid-12">
            <div className="col-span-12 md:col-span-7 lg:col-span-7 md:col-start-1 lg:col-start-1">
              <p 
                ref={textRef1}
                className={`font-normal tracking-tight text-white text-left w-full max-w-none text-body-main leading-relaxed mb-0`}
              >
                <SplitWords>
                  Every journey starts small — a first step that often goes unnoticed, yet quietly holds the shape of everything that follows. No beginning is too small to matter; it only needs to be taken. That's where Mulatama begins.
                </SplitWords>
              </p>
            </div>
          </div>
          
          {/* ROW 3: Teks Kanan */}
          <div className="grid-12">
            <div className="col-span-12 md:col-span-7 lg:col-span-7 md:col-start-6 lg:col-start-6 flex flex-col justify-start md:justify-end">
              <p 
                ref={textRef2}
                className={`font-normal tracking-tight text-white text-right md:text-right w-full max-w-none text-body-main leading-relaxed mb-0`}
              >
                <SplitWords>
                  <i className="font-serif italic text-white/70">Mula</i> means the beginning. <i className="font-serif italic text-white/70">Tama</i>, from utama, means first, foremost. Together: a first step, taken with care — and every step since, a steady walk of growing, learning, and going further than before.
                </SplitWords>
              </p>
            </div>
          </div>
        </div>

        {/* ROW 4: Horse Sculpture */}
        <div className="grid-12 border-t border-white/5 pt-[var(--spacing-content-gap)]">
          <div className="col-span-12 md:col-span-6 lg:col-span-6 md:col-start-4 lg:col-start-4 flex flex-col justify-center items-center">
            <div className="horse-sculpture-wrapper opacity-0 w-full flex justify-center items-center">
              <HorseSculptureAscii />
            </div>
          </div>
        </div>

        {/* ROW 5: Stats */}
        <div className="grid-12">
          <div className="col-span-12 md:col-span-10 lg:col-span-10 md:col-start-2 lg:col-start-2 flex flex-col justify-center items-center">
            <div ref={statsTextRef} className="text-center w-full max-w-[1200px] mx-auto">
              <div className="font-serif text-white lining-nums font-normal leading-none flex flex-col md:flex-row flex-nowrap whitespace-nowrap justify-center items-center gap-y-6 md:gap-y-0 gap-x-3 sm:gap-x-6 md:gap-x-8 text-heading-2 px-4 md:px-0">
                <span className="text-center flex items-center">5 Projects</span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="hidden md:block opacity-100 mx-2 text-white/80">
                  <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
                </svg>
                <span className="text-center flex items-center">2 Countries</span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="hidden md:block opacity-100 mx-2 text-white/80">
                  <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
                </svg>
                <span className="text-center flex items-center">5 Services</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}


