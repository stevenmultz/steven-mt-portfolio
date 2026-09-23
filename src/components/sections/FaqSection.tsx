'use client';

import { useRef, useState } from 'react';
import { FAQ_DATA } from '@/constants/data';
import SectionLabel from '@/components/ui/SectionLabel';
import { useAppearanceEffect } from '@/hooks/useAppearanceEffect';

export default function FaqSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useAppearanceEffect(containerRef, {
    type: 'fade',
    targetClass: '.faq-item',
    stagger: 0.1,
    duration: 0.8,
    yOffset: 20
  });

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section ref={containerRef} id="faq" className="section-spacing overflow-x-hidden bg-transparent w-full relative z-20 flex flex-col justify-center border-t border-ivory/10 mt-16 md:mt-32 pt-16 md:pt-32">
      <div className="container section-rows text-ivory">
        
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
                  className="faq-item border-b border-ivory/10 last:border-b-0 py-6 first:pt-0"
                >
                  <button
                    type="button"
                    className="w-full flex justify-between items-center gap-4 text-left cursor-pointer group bg-transparent border-none p-0"
                    onClick={() => toggleFaq(index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${index}`}
                  >
                    <h3 
                      className="text-body-main font-body text-ivory font-medium group-hover:text-ivory/80 transition-colors"
                    >
                      {faq.question}
                    </h3>
                    <div className="flex-shrink-0 text-ivory/50 text-xl font-light w-6 h-6 flex items-center justify-center transition-transform duration-300" style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)' }} aria-hidden="true">
                      +
                    </div>
                  </button>
                  
                  <div
                    id={`faq-answer-${index}`}
                    role="region"
                    aria-labelledby={`faq-question-${index}`}
                    className="overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      maxHeight: isOpen ? '800px' : '0',
                      opacity: isOpen ? 1 : 0,
                      marginTop: isOpen ? '1rem' : '0'
                    }}
                  >
                    <p className="text-ivory/60 font-body text-sm leading-relaxed whitespace-pre-line max-w-none">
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
