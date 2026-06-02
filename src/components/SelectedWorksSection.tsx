"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './SelectedWorksSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const WORKS_DATA = [
  {
    id: 1,
    title: "OmniAI",
    category: "Fullstack Web App",
    year: "2024",
    link: "#"
  },
  {
    id: 2,
    title: "VisionSync",
    category: "Computer Vision Model",
    year: "2024",
    link: "#"
  },
  {
    id: 3,
    title: "NeuroFlow",
    category: "Data Infrastructure",
    year: "2023",
    link: "#"
  },
  {
    id: 4,
    title: "Zenith UI",
    category: "Design System",
    year: "2023",
    link: "#"
  }
];

export default function SelectedWorksSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Section Header Entrance
    gsap.fromTo('.works-header-anim', 
      { opacity: 0, y: 50 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 1.2, 
        stagger: 0.1, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // List Items Entrance
    gsap.fromTo('.work-item-anim',
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.works-list',
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );
  }, { scope: sectionRef });

  return (
    <section id="works" className="page-section bg-black works-section" ref={sectionRef}>
      <div className="container works-container">
        
        <div className="works-header">
          <span className="minimal-list-title works-header-anim">Selected Works</span>
          <h2 className="works-headline works-header-anim">
            Featured <br /> <span className="text-highlight">Projects</span>
          </h2>
        </div>

        <div className="works-list">
          {WORKS_DATA.map((work, index) => (
            <a key={work.id} href={work.link} className="work-item work-item-anim">
              <div className="work-item-content">
                <div className="work-item-left">
                  <span className="work-index">0{index + 1}</span>
                  <h3 className="work-title">{work.title}</h3>
                </div>
                
                <div className="work-item-right">
                  <span className="work-category">{work.category}</span>
                  <span className="work-year">{work.year}</span>
                </div>
              </div>
              <div className="work-item-bg-hover"></div>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
