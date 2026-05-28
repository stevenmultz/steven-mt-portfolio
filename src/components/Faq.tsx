"use client";

import { useState, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './Faq.css';

const faqs = [
  {
    question: "What is your typical project timeline?",
    answer: "Most of our web design and development projects take between 4 to 8 weeks, depending on the complexity and scope of the work. We prioritize quality and clear communication throughout the process."
  },
  {
    question: "Do you offer post-launch support?",
    answer: "Yes. We believe in building long-term relationships. We offer ongoing support and maintenance packages to ensure your digital presence remains flawless and up-to-date."
  },
  {
    question: "What platforms do you build on?",
    answer: "We specialize in modern web technologies including Next.js, React, and headless CMS solutions. This ensures your website is blazingly fast, highly secure, and easily scalable."
  },
  {
    question: "How do we start a project together?",
    answer: "It starts with a conversation. Reach out via the contact form below, and we'll schedule a discovery call to understand your goals, target audience, and project requirements."
  }
];

export default function Faq() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const toggleFaq = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  useGSAP(() => {
    gsap.utils.toArray('.faq-item').forEach((item: any) => {
      gsap.fromTo(item, 
        { opacity: 0, y: 30 },
        {
          opacity: 1, 
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: item,
            start: "top 90%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });
  }, { scope: containerRef });

  return (
    <div className="faq-container" ref={containerRef}>
      <h2 className="faq-heading">Frequently Asked Questions</h2>
      <div className="faq-list">
        {faqs.map((faq, index) => (
          <div 
            key={index} 
            className={`faq-item ${activeIndex === index ? 'active' : ''}`}
            onClick={() => toggleFaq(index)}
          >
            <div className="faq-question">
              <h3>{faq.question}</h3>
              <span className="faq-icon">{activeIndex === index ? '-' : '+'}</span>
            </div>
            <div 
              className="faq-answer-wrapper"
              style={{
                maxHeight: activeIndex === index ? '200px' : '0px',
                opacity: activeIndex === index ? 1 : 0
              }}
            >
              <div className="faq-answer">
                <p>{faq.answer}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
