"use client";

import ProjectCard from '@/components/ui/ProjectCard';
import './projects.css';
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Projects() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Animate hero elements
    gsap.fromTo('.proj-hero-title', 
      { opacity: 0, y: 50 }, 
      { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
    );
    gsap.fromTo('.proj-hero-subtitle', 
      { opacity: 0, y: 30 }, 
      { opacity: 1, y: 0, duration: 1, delay: 0.2, ease: 'power3.out' }
    );
    gsap.fromTo('.cap-pill', 
      { opacity: 0, scale: 0.8 }, 
      { opacity: 1, scale: 1, duration: 0.5, stagger: 0.1, delay: 0.4, ease: 'back.out(1.5)' }
    );

    // Animate masonry items on scroll
    gsap.utils.toArray('.masonry-item').forEach((item: any) => {
      gsap.fromTo(item,
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 90%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });

  }, { scope: container });

  return (
    <div className="projects-page container" ref={container}>
      
      {/* Capabilities Hero */}
      <header className="projects-hero">
        <h1 className="proj-hero-title">Our Capabilities</h1>
        <p className="proj-hero-subtitle">
          We architect digital ecosystems from the ground up. Here is a selection of our work across various disciplines.
        </p>
        
        <div className="capabilities-list">
          <span className="cap-pill logo-blue">Clean Architecture</span>
          <span className="cap-pill logo-yellow">Spatial Aesthetics</span>
          <span className="cap-pill logo-green">Growth Automation</span>
          <span className="cap-pill logo-red">High-Performance Deployment</span>
          <span className="cap-pill" style={{border: '1px solid var(--color-border)'}}>E-Commerce</span>
          <span className="cap-pill" style={{border: '1px solid var(--color-border)'}}>Web3</span>
        </div>
      </header>

      {/* Pinterest-Style Masonry Grid */}
      <div className="masonry-grid">
        <div className="masonry-item">
          <ProjectCard 
            id="andrew-gohte"
            title="Andrew Gohte"
            category="Personal Portfolio / Web Design"
          />
        </div>
        <div className="masonry-item" style={{ marginTop: '4rem' }}>
          <ProjectCard 
            id="hutama-maju-sukses"
            title="Hutama Maju Sukses"
            category="Corporate Website"
          />
        </div>
        <div className="masonry-item">
          <ProjectCard 
            id="daune-my"
            title="Daune.my"
            category="E-commerce Experience"
          />
        </div>
        {/* Mock additional projects to show off masonry */}
        <div className="masonry-item" style={{ marginTop: '-4rem' }}>
          <ProjectCard 
            id="andrew-gohte"
            title="Spatial App Concept"
            category="UI/UX & WebGL"
          />
        </div>
        <div className="masonry-item">
          <ProjectCard 
            id="daune-my"
            title="Fintech Dashboard"
            category="Enterprise Application"
          />
        </div>
      </div>

    </div>
  );
}
