"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './AboutSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const ROLES_DATA = [
  {
    id: 1,
    company: "Freelance",
    role: "Freelance Fullstack Web Developer",
    duration: "1 Year",
    timeline: "2024 - Present"
  },
  {
    id: 2,
    company: "NTT DATA",
    role: "Software Engineer Intern",
    duration: "6 Months",
    timeline: "2024"
  },
  {
    id: 3,
    company: "NTT DATA",
    role: "Network Infrastructure Intern",
    duration: "6 Months",
    timeline: "2023 - 2024"
  },
  {
    id: 4,
    company: "Panca Budi",
    role: "Full-Time Java Backend Engineer",
    duration: "1 Year",
    timeline: "2022 - 2023"
  }
];

export default function AboutSection() {
  const container = useRef<HTMLDivElement>(null);

  const scrollToRole = (index: number) => {
    const block = document.getElementById(`role-block-${index}`);
    if (block) {
      const rect = block.getBoundingClientRect();
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      // Scroll so the center of the block is perfectly in the center of the screen
      const targetY = rect.top + scrollTop + (rect.height / 2) - (window.innerHeight / 2);
      
      window.scrollTo({
        top: targetY,
        behavior: 'smooth'
      });
    }
  };

  useGSAP(() => {
    let mm = gsap.matchMedia();

    // 1. Entrance Animation (All devices)
    gsap.fromTo('.reveal-item', 
      { opacity: 0, y: 40 },
      { 
        opacity: 1, 
        y: 0, 
        stagger: 0.15, 
        duration: 1.5, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-sticky-container',
          start: 'top 75%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // 2. The Main Index Animation Timeline (Desktop ONLY)
    mm.add("(min-width: 1024px)", () => {
      const blocks = gsap.utils.toArray('.role-scroll-block') as HTMLElement[];
      const listItems = gsap.utils.toArray('.about-index-list li') as HTMLElement[];
      const progressBar = document.querySelector('.about-progress-bar') as HTMLElement;

      const updateActiveItem = (index: number) => {
        listItems.forEach((el, idx) => {
          if (idx === index) {
            el.classList.add('active');
            if (progressBar) {
              // Exact pixel height to the bottom of the active item ensures perfect precision
              const targetHeight = el.offsetTop + el.offsetHeight;
              gsap.to(progressBar, {
                height: targetHeight,
                duration: 0.4,
                ease: 'power3.out',
                overwrite: true
              });
            }
          } else {
            el.classList.remove('active');
          }
        });
      };

      // Initialize the progress bar position perfectly based on actual DOM dimensions
      setTimeout(() => updateActiveItem(0), 100);

      blocks.forEach((block, index) => {
        ScrollTrigger.create({
          trigger: block,
          start: 'top 50%', // Triggers exactly when block reaches the center of the screen
          end: 'bottom 50%',
          onEnter: () => updateActiveItem(index),
          onEnterBack: () => updateActiveItem(index),
        });
      });
    });

  }, { scope: container, dependencies: [] });

  return (
    <section 
      id="about" 
      className="page-section bg-black about-section-wrapper" 
      ref={container}
      style={{ '--roles-count': ROLES_DATA.length } as React.CSSProperties}
    >
      {/* Sticky container that locks to the screen */}
      <div className="about-sticky-container">
        <div className="container about-minimal-container">
          
          <div className="about-split-layout">
            {/* LEFT COLUMN: INDEX (Static inside sticky) */}
            <div className="about-index-col">
              <span className="minimal-list-title reveal-item">Roles & Expertise</span>
              <div className="about-index-wrapper">
                <div className="about-progress-track"></div>
                <div className="about-progress-bar"></div>
                <ul className="about-index-list">
                  {ROLES_DATA.map((item, index) => (
                    <li 
                      key={item.id} 
                      id={`index-item-${index}`} 
                      className={`reveal-item ${index === 0 ? 'active' : ''}`}
                      onClick={() => scrollToRole(index)}
                    >
                      <span className="index-number">0{index + 1}</span>
                      <span className="index-role">{item.role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* RIGHT COLUMN: CONTENT (GSAP Translated) */}
            <div className="about-content-col">
              <div className="roles-scroll-container">
                {ROLES_DATA.map((item, index) => (
                  <div key={item.id} className="role-scroll-block" id={`role-block-${index}`}>
                    <div className="role-block-content">
                      <span className="role-block-company">{item.company}</span>
                      <h3 className="role-block-title">{item.role}</h3>
                      <div className="role-block-meta">
                        <span className="role-block-timeline">{item.timeline}</span>
                        <span className="meta-divider">/</span>
                        <span className="role-block-duration">{item.duration}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
          </div>

        </div>
      </div>
    </section>
  );
}
