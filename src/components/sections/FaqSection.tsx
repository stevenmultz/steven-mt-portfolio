'use client';

import { useRef, useState } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { FAQ_DATA } from '@/constants/data';
import SectionLabel from '@/components/ui/SectionLabel';

export default function FaqSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    const items = gsap.utils.toArray('.faq-item') as HTMLElement[];

    gsap.set(items, { opacity: 0, y: 20 });

    ScrollTrigger.create({
      trigger: containerRef.current,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.to(items, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          overwrite: 'auto',
          clearProps: 'transform',
        });
      },
    });
  }, { scope: containerRef });

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section ref={containerRef} id="faq" className="section-spacing overflow-x-hidden bg-transparent w-full relative z-20 flex flex-col justify-center border-t border-white/10 mt-16 md:mt-32 pt-16 md:pt-32">
      <div className="container section-rows text-white">
        
        <div className="grid-12 w-full">
          {/* Left Column: 3 Columns for Title */}
          <div className="col-span-12 md:col-span-3 flex flex-col items-start mb-8 md:mb-0">
            <SectionLabel code="MT004" label="FAQ" />
          </div>

          {/* Right Column: 8 Columns for FAQ List (sisa 1 kolom kosong di ujung kanan) */}
          <div className="col-span-12 md:col-span-8 flex flex-col">
            {FAQ_DATA.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div 
                  key={index} 
                  className="faq-item border-b border-white/10 last:border-b-0 py-6 cursor-pointer group first:pt-0"
                  onClick={() => toggleFaq(index)}
                >
                  <div className="flex justify-between items-center gap-4">
                    <h3 
                      className="text-body-main font-body text-white font-medium group-hover:text-white/80 transition-colors"
                      style={{ fontFamily: 'var(--font-lora), serif' }}
                    >
                      {faq.question}
                    </h3>
                    <div className="flex-shrink-0 text-white/50 text-xl font-light w-6 h-6 flex items-center justify-center transition-transform duration-300" style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }}>
                      +
                    </div>
                  </div>
                  
                  <div 
                    className="overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{ 
                      maxHeight: isOpen ? '400px' : '0', // Diperbesar maxHeight untuk teks panjang
                      opacity: isOpen ? 1 : 0,
                      marginTop: isOpen ? '1rem' : '0'
                    }}
                  >
                    <p 
                      className="text-white/60 font-body text-sm leading-relaxed whitespace-pre-line max-w-none"
                      style={{ fontFamily: 'var(--font-lora), serif' }}
                    >
                      {faq.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
