"use client";

import React, { useRef } from 'react';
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

  useGSAP(() => {
    gsap.utils.toArray('.simple-project-card').forEach((card: any) => {
      gsap.fromTo(card,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%'
          }
        }
      );
    });
  }, { scope: containerRef });

  return (
    <div className="simple-project-grid" ref={containerRef}>
      {projects.map((project, index) => (
        <div className="simple-project-card" key={project.id}>
          <Link href={`/projects/${project.id}`} className="simple-project-link">
            <div className="simple-project-image-wrapper">
              <img src={project.image} alt={project.title} className="simple-project-image" />
              <div className="simple-project-overlay">
                <span>View Case Study</span>
              </div>
            </div>
            <div className="simple-project-info">
              <h3 className="simple-project-title">{project.title}</h3>
              <p className="simple-project-category">{project.category}</p>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
}
