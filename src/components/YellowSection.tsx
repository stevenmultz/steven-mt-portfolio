"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './YellowSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function YellowSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useGSAP(() => {
    if (imageRef.current && containerRef.current) {
      // 1. Immersive ScrollTrigger Fade In/Out and Zoom In/Out
      gsap.fromTo(imageRef.current,
        { opacity: 0, scale: 1.15 }, // Starts invisible and zoomed IN
        {
          opacity: 1,
          scale: 1, // Settles to normal size
          duration: 2.5,
          delay: 0.5, // Explicit delay so the user is already staring at the blank space before it appears
          ease: 'power3.out',
          scrollTrigger: {
            trigger: imageRef.current,
            start: 'top 65%', // Wait until the image is near the center of the screen to start the trigger
            end: 'bottom 20%',
            toggleActions: 'play reverse play reverse'
          }
        }
      );

      // 2. Cinematic parallax effect (vertical movement only)
      gsap.fromTo(imageRef.current,
        { y: -100 },
        {
          y: 100,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );
    }
  }, { scope: containerRef });

  return (
    <section className="profile-image-section" ref={containerRef}>
      {/* Invisible spacer boundary to build anticipation and create a smoother transition from the fading Hero */}
      <div className="invisible-spacer" style={{ height: '35vh', width: '100%', backgroundColor: 'transparent', pointerEvents: 'none' }}></div>
      
      <div className="profile-image-container">
        <img 
          ref={imageRef}
          src="/profile.jpg" 
          alt="Profile Portrait" 
          className="profile-full-img"
        />
        <div className="profile-image-overlay"></div>
      </div>
    </section>
  );
}
