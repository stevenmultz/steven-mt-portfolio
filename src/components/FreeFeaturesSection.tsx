"use client";

import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import AnimatedText from './AnimatedText';
import './FreeFeaturesSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function FreeFeaturesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useGSAP(() => {
    // Header animation
    gsap.fromTo('.ff-label-anim', 
      { opacity: 0, y: 50 },
      { 
        opacity: 0.5, 
        y: 0, 
        duration: 0.8, 
        ease: 'power3.out', 
        scrollTrigger: { 
          trigger: sectionRef.current, 
          start: 'top 85%' 
        } 
      }
    );

    gsap.fromTo('.ff-title-anim', 
      { opacity: 0, y: 50 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        delay: 0.2,
        ease: 'power3.out', 
        scrollTrigger: { 
          trigger: sectionRef.current, 
          start: 'top 85%' 
        } 
      }
    );

    gsap.fromTo('.ff-desc-anim', 
      { opacity: 0, y: 40 },
      { 
        opacity: 1, 
        y: 0, 
        duration: 0.8, 
        stagger: 0.2, 
        delay: 0.4,
        ease: 'power3.out', 
        scrollTrigger: { 
          trigger: sectionRef.current, 
          start: 'top 85%' 
        } 
      }
    );

    // TV Curtain Animation for the images, individually triggered
    const imageCols = gsap.utils.toArray('.ff-image-col');
    imageCols.forEach((col: any) => {
      gsap.to(col, {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.5,
        ease: 'power3.inOut',
        scrollTrigger: {
          trigger: col,
          start: 'top 85%',
        }
      });
    });
  }, { scope: sectionRef });

  const featuresList = [
    { 
      src: '/explore-chatwoot.svg', 
      title: 'Chatwoot Exploration', 
      desc: 'Exploring Chatwoot as an open-source customer engagement suite. Integrating live chat and multi-channel communication to streamline customer support and interaction workflows.', 
      isLocked: false, 
      link: '#' 
    },
    { 
      src: '/explore-nifi.svg', 
      title: 'Apache NiFi', 
      desc: 'Exploring Apache NiFi for automated and managed data routing, transformation, and system mediation logic. Enabling scalable and robust data flow management.', 
      isLocked: false, 
      link: '#' 
    },
    { 
      src: '/split-bill.jpg', 
      title: 'Splitbill', 
      desc: 'A simple web app to easily calculate and split bills among friends. Built with React and optimized for mobile usage, it handles complex sharing logic and tax calculations instantly. It features a clean UI for adding items and assigning them to individuals, eliminating the friction of manual receipt splitting after group dinners.', 
      isLocked: false, 
      link: 'https://splitbill-rust.vercel.app/' 
    },
    { 
      src: '/web-service-two.jpg', 
      title: 'Time Zone', 
      desc: 'Global timezone converter and meeting planner. Designed to simplify scheduling across different continents, this tool provides a visual timeline of overlapping business hours. Users can quickly save favorite locations and share meeting links with automatic local time detection, preventing missed calls due to miscalculations.', 
      isLocked: true, 
      link: '#' 
    },
    { 
      src: '/web-service-three.jpg', 
      title: 'PassGen', 
      desc: 'Secure local password generator utility. Operating entirely in the browser without server communication, it generates cryptographically strong passwords on the fly. It includes customizable parameters for length, character sets, and phonetic readability, ensuring users can create robust passwords that meet any strict enterprise policy.', 
      isLocked: true, 
      link: '#' 
    },
    { 
      src: '/mobile-service.jpg', // Placeholder image fallback
      title: 'CSS Playgrounds', 
      desc: 'An experimental sandbox for advanced CSS techniques and micro-interactions. This module demonstrates complex grid layouts, fluid typography, and modern CSS properties like subgrid and container queries. It serves as a living laboratory for testing cross-browser compatibility and pushing the boundaries of what is possible without JavaScript.', 
      isLocked: true, 
      link: '#' 
    },
    { 
      src: '/mobile-service-2.jpg', // Placeholder image fallback
      title: '3D WebGL Labs', 
      desc: 'A creative coding environment exploring Three.js and WebGL implementations. By rendering interactive 3D models and particle systems directly in the browser, this project pushes performance limits. It explores shader programming and physics simulations to create deeply immersive digital experiences that captivate users.', 
      isLocked: true, 
      link: '#' 
    }
  ];

  const handlePrev = () => {
    setCurrentIndex(prev => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    // max index depends on how many items we show. For safety, allow scrolling until the last item.
    setCurrentIndex(prev => Math.min(featuresList.length - 1, prev + 1));
  };

  return (
    <section className="section free-features-section" id="features" ref={sectionRef}>
      <div className="container">
        <div className="services-header" style={{ textAlign: 'left', display: 'flex', flexDirection: 'column' }}>
          <div className="section-header-top ff-label-anim" style={{ marginBottom: '1rem', opacity: 0.5, overflow: 'hidden' }}>
            <AnimatedText text="Labs" as="span" className="section-header-label type-label" splitType="chars" duration={0.8} stagger={0.02} delay={0} />
          </div>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
            <h2 className="hs-intro-title type-heading-md ff-title-anim" style={{ margin: 0, color: '#fff', overflow: 'hidden' }}>
              <AnimatedText text="What I'm Learning" as="span" splitType="chars" colorfulAppearance={true} duration={0.8} stagger={0.02} delay={0.2} />
            </h2>
            
            <div className="carousel-controls" style={{ display: 'flex', gap: '0.8rem' }}>
              <button 
                onClick={handlePrev} 
                disabled={currentIndex === 0}
                className={`carousel-btn ${currentIndex === 0 ? 'disabled' : ''}`}
                aria-label="Previous item"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <button 
                onClick={handleNext} 
                disabled={currentIndex === featuresList.length - 1}
                className={`carousel-btn ${currentIndex === featuresList.length - 1 ? 'disabled' : ''}`}
                aria-label="Next item"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
          
          <p className="type-body ff-desc-anim" style={{ margin: 0, opacity: 0.7, maxWidth: '600px' }}>
            Exploring new ideas, tools, and technologies.
          </p>
        </div>

        <div className="ff-carousel-viewport">
          <div className="ff-carousel-track" style={{ transform: `translateX(calc(${currentIndex} * -1 * (var(--slide-width) + 2rem)))` }}>
            {featuresList.map((item, idx) => {
              const content = (
                <>
                  <div className="ff-image-col" style={item.src.includes('.svg') ? { backgroundColor: 'white' } : {}}>
                    <img 
                      src={item.src} 
                      alt={item.title} 
                      className={`ff-image-inner ${item.isLocked ? 'locked-img' : ''}`}
                      style={item.src.includes('.svg') ? { width: '100%', height: 'auto', objectFit: 'contain', padding: '2rem' } : undefined}
                    />
                    {item.isLocked && (
                      <div className="ff-locked-overlay">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                          <path d="M7 11V7a5 5 0 0110 0v4"></path>
                        </svg>
                        <span>Coming Soon</span>
                      </div>
                    )}
                  </div>
                  <div className="ff-text-content">
                    <h3 className="ff-item-title">{item.title}</h3>
                    <p className="ff-item-desc">{item.desc}</p>
                  </div>
                </>
              );

              return item.isLocked ? (
                <div key={idx} className="ff-item-wrapper is-locked">
                  {content}
                </div>
              ) : (
                <a key={idx} href={item.link} target="_blank" rel="noopener noreferrer" className="ff-item-wrapper is-unlocked">
                  {content}
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

