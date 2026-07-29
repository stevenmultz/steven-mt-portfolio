"use client";
import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import AnimatedText from '../ui/AnimatedText';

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
        stagger: 0.04,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 20%', // Starts even later (when top hits 20% of viewport)
          end: 'bottom 70%', // Finishes faster (when bottom hits 70% of viewport)
          scrub: true, // Switched to true (native scrub) instead of 1 second lag for better mobile performance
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
        {/* Section Header */}
        <div className="w-full mb-[clamp(1.5rem,5vw,4rem)] pt-12">
          <div className="section-header-top works-label-anim about-title mb-[clamp(0.5rem,2vw,1rem)] opacity-0 overflow-hidden">
            <AnimatedText text="About" as="span" className="section-header-label type-label" splitType="chars" colorfulAppearance={true} duration={0.8} stagger={0.02} delay={0} />
          </div>
          <h2 className="hs-intro-title type-heading-md works-title-anim about-title mb-[clamp(1.5rem,5vw,4rem)] text-white overflow-hidden">
            <AnimatedText text="Where the Journey Begins" as="span" splitType="chars" colorfulAppearance={true} duration={0.8} stagger={0.02} delay={0.2} />
          </h2>
        </div>

        {/* Text Content */}
        <div 
          className="flex flex-col flex-1 w-full pb-16 md:pb-32"
          style={{ gap: '2vh' }}
        >
          <div className="flex w-full justify-start">
            <p 
              ref={textRef1}
              className={`font-normal leading-[1.1] tracking-tight text-white text-left md:pr-[2%] w-full type-body`}
            >
              <SplitWords>
                A newly born digital studio, here to walk alongside every brand daring to dream further in the digital world. We grow from a simple belief: that a strong beginning determines how far a journey can go.
              </SplitWords>
            </p>
          </div>
          
          <div className="flex w-full justify-end">
            <p 
              ref={textRef2}
              className={`font-normal leading-[1.1] tracking-tight text-white text-right md:pl-[2%] w-full type-body`}
            >
              <SplitWords>
                From this belief, the name Mulatama was formed. <i className="font-serif italic text-white/70">Mula</i> takes its spirit from the mule — dependable and unwavering, carrying its load faithfully through any terrain. <i className="font-serif italic text-white/70">Tama</i> comes from utama, meaning primary, the first, embodied in the sun rising each morning, a symbol of new hope that never tires of shining. Together, they form one meaning: a powerful beginning, a trusted vehicle ready to carry our clients' digital journey across any distance.
              </SplitWords>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
