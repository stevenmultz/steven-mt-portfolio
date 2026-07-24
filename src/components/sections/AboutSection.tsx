"use client";
import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import BitmapAsterisk from '../ui/BitmapAsterisk';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AboutSection() {
  const containerRef = useRef<HTMLElement>(null);
  const textRef1 = useRef<HTMLParagraphElement>(null);
  const textRef2 = useRef<HTMLParagraphElement>(null);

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

    // 2. Scrub animation for words (dark to light)
    const words = containerRef.current?.querySelectorAll('.scrub-word');
    if (words && words.length > 0) {
      gsap.to(words, {
        opacity: 1,
        stagger: 0.04,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          end: 'bottom 50%',
          scrub: 1, // 1 second lag for smooth interpolation
        }
      });
    }
  }, { scope: containerRef });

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

  return (
    <section 
      id="about" 
      ref={containerRef} 
      className="section w-full relative z-20 bg-transparent flex flex-col justify-center"
    >
      <div className="container w-full max-w-[1600px] mx-auto px-4 md:px-8 flex flex-col items-start overflow-hidden">
        {/* Centered About Header */}
        <div 
          className="w-full flex flex-col items-center justify-center opacity-80 mt-12"
          style={{ marginBottom: '4vh', gap: '1.5rem' }}
        >
          <div className="flex items-center justify-center opacity-60">
            <BitmapAsterisk size={32} />
          </div>
          
          <div className="w-full flex items-center justify-center" style={{ gap: '1.5rem' }}>
            <div className="h-[1px] w-12 md:w-32 bg-white/40"></div>
            <h2 className="text-xs md:text-sm tracking-[0.5em] uppercase font-light text-white font-body m-0">
              Our Origin
            </h2>
            <div className="h-[1px] w-12 md:w-32 bg-white/40"></div>
          </div>
        </div>

        {/* Text Content */}
        <div 
          className="flex flex-col flex-1 w-full pb-32"
          style={{ gap: '2vh' }}
        >
          <div className="flex w-full justify-start">
            <p 
              ref={textRef1}
              className={`font-normal leading-[1.1] tracking-tight text-white text-left md:pr-[2%] w-full font-body`}
              style={{ fontSize: 'clamp(1rem, 1.5vw, 1.5rem)' }}
            >
              <SplitWords>
                A newly born digital studio, here to walk alongside every brand daring to dream further in the digital world. We grow from a simple belief: that a strong beginning determines how far a journey can go.
              </SplitWords>
            </p>
          </div>
          
          <div className="flex w-full justify-end">
            <p 
              ref={textRef2}
              className={`font-normal leading-[1.1] tracking-tight text-white text-right md:pl-[2%] w-full font-body`}
              style={{ fontSize: 'clamp(1rem, 1.5vw, 1.5rem)' }}
            >
              <SplitWords>
                From this belief, the name Mulatama was formed — <i className="font-serif italic text-white/70">Mula</i>, meaning beginning, shining like a sun that never tires of rising to bring new hope, and embodied too in the mule, a sturdy horse that faithfully carries its burden no matter how far the road stretches. <i className="font-serif italic text-white/70">Tama</i> means primary, the first. Together, they form one meaning: a powerful beginning, a trusted vehicle ready to carry our clients' digital journey across any distance.
              </SplitWords>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
