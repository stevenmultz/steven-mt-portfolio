"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import './SelectedWorksSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const WORKS_DATA = [
  {
    id: 1,
    title: "Andrew Gohte Architecture",
    logo: "/logo-gohte.png",
    invertLogo: true,
    category: "Architecture & Interior Design",
    role: "Full-Stack Engineer",
    collab: "UI/UX Design by Jeremy Aditya",
    tech: "Next.js, Supabase, Vercel",
    description: "A sleek, high-performance portfolio website built for a premium Indonesian architecture and interior design firm, featuring a custom admin panel.",
    link: "https://www.andrewgohte.com/",
    image: "/project1.jpg"
  },
  {
    id: 2,
    title: "Daune Brand Experience",
    logo: "/logo-daune.png",
    invertLogo: true,
    category: "Body Oil Brand — Malaysia",
    role: "Web Developer",
    collab: "UI/UX Design by Davinc Studio",
    tech: "WordPress, PHP",
    description: "A responsive, visually striking WordPress website developed for a Malaysian body oil brand, translating high-fidelity UI/UX designs.",
    link: "https://daune.my/",
    image: "/project2.jpg"
  },
  {
    id: 3,
    title: "Hutama Maju Sukses",
    logo: "/logo-hms.png",
    invertLogo: false,
    category: "Industrial Steel Corporation",
    role: "Full-Stack Engineer",
    collab: "UI/UX Design by Airyne Liu",
    tech: "Laravel, PHP, React",
    description: "A comprehensive enterprise platform for an industrial steel company, equipped with a custom design system and admin suite.",
    link: "https://hutamamajusukses.com/",
    image: "/project3.jpg"
  }
];

export default function SelectedWorksSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    const cards = gsap.utils.toArray('.sticky-card');
    
    cards.forEach((card: any, i: number) => {
      const textElements = card.querySelectorAll('.card-anim-element');
      
      gsap.fromTo(textElements, 
        { y: 80, opacity: 0 }, 
        {
          y: 0, 
          opacity: 1, 
          duration: 1.2, 
          stagger: 0.15, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: "top 40%", 
            end: "bottom top",
            toggleActions: "play reverse play reverse",
          }
        }
      );
      
      // Slight parallax on the background image for extra depth
      const bgImage = card.querySelector('.sticky-image');
      gsap.fromTo(bgImage,
        { scale: 1.1 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: card,
            start: "top bottom",
            end: "top top",
            scrub: true,
          }
        }
      )
    });

  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="works" className="sticky-works-section bg-black">
      
      <div className="sticky-header">
        <span className="minimal-list-title">Selected Works</span>
      </div>

      <div className="sticky-cards-wrapper">
        {WORKS_DATA.map((work, index) => (
          <div key={work.id} className="sticky-card">
            
            {/* Full background image with gradient overlay */}
            <div className="sticky-card-bg">
              <Image 
                src={work.image} 
                alt={work.title} 
                fill 
                style={{ objectFit: 'cover' }}
                priority={index === 0}
                className="sticky-image"
              />
              <div className="sticky-overlay"></div>
            </div>

            {/* Content inside the card */}
            <div className="sticky-card-content container">
              
              <div className="sticky-content-inner">
                <div className="sticky-meta card-anim-element">
                  <span className="sticky-index">0{index + 1}</span>
                  <span className="sticky-category">{work.category}</span>
                </div>

                <div className="sticky-title-wrapper card-anim-element">
                  {work.logo && (
                    <div className="sticky-logo-box">
                      <Image 
                        src={work.logo} 
                        alt={work.title} 
                        width={40} 
                        height={40} 
                        style={{ 
                          objectFit: 'contain', 
                          filter: work.invertLogo ? 'brightness(0)' : 'none'
                        }} 
                      />
                    </div>
                  )}
                  <h2 className="sticky-title">{work.title}</h2>
                </div>

                <p className="sticky-desc card-anim-element">{work.description}</p>
                
                <div className="sticky-tags card-anim-element">
                  <span className="sticky-tag">{work.role}</span>
                  <span className="sticky-tag">{work.tech}</span>
                </div>

                <div className="sticky-actions card-anim-element">
                  <button className="btn-read-more">
                    Read More
                  </button>
                  <a href={work.link} target="_blank" rel="noopener noreferrer" className="btn-visit-site">
                    Visit Site <span className="arrow">↗</span>
                  </a>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
      
    </section>
  );
}
