"use client";

import React from 'react';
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
    title: "Andrew Gohte",
    category: "Next.js + Supabase",
    year: "2024",
    link: "https://www.andrewgohte.com/"
  },
  {
    id: 2,
    title: "Daune",
    category: "WordPress",
    year: "2024",
    link: "https://daune.my/"
  },
  {
    id: 3,
    title: "Hutama Maju Sukses",
    category: "React + Laravel",
    year: "2024",
    link: "https://hutamamajusukses.com/"
  }
];

export default function SelectedWorksSection() {
  useGSAP(() => {
    // Simple, glitch-free entrance animation
    gsap.fromTo('.reveal-work-card', 
      { opacity: 0, y: 60, scale: 0.95 },
      { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        stagger: 0.2, 
        duration: 1.2, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.stacked-works-container',
          start: 'top 80%',
        }
      }
    );
  }, []);

  return (
    <section id="works" className="page-section bg-black works-stacked-wrapper">
      <div className="container">
        
        <div className="works-header reveal-work-card">
          <span className="minimal-list-title">Selected Works</span>
          <h2 className="huge-section-title">
            Featured <span className="text-highlight">Projects</span>.
          </h2>
        </div>

        <div className="stacked-works-container">
          {WORKS_DATA.map((work, index) => (
            <a 
              key={work.id} 
              href={work.link}
              className="stacked-work-card reveal-work-card"
              style={{ 
                // Creating the physical stacking effect with top offset
                top: `calc(15vh + ${index * 30}px)`, 
                zIndex: index,
                // Darken cards as they go deeper to create a shadow/depth effect
                backgroundColor: index === WORKS_DATA.length - 1 ? '#111' : `#0a0a0a`,
                borderTop: `1px solid rgba(255, 255, 255, ${0.1 + (index * 0.05)})`
              }}
            >
              <div className="stacked-work-content">
                <span className="stacked-category">{work.category}</span>
                <h3 className="stacked-title">{work.title}</h3>
                <div className="stacked-meta">
                  <span className="stacked-year">{work.year}</span>
                  <span className="meta-divider">/</span>
                  <span className="stacked-link-text">View Project</span>
                </div>
              </div>
              
              <div className="card-index-number">
                0{index + 1}
              </div>
            </a>
          ))}
        </div>
        
      </div>
    </section>
  );
}
