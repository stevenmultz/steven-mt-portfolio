"use client";

import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import AnimatedText from './AnimatedText';
import MobileDropdownText from './MobileDropdownText';
import './SelectedWorksSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const WORKS_DATA = [
  {
    id: 1,
    title: "Gohte Architecture",
    logo: "/logo-gohte.png",
    invertLogo: true,
    category: "Architecture & Interior Design",
    role: "Full-Stack Engineer",
    collab: "UI/UX Design by Jeremy Aditya",
    tech: "Next.js, Supabase, Vercel",
    description: "A sleek, high-performance portfolio website built for a premium Indonesian architecture and interior design firm, featuring a custom admin panel.",
    link: "https://www.andrewgohte.com/",
    video: "/video-gohte.mp4"
  },
  {
    id: 2,
    title: "Daune",
    logo: "/logo-daune.png",
    invertLogo: true,
    category: "Body Oil Brand — Malaysia",
    role: "Web Developer",
    collab: "UI/UX Design by Davinc Studio",
    tech: "WordPress, PHP",
    description: "A responsive, visually striking WordPress website developed for a Malaysian body oil brand, translating high-fidelity UI/UX designs into a premium digital storefront.",
    link: "https://daune.my/",
    video: "/video-daune.mp4"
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
    description: "A comprehensive enterprise platform for an industrial steel company, equipped with a custom design system, an advanced admin suite, and robust supply chain integration features.",
    link: "https://hutamamajusukses.com/",
    video: "/video-hms.mp4"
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

    // Add snapping for the entire section
    ScrollTrigger.create({
      trigger: '.sticky-cards-wrapper',
      start: 'top top',
      end: 'bottom bottom',
      snap: {
        snapTo: 1 / (cards.length - 1),
        duration: { min: 0.3, max: 0.6 }, // Smoother snap for mobile
        delay: 0.15, // Less sensitive to slight touch lifts
        ease: 'power3.inOut' // Very smooth ease
      }
    });

    // Unique entrance animation for the section title
    gsap.fromTo('.section-title-anim',
      { opacity: 0, y: 100 },
      {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: 'power4.out',
        stagger: 0.1,
        scrollTrigger: {
          trigger: '.works-title-container',
          start: 'top 85%',
        }
      }
    );

  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="works" className="sticky-works-section bg-black">
      
      <div className="container works-title-container" style={{ paddingBottom: '8rem', paddingTop: '4rem', zIndex: 10, position: 'relative', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: '2rem' }}>
        <div>
          <div className="section-header-top section-title-anim" style={{ marginBottom: '1rem', opacity: 0.5 }}>
            <span className="section-header-label type-label">Selected Projects</span>
          </div>
          <h2 className="hs-intro-title type-title section-title-anim" style={{ marginBottom: 0, color: 'white', overflow: 'hidden' }}>
            <AnimatedText text="Recent Freelance Works." as="span" splitType="chars" colorfulAppearance={true} duration={1.2} stagger={0.03} />
          </h2>
        </div>
        <div className="works-quick-links section-title-anim">
          <a href="https://www.andrewgohte.com/" target="_blank" rel="noopener noreferrer" className="works-quick-link">GOHTE</a>
          <span className="works-link-separator">/</span>
          <a href="https://daune.my/" target="_blank" rel="noopener noreferrer" className="works-quick-link">DAUNE</a>
          <span className="works-link-separator">/</span>
          <a href="https://hutamamajusukses.com/" target="_blank" rel="noopener noreferrer" className="works-quick-link">HUTAMAMAJUSUKSES</a>
        </div>
      </div>

      <div className="sticky-cards-wrapper">
        {WORKS_DATA.map((work, index) => (
          <div key={work.id} className="sticky-card">
            
            {/* Full background video with gradient overlay */}
            <div className="sticky-card-bg">
              <video 
                src={work.video}
                autoPlay
                loop
                muted
                playsInline
                className="sticky-image"
                style={{ objectFit: 'cover', width: '100%', height: '100%' }}
              />
              <div className="sticky-overlay"></div>
            </div>

            {/* Content inside the card */}
            <div className="sticky-card-content container">
              
              <div className="sticky-content-inner">
                
                {/* Left Column: Identity & Tags */}
                <div className="sticky-col-left card-anim-element">
                  <div className="sticky-meta">
                    <span className="sticky-index">0{index + 1}</span>
                    <span className="sticky-category">{work.category}</span>
                  </div>

                  <div className="sticky-title-wrapper">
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
                    <h2 className="sticky-title type-heading-md" style={{ margin: 0 }}>
                      {work.title}
                      <span className="sticky-role type-body">— {work.role}</span>
                    </h2>
                  </div>

                  <div className="sticky-tags">
                    <span className="sticky-tag">{work.role}</span>
                    <span className="sticky-tag">{work.tech}</span>
                  </div>
                </div>

                {/* Middle Column: Description */}
                <div className="sticky-col-mid card-anim-element">
                  <MobileDropdownText text={work.description} className="sticky-desc type-body" maxLength={80} />
                </div>
                
                {/* Right Column: Actions */}
                <div className="sticky-col-right card-anim-element">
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
