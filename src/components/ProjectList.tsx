"use client";

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './ProjectList.css';

const projects = [
  { id: 'andrew-gohte', title: 'Andrew Gohte', category: 'Personal Portfolio / Web Design', image: '/project1.jpg' },
  { id: 'hutama-maju-sukses', title: 'Hutama Maju Sukses', category: 'Corporate Website', image: '/project2.jpg' },
  { id: 'daune-my', title: 'Daune.my', category: 'E-commerce Experience', image: '/project3.jpg' }
];

export default function ProjectList() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cursorImageRef = useRef<HTMLDivElement>(null);
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  useGSAP(() => {
    // Reveal animation for list items
    gsap.fromTo('.project-list-item', 
      { opacity: 0, y: 50 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        stagger: 0.1, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        }
      }
    );
  }, { scope: containerRef });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (cursorImageRef.current) {
        gsap.to(cursorImageRef.current, {
          x: e.clientX,
          y: e.clientY,
          duration: 0.4,
          ease: 'power3.out',
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="project-list-container" ref={containerRef}>
      <div className="project-list">
        {projects.map((project, index) => (
          <Link 
            href={`/projects/${project.id}`} 
            key={project.id}
            className="project-list-item"
            onMouseEnter={() => setHoveredProject(project.image)}
            onMouseLeave={() => setHoveredProject(null)}
          >
            <div className="project-list-number">0{index + 1}</div>
            <h3 className="project-list-title">{project.title}</h3>
            <div className="project-list-category">{project.category}</div>
          </Link>
        ))}
      </div>

      <div 
        ref={cursorImageRef} 
        className={`cursor-image-reveal ${hoveredProject ? 'active' : ''}`}
      >
        {projects.map((project) => (
          <img 
            key={project.id} 
            src={project.image} 
            alt={project.title} 
            className={`cursor-img ${hoveredProject === project.image ? 'visible' : ''}`}
          />
        ))}
      </div>
    </div>
  );
}
