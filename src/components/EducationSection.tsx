"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';
import './EducationSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const MEDIA_ITEMS = [
  { id: 1, type: 'image', src: '/project1.jpg', label: "College Life" },
  { id: 2, type: 'video', src: '/video001.mp4', label: "Internship Project" },
  { id: 3, type: 'image', src: '/project2.jpg', label: "Certificate 01" },
  { id: 4, type: 'video', src: '/video002.mp4', label: "Lab Work" },
  { id: 5, type: 'image', src: '/project3.jpg', label: "Certificate 02" },
];

export default function EducationSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const galleryContainerRef = useRef<HTMLDivElement>(null);
  const galleryScrollRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!sectionRef.current || !galleryContainerRef.current || !galleryScrollRef.current) return;

    // Horizontal Scroll Trigger for Gallery
    const panels = gsap.utils.toArray('.edu-gallery-item');
    
    const galleryTween = gsap.to(panels, {
      xPercent: -100 * (panels.length - 1),
      ease: "none",
      scrollTrigger: {
        trigger: galleryContainerRef.current,
        pin: true,
        start: "top top",
        scrub: 1,
        end: () => "+=" + (galleryScrollRef.current?.offsetWidth || 3000),
        invalidateOnRefresh: true,
      }
    });

    // Parallax effect for images/videos inside the panels
    panels.forEach((panel: any) => {
      const media = panel.querySelector('.edu-gallery-media');
      if (media) {
        gsap.to(media, {
          xPercent: 15,
          ease: "none",
          scrollTrigger: {
            trigger: galleryContainerRef.current,
            start: "top top",
            scrub: true,
            end: () => "+=" + (galleryScrollRef.current?.offsetWidth || 3000),
          }
        });
      }
    });

    // Typography fade up after gallery
    gsap.fromTo('.edu-text-anim', 
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.education-typography',
          start: 'top 85%',
        }
      }
    );

    return () => {
      galleryTween.kill();
    };
  }, { scope: sectionRef });

  return (
    <section className="education-section bg-black" ref={sectionRef}>
      
      {/* Pinned Horizontal Gallery Section */}
      <div className="edu-gallery-container" ref={galleryContainerRef}>
        
        <div className="edu-gallery-header">
          <span className="minimal-list-title">Journey & Experiences</span>
        </div>

        <div className="edu-gallery-scroll" ref={galleryScrollRef}>
          {MEDIA_ITEMS.map((item, index) => (
            <div key={item.id} className="edu-gallery-item">
              <div className="edu-gallery-card-wrapper">
                <div className="edu-gallery-card">
                  <div className="edu-media-wrapper">
                    {item.type === 'image' ? (
                      <Image 
                        src={item.src} 
                        alt={item.label} 
                        fill 
                        style={{ objectFit: 'cover' }}
                        className="edu-gallery-media"
                        priority={index === 0}
                      />
                    ) : (
                      <video 
                        src={item.src} 
                        autoPlay 
                        muted 
                        loop 
                        playsInline 
                        className="edu-gallery-media"
                      />
                    )}
                  </div>
                </div>
                
                <div className="edu-item-info">
                  <span className="edu-item-index">0{index + 1}</span>
                  <h3 className="edu-item-label">{item.label}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Typography Text at the bottom (shows after pin ends) */}
      <div className="container education-typography-container">
        <div className="education-typography">
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }} className="edu-text-anim">
            <Image src="/logo-binus.png" alt="Bina Nusantara" width={60} height={60} style={{ objectFit: 'contain', backgroundColor: 'white', padding: '10px', borderRadius: '12px' }} />
            <h2 className="edu-university" style={{ margin: 0 }}>Bina Nusantara University</h2>
          </div>
          
          <div className="edu-typography-details edu-text-anim">
            <div className="edu-degree-group">
              <span className="edu-major">Computer Engineering</span>
              <span className="edu-specialization">Embedded System</span>
            </div>
            <div className="edu-year-box">
              <span className="edu-year-label">Graduated</span>
              <span className="edu-year">Class of 2025</span>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
