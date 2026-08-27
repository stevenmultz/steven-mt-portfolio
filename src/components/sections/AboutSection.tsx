"use client";
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import dynamic from 'next/dynamic';

const HorseSculptureAscii = dynamic(() => import('../3d/HorseSculptureAscii'), { ssr: false });

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

import { SplitWords } from '../ui/SplitWords';

export default function AboutSection() {
  const containerRef = useRef<HTMLElement>(null);
  const textRef1 = useRef<HTMLParagraphElement>(null);
  const textRef2 = useRef<HTMLParagraphElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const statsTextRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    // 1. Initial fade up for the whole section container
    mm.add("(min-width: 769px)", () => {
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
    });

    // Mobile: tanpa blur — cukup opacity + y agar tidak membebani compositing
    mm.add("(max-width: 768px)", () => {
      gsap.fromTo(containerRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1.0, ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });

    // 2. Scrub animation for words (dark to light)
    // Desktop: per-kata scrub (opacity menyala satu per satu saat scroll — efek utama)
    // Mobile: simple fade sekali jalan saat masuk viewport — tidak ada scrub per frame
    const words = containerRef.current?.querySelectorAll('.scrub-word');
    if (words && words.length > 0) {
      const mm2 = gsap.matchMedia();

      // Desktop: animasi per-kata dengan scrub real-time
      mm2.add("(min-width: 769px)", () => {
        gsap.to(words, {
          opacity: 1,
          stagger: 0.02,
          ease: 'none',
          scrollTrigger: {
            trigger: textContainerRef.current,
            start: 'top 70%',
            end: 'bottom 60%',
            scrub: true,
          }
        });
      });

      // Mobile: seluruh teks fade-in sekaligus, tidak ada scrub per frame
      mm2.add("(max-width: 768px)", () => {
        gsap.set(words, { opacity: 0.2 });
        gsap.to(words, {
          opacity: 1,
          stagger: 0,
          duration: 1.0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: textContainerRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          }
        });
      });
    }

    // 3. Blur fade animation for paragraphs
    const textElements = [textRef1.current, textRef2.current];
    textElements.forEach((el) => {
      if (!el) return;
      
      mm.add("(min-width: 769px)", () => {
        gsap.fromTo(el,
          { opacity: 0, filter: 'blur(20px)' },
          { 
            opacity: 1, filter: 'blur(0px)', duration: 1.2, ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              toggleActions: 'play reverse play reverse'
            }
          }
        );
      });

      mm.add("(max-width: 768px)", () => {
        gsap.fromTo(el,
          { opacity: 0, y: 20 },
          { 
            opacity: 1, y: 0, duration: 1.2, ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              toggleActions: 'play reverse play reverse'
            }
          }
        );
      });
    });

    // 4. Sculpture fade only (NO BLUR for performance)
    gsap.fromTo('.horse-sculpture-wrapper',
      { opacity: 0 },
      { 
        opacity: 1, duration: 1.2, ease: 'power2.out',
        scrollTrigger: {
          trigger: '.horse-sculpture-wrapper',
          start: 'top 95%',
          toggleActions: 'play reverse play reverse'
        }
      }
    );

    // Scroll trigger effect for stats text
    mm.add("(min-width: 769px)", () => {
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
    });

    mm.add("(max-width: 768px)", () => {
      gsap.fromTo(statsTextRef.current,
        { opacity: 0, y: 20 },
        { 
          opacity: 1, y: 0, duration: 1.2, ease: 'power2.out',
          scrollTrigger: {
            trigger: statsTextRef.current,
            start: 'top 95%',
            toggleActions: 'play reverse play reverse'
          }
        }
      );
    });
  }, { scope: containerRef });

  // Extracted SplitWords to outer scope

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
            <div className="section-header-top overflow-hidden">
              <span className="section-header-label inline-flex items-center gap-3 font-heading text-label uppercase tracking-[0.15em]">
                <span className="w-1.5 h-1.5 bg-[var(--color-text)] inline-block -translate-y-[1px]"></span>
                MT001-ABOUT
              </span>
            </div>
          </div>
        </div>

        {/* ROW 2 & 3 Wrapper (Untuk Animasi GSAP textContainerRef) */}
        <div ref={textContainerRef} className="section-rows">
          
          {/* ROW 2: Text Kiri */}
          <div className="grid-12">
            <div className="col-span-12 md:col-span-7 lg:col-span-7 md:col-start-1 lg:col-start-1">
              <p 
                ref={textRef1}
                className={`font-normal tracking-tight text-white text-left w-full max-w-none text-body-main leading-relaxed mb-0`}
              >
                <SplitWords>
                  Mulatama is an independent studio designing and developing websites for businesses and individuals, accompanying you from day one in your digital journey, from first idea to finished product.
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
                  We handle the full <span className="italic">Software</span> <span className="italic">Development</span> <span className="italic">Life</span> <span className="italic">Cycle</span> (SDLC), from planning and design to development and deployment, delivering a website built around your specific needs.
                </SplitWords>
              </p>
            </div>
          </div>
        </div>

        {/* ROW 4: Horse Sculpture */}
        <div className="grid-12 relative z-20">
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
              <div className="font-serif text-white lining-nums font-normal leading-none flex flex-row flex-nowrap whitespace-nowrap justify-center items-center gap-x-3 md:gap-x-8 text-body-main md:text-heading-2 px-4 md:px-0">
                <span className="text-center flex items-center">5 Projects</span>
                <span className="opacity-30 text-[8px] md:hidden">●</span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="hidden md:block opacity-100 mx-2 text-white/80">
                  <path d="M12 6v12"/><path d="M17.196 9 6.804 15"/><path d="m6.804 9 10.392 6"/>
                </svg>
                <span className="text-center flex items-center">2 Countries</span>
                <span className="opacity-30 text-[8px] md:hidden">●</span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="hidden md:block opacity-100 mx-2 text-white/80">
                  <path d="M12 6v12"/><path d="M17.196 9 6.804 15"/><path d="m6.804 9 10.392 6"/>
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


