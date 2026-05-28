"use client";

import Link from 'next/link';
import './project-detail.css';
import { use, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

type Props = {
  params: Promise<{ id: string }>;
};

const projectsData: Record<string, any> = {
  'andrew-gohte': {
    title: 'Andrew Gohte',
    category: 'Personal Portfolio',
    year: '2023',
    url: 'https://www.andrewgohte.com/',
    role: 'Design & Development',
    challenge: 'To create a personal portfolio that reflects a minimalist aesthetic while showcasing diverse creative work without overwhelming the user.',
    solution: 'We utilized a clean, negative-space heavy design language with subtle typography to let the content shine. The site is optimized for performance and fluid navigation, creating a seamless browsing experience.',
  },
  'hutama-maju-sukses': {
    title: 'Hutama Maju Sukses',
    category: 'Corporate Website',
    year: '2023',
    url: 'https://hutamamajusukses.com/',
    role: 'Full-stack Development',
    challenge: 'Building a robust, professional corporate identity for a growing enterprise that needs to establish trust with B2B partners and clients.',
    solution: 'A highly structured, premium corporate website featuring comprehensive service outlines, intuitive navigation, and a modern aesthetic that balances authority with approachability.',
  },
  'daune-my': {
    title: 'Daune.my',
    category: 'E-commerce Experience',
    year: '2024',
    url: 'https://daune.my/',
    role: 'UX/UI & E-commerce',
    challenge: 'Designing an engaging e-commerce experience that seamlessly blends brand storytelling with product discoverability to increase conversions.',
    solution: 'An immersive storefront with dynamic product displays, smooth checkout flows, and a strong emphasis on visual brand identity, leading to a frictionless customer journey.',
  }
};

export default function ProjectDetail({ params }: Props) {
  const { id } = use(params);
  const project = projectsData[id];
  const container = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!project) return;
    
    gsap.fromTo(".project-header", { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out" });
    gsap.fromTo(".project-hero-image", { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 1.2, delay: 0.2, ease: "power3.out" });
    
    gsap.utils.toArray('.content-block').forEach((block: any) => {
      gsap.fromTo(block,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: block,
            start: "top 85%",
            toggleActions: "play none none reverse"
          }
        }
      );
    });
  }, { scope: container, dependencies: [project] });

  if (!project) {
    return (
      <div className="container section">
        <h1>Project not found</h1>
        <Link href="/projects" className="btn-primary" style={{ display: 'inline-block', marginTop: '1rem' }}>Back to Projects</Link>
      </div>
    );
  }

  return (
    <article className="project-detail" ref={container}>
      <header className="project-header container">
        <h1>{project.title}</h1>
        <div className="project-meta">
          <div className="meta-item">
            <span className="meta-label">Role</span>
            <span className="meta-value">{project.role}</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Year</span>
            <span className="meta-value">{project.year}</span>
          </div>
          <div className="meta-item">
            <span className="meta-label">Live Site</span>
            <a href={project.url} target="_blank" rel="noopener noreferrer" className="meta-value link">{project.url.replace('https://', '')}</a>
          </div>
        </div>
      </header>

      <div className="project-hero-image">
        <div className="image-placeholder-large"></div>
      </div>

      <div className="project-content container">
        <div className="content-grid">
          <div className="content-block">
            <h2>The Challenge</h2>
            <p>{project.challenge}</p>
          </div>
          <div className="content-block">
            <h2>The Solution</h2>
            <p>{project.solution}</p>
          </div>
        </div>
      </div>
    </article>
  );
}
