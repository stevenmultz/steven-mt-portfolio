"use client";
import React, { useRef, useState, useEffect, Fragment } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Draggable } from 'gsap/Draggable';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, Draggable);

import Image from 'next/image';
import BitmapAsterisk from '@/components/ui/BitmapAsterisk';
import HeroVideoBackground from '../sections/HeroVideoBackground';
import AnimatedText from '../ui/AnimatedText';
import './HeroSection.css';
import { ALL_PROJECT_IMAGES } from '@/constants/data';
import MonochromeObjects3D, { threeDStreamState } from '../3d/MonochromeObjects3D';

const splitTextToWords = (text: string) => {
  const words = text.split(' ');
  
  return words.map((word, wordIndex) => (
    <React.Fragment key={wordIndex}>
      <span className="grad-char" style={{ display: 'inline-block', opacity: 0 }}>
        {word}
      </span>
      {wordIndex < words.length - 1 && (
        <span className="grad-char" style={{ display: 'inline-block', opacity: 0, whiteSpace: 'pre' }}>
          {' '}
        </span>
      )}
    </React.Fragment>
  ));
};



export default function HeroSection({ masterPinRef }: { masterPinRef?: React.RefObject<HTMLDivElement | null> }) {
  const container = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const triggerElement = masterPinRef?.current || '.portal-master-pin';

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerElement, // Use passed ref to completely avoid selector issues
        start: 'top top',
        end: '+=1000%', // Increased back to 1000% to accommodate the hold duration at the end
        scrub: 3
      }
    });

    // Hero entrance animation (runs once on load)
    gsap.fromTo('.hero-bg-text', 
      { opacity: 0, scale: 0.8 },
      { opacity: 0.2, scale: 1, duration: 1.5, delay: 6.5, ease: 'power3.out' }
    );

    // Entrance sequence on load
    // 1. Logo
    gsap.fromTo('.hero-portfolio-logo-zoom',
      { opacity: 0, scale: 0 },
      { opacity: 1, scale: 1, duration: 0.8, delay: 5.8, ease: 'back.out(1.5)' }
    );

    // 2. Text "a portfolio by steven mulya"
    gsap.fromTo('.hero-portfolio-text-fade',
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.15, delay: 6.0, ease: 'power3.out' }
    );

    // 3. "worked with"
    gsap.fromTo('.chosen-by-anim',
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1.0, delay: 6.4, ease: 'power3.out' }
    );

    gsap.fromTo('.hero-bottom-bar', 
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1.5, delay: 6.5, ease: 'power3.out' }
    );

    gsap.fromTo('.mobile-hero-bottom-bar', 
      { opacity: 0 },
      { opacity: 1, duration: 1.5, delay: 6.5, ease: 'power3.out' }
    );

    // Scroll to discover pulse (beeping) animation
    gsap.to('.mobile-bottom-value', {
      opacity: 0.2,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
      duration: 1,
      delay: 7.5 // Start pulsing after entrance animation finishes
    });



    // Add a pause before animations start so the hero stays in place for a bit when scrolling begins (requires a few scrolls)
    tl.to({}, { duration: 8 }); // Increased from 5 to make hero text stay much longer

    // Scroll Depth Exit Animations (executes over the first part of scrub distance)
    tl.fromTo('.hero-bg-text', { scale: 1, opacity: 0.2 }, { scale: 2.5, opacity: 0, ease: 'power2.in', duration: 2, immediateRender: false })
      .to('.desktop-hero-text .animate-item', { 
        opacity: 0, 
        y: -50,
        scale: 0.5,
        color: 'var(--color-accent)', // fire color
        stagger: 0.03, 
        ease: 'power2.in', 
        duration: 1.5, 
        immediateRender: false 
      }, "<")
      .to('.mobile-only-hero-title .animate-item', { 
        opacity: 0, 
        y: -50,
        scale: 0.5,
        color: 'var(--color-accent)', // fire color
        stagger: 0.03, 
        ease: 'power2.in', 
        duration: 1.5, 
        immediateRender: false 
      }, "<")
      .fromTo('.mobile-hero-bottom-bar', { opacity: 1 }, { opacity: 0, ease: 'power2.inOut', duration: 2, immediateRender: false }, "<")
      .fromTo('.chosen-by-anim', { opacity: 1 }, { opacity: 0, ease: 'power2.in', duration: 2, immediateRender: false }, "<")
      .fromTo(['.hero-portfolio-text-fade', '.hero-portfolio-logo-zoom'], { opacity: 1 }, { opacity: 0, duration: 1.5, ease: 'power2.in', immediateRender: false }, "<");

    // Phase 2: Shrink video box until it disappears
    tl.to('.hero-media-container', {
      scale: 0,
      opacity: 0,
      ease: 'power3.in',
      duration: 3
    })
    .fromTo('.hero-media-ghost', 
      { scale: 1, opacity: 0.2 }, 
      { scale: 0, opacity: 0, stagger: 0.15, ease: 'power3.in', duration: 3, immediateRender: false }, 
      "<0.15"
    );

    // Phase 2.5: Type Intro Texts line by line and fade out sequentially
    const chars1 = gsap.utils.toArray('.hero-intro-text-1 .grad-char');
    const chars2 = gsap.utils.toArray('.hero-intro-text-2 .grad-char');
    const chars3 = gsap.utils.toArray('.hero-intro-text-3 .grad-char');
    const chars4 = gsap.utils.toArray('.hero-intro-text-4 .grad-char');

    // 3D Objects coming from outside to inside (Fast then slowmo)
    tl.fromTo('.monochrome-3d-wrapper', 
      { opacity: 0 }, 
      { 
        opacity: 1, 
        duration: 1.5, 
        ease: 'power2.out',
        onStart: () => {
          gsap.fromTo(threeDStreamState,
            { speedMultiplier: 30 },
            { speedMultiplier: 1, duration: 2.5, ease: 'power3.out', overwrite: true }
          );
        }
      }, "-=0.5");

    // Text 1: "Hi, I'm Steven."
    tl.to(chars1, { opacity: 1, stagger: 0.015, ease: 'none', duration: 0.5 }, "-=1") 
      .to('.hero-intro-text-1', { opacity: 0, duration: 0.5 }, "+=3");
      
    // Text 2: "Website Developer based in Jakarta."
    tl.to(chars2, { opacity: 1, stagger: 0.015, ease: 'none', duration: 0.5 })
      .to('.hero-intro-text-2', { opacity: 0, duration: 0.5 }, "+=3");

    // Text 3: "Open to remote roles and freelance projects worldwide."
    tl.to(chars3, { opacity: 1, stagger: 0.015, ease: 'none', duration: 0.5 })
      .to('.hero-intro-text-3', { opacity: 0, duration: 0.5 }, "+=3");

    // Text 4: "Explore my portfolio and projects."
    tl.to(chars4, { opacity: 1, stagger: 0.015, ease: 'none', duration: 0.5 })
      .to('.hero-intro-text-4', { opacity: 0, duration: 0.5 }, "+=3")
      .to('.monochrome-3d-wrapper', { opacity: 0, scale: 0.5, duration: 1.5, ease: 'power2.in' }, "-=0.5");

    // Phase 4: Fade out the center logo to transition cleanly to the next section
    tl.to('.hero-center-logo', {
      opacity: 0,
      scale: 0.8,
      duration: 2,
      ease: 'power3.inOut'
    });

    // Center logo subtle infinite rotation and fade in
    gsap.fromTo('.hero-center-logo', 
      { opacity: 0, scale: 0, rotation: -90 },
      { opacity: 1, scale: 1, rotation: 0, duration: 2.5, ease: 'back.out(1.5)', delay: 4.5 }
    );
    const logoRot = gsap.to('.logo-symbol-huge', {
      rotation: 360,
      duration: 60,
      repeat: -1,
      ease: 'none'
    });
    const ringRot = gsap.to('.circular-text-ring', {
      rotation: -360,
      duration: 40,
      repeat: -1,
      ease: 'none'
    });

    ScrollTrigger.create({
      trigger: triggerElement,
      start: 'top bottom',
      end: '+=1000%',
      onLeave: () => { logoRot.pause(); ringRot.pause(); },
      onEnterBack: () => { logoRot.play(); ringRot.play(); },
      onEnter: () => { logoRot.play(); ringRot.play(); },
      onLeaveBack: () => { logoRot.pause(); ringRot.pause(); },
    });

    gsap.fromTo('.circular-char',
      { opacity: 0, scale: 0, y: 10 },
      { opacity: 0.8, scale: 1, y: 0, duration: 0.5, stagger: 0.02, ease: 'back.out(2)', delay: 5.5 }
    );

  }, { scope: container });

  return (
    <div 
      ref={container}
      className="hero-section"
      style={{
        position: 'relative',
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        background: '#050505'
      }}
    >
      {/* Monochrome Ghost Echoes */}
      <div className="hero-media-ghost" style={{ zIndex: 3, backgroundColor: '#ffffff' }}></div>
      <div className="hero-media-ghost" style={{ zIndex: 2, backgroundColor: '#888888' }}></div>
      <div className="hero-media-ghost" style={{ zIndex: 1, backgroundColor: '#333333' }}></div>

      <div className="hero-media-container">
        <div className="hero-video-wrapper" style={{ width: '100%', height: '100%' }}>
          <HeroVideoBackground />
        </div>
      </div>

      <div className="hero-intro-text-container type-intro" style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 20,
        color: '#fff',
        textAlign: 'center',
        letterSpacing: '0.02em',
        width: '90vw',
        maxWidth: '800px',
        pointerEvents: 'none',
        display: 'block',
        height: '100px',
        mixBlendMode: 'difference'
      }}>
        <div className="hero-intro-text-line hero-intro-text-1">
          {splitTextToWords("Hi, I'm Steven.")}
        </div>
        <div className="hero-intro-text-line hero-intro-text-2">
          {splitTextToWords("Website Developer based in Jakarta.")}
        </div>
        <div className="hero-intro-text-line hero-intro-text-3">
          {splitTextToWords("Open to remote roles and freelance projects worldwide.")}
        </div>
        <div className="hero-intro-text-line hero-intro-text-4">
          {splitTextToWords("Explore my portfolio and projects.")}
        </div>
      </div>

      <MonochromeObjects3D />

      <div className="hero-center-portfolio-text" style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 10,
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        fontFamily: 'var(--font-heading)',
        fontSize: 'clamp(0.9rem, 1.5vw, 1.2rem)',
        color: 'white',
        pointerEvents: 'none',
        whiteSpace: 'nowrap'
      }}>
        <span className="hero-portfolio-text-fade" style={{ fontWeight: 400, opacity: 0.8 }}>a Portfolio by</span>
        <span className="hero-portfolio-logo-zoom" style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
          <BitmapAsterisk size={20} />
        </span>
        <span className="hero-portfolio-text-fade" style={{ fontWeight: 400, opacity: 0.8 }}>Steven Mulya</span>
      </div>


    </div>
  );
}
