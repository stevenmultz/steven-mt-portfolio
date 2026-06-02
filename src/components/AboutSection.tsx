"use client";

import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedText from './AnimatedText';
import './AboutSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const ArrowRight = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

const EXPERIENCE_DATA = [
  {
    id: 1,
    company: "Freelance",
    role: "Fullstack Developer",
    year: "2024 - Present"
  },
  {
    id: 2,
    company: "NTT DATA",
    role: "Software & Network Engineer",
    year: "2023 - 2024"
  },
  {
    id: 3,
    company: "Panca Budi",
    role: "Java Backend Engineer",
    year: "2022 - 2023"
  }
];

const EDUCATION_DATA = [
  {
    id: 1,
    school: "Bina Nusantara University",
    degree: "Computer Engineering (Computer Vision)",
    year: "Grad. 2025"
  }
];

export default function AboutSection() {
  const container = useRef<HTMLDivElement>(null);
  const [openExp, setOpenExp] = useState<number | null>(null);

  useGSAP(() => {
    // Master Portal Fade-In Timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.portal-master-pin',
        start: 'top top',
        end: '+=250%',
        scrub: 2.5
      }
    });

    // 1. Hold invisible for the first 85% of the scroll
    tl.set(container.current, { opacity: 0, pointerEvents: 'none' })
      .to(container.current, { opacity: 0, duration: 8.5 }) 
      // 2. Fade the black background in over the white blob in the last 15%
      .to(container.current, { opacity: 1, pointerEvents: 'auto', duration: 1.5, ease: 'none' });

    // 3. Staggered slide-up of content inside the About Section (scrubs together with the end of the fade)
    tl.fromTo('.reveal-item', 
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, stagger: 0.15, duration: 2, ease: 'power3.out' },
      "-=1" // Start sliding up slightly before the background finishes fading in
    );

  }, { scope: container });

  return (
    <section id="about" className="page-section bg-black" ref={container} style={{ opacity: 0, pointerEvents: 'none' }}>
      <div className="container about-minimal-container">
        
        {/* Minimalist Headline */}
        <div className="reveal-item minimal-headline-wrapper">
          <h2 className="minimal-headline">
            Blending <span className="text-highlight">Computer Vision</span>, <span className="text-highlight">AI</span>, and <span className="text-highlight">Fullstack Engineering</span> into seamless digital experiences.
          </h2>
        </div>

        {/* Experience & Education */}
        <div className="minimal-lists-wrapper">
          
          <div className="reveal-item minimal-list-column">
            <span className="minimal-list-title">Experience</span>
            <div className="minimal-accordion">
              {EXPERIENCE_DATA.map((item) => (
                <div 
                  key={item.id} 
                  className={`minimal-item ${openExp === item.id ? 'open' : ''}`}
                  onClick={() => setOpenExp(openExp === item.id ? null : item.id)}
                >
                  <div className="minimal-item-header">
                    <span className="minimal-item-role">{item.role}</span>
                    <span className="minimal-item-company">{item.company}</span>
                    <span className="minimal-item-year">{item.year}</span>
                    <span className="minimal-item-icon">
                      <ArrowRight />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal-item minimal-list-column">
            <span className="minimal-list-title">Education</span>
            <div className="minimal-accordion">
              {EDUCATION_DATA.map((item) => (
                <div key={item.id} className="minimal-item static">
                  <div className="minimal-item-header">
                    <span className="minimal-item-role">{item.degree}</span>
                    <span className="minimal-item-company">{item.school}</span>
                    <span className="minimal-item-year">{item.year}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
