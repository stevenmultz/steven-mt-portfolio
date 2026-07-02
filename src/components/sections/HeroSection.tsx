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
        color: '#ff4500', // fire color
        stagger: 0.03, 
        ease: 'power2.in', 
        duration: 1.5, 
        immediateRender: false 
      }, "<")
      .to('.mobile-only-hero-title .animate-item', { 
        opacity: 0, 
        y: -50,
        scale: 0.5,
        color: '#ff4500', // fire color
        stagger: 0.03, 
        ease: 'power2.in', 
        duration: 1.5, 
        immediateRender: false 
      }, "<")
      .fromTo('.mobile-hero-bottom-bar', { opacity: 1 }, { opacity: 0, ease: 'power2.inOut', duration: 2, immediateRender: false }, "<")
      .fromTo('.chosen-by-anim', { opacity: 1 }, { opacity: 0, ease: 'power2.in', duration: 2, immediateRender: false }, "<")
      .to(['.hero-portfolio-text-fade', '.hero-portfolio-logo-zoom'], { opacity: 0, duration: 1.5, ease: 'power2.in', immediateRender: false }, "<");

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

    // (Removed logo zoom animation per user request)

    // Increased hold time for all text lines from +=2 to +=4
    tl.to(chars1, { opacity: 1, stagger: 0.015, ease: 'none', duration: 0.5 }, "-=1")
      .to('.hero-intro-text-1', { opacity: 0, duration: 0.5 }, "+=4") 
      .to(chars2, { opacity: 1, stagger: 0.015, ease: 'none', duration: 0.5 })
      .to('.hero-intro-text-2', { opacity: 0, duration: 0.5 }, "+=4")
      .to(chars3, { opacity: 1, stagger: 0.015, ease: 'none', duration: 0.5 })
      .to('.hero-intro-text-3', { opacity: 0, duration: 0.5 }, "+=4")
      .to(chars4, { opacity: 1, stagger: 0.015, ease: 'none', duration: 0.5 })
      .to('.hero-intro-text-4', { opacity: 0, duration: 0.5 }, "+=4")
      .to('.hero-context-title', { opacity: 1, y: -20, duration: 1, ease: 'power2.out' }); 

    // Phase 3: Pop out scattered images rapidly from left to right
    const scatteredImgs = gsap.utils.toArray('.scatter-wrapper') as HTMLElement[];
    // Sort them by their left style property so they pop in from left to right
    scatteredImgs.sort((a, b) => parseFloat(a.style.left) - parseFloat(b.style.left));
    
    tl.to(scatteredImgs, {
      scale: 1,
      opacity: 1,
      stagger: 0.1, 
      ease: 'back.out(1.5)',
      duration: 1.5
    });

    // Hold the scattered images on screen for a while before unpinning
    tl.to({}, { duration: 8 });

    // Phase 4: Fade out the center logo, scattered images, and context title to transition cleanly to the next section
    tl.to(['.scatter-wrapper', '.hero-context-title', '.hero-center-logo'], {
      opacity: 0,
      scale: 0.8,
      duration: 2,
      stagger: 0.05,
      ease: 'power3.inOut'
    });

    // Make scattered image wrappers draggable, raising z-index on drag
    Draggable.create('.scatter-wrapper', {
      type: "x,y",
      bounds: container.current,
      edgeResistance: 0.65,
      onPress: function() {
        // Bring to front when dragged
        gsap.set(this.target, { zIndex: 50 });
      },
      onRelease: function() {
        // Return to normal zIndex (but slightly higher so it stays above others it passed)
        gsap.set(this.target, { zIndex: 10 });
      }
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
      onLeaveBack: () => { logoRot.pause(); ringRot.pause(); }
    });

    gsap.fromTo('.circular-char',
      { opacity: 0, scale: 0, y: 10 },
      { opacity: 0.8, scale: 1, y: 0, duration: 0.5, stagger: 0.02, ease: 'back.out(2)', delay: 5.5 }
    );

  }, { scope: container });

  return (
    <div className="hero-fluid" ref={container} id="home">
      {/* Ant-Man Shrink Ghosts */}
      <div className="hero-media-ghost" />
      <div className="hero-media-ghost" />
      <div className="hero-media-ghost" />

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
        <div className="hero-intro-text-line hero-intro-text-1" style={{ position: 'absolute', width: '100%', top: '50%', transform: 'translateY(-50%)', left: 0, fontWeight: 500 }}>
          {splitTextToWords("Hi, I'm Steven.")}
        </div>
        <div className="hero-intro-text-line hero-intro-text-2" style={{ position: 'absolute', width: '100%', top: '50%', transform: 'translateY(-50%)', left: 0, fontWeight: 500 }}>
          {splitTextToWords("Website Developer based in Jakarta.")}
        </div>
        <div className="hero-intro-text-line hero-intro-text-3" style={{ position: 'absolute', width: '100%', top: '50%', transform: 'translateY(-50%)', left: 0, fontWeight: 500 }}>
          {splitTextToWords("Open to remote roles and freelance projects worldwide.")}
        </div>
        <div className="hero-intro-text-line hero-intro-text-4" style={{ position: 'absolute', width: '100%', top: '50%', transform: 'translateY(-50%)', left: 0, fontWeight: 500 }}>
          {splitTextToWords("Explore my portfolio and projects.")}
        </div>
        
        <div className="hero-context-title" style={{ position: 'absolute', width: '100%', top: '50%', transform: 'translateY(20px)', left: 0, fontFamily: 'var(--font-heading)', fontSize: 'var(--text-heading-sm-desktop)', fontWeight: 'normal', WebkitFontSmoothing: 'none', WebkitTextStroke: '1px white', letterSpacing: '2px', textAlign: 'center', pointerEvents: 'none', zIndex: 40, opacity: 0, color: '#fff', mixBlendMode: 'difference' }}>
          Academic Projects &amp; Certificates
        </div>
      </div>

      {ALL_PROJECT_IMAGES.map((item, i) => {
        // To guarantee they never go off screen and are distributed perfectly evenly, 
        // we map the 21 items to a 7 column x 3 row conceptual grid covering the safe area (20% to 80%).
        const cols = 7;
        const rows = 3;
        
        const col = i % cols;
        const row = Math.floor(i / cols);
        
        // Base positions evenly spaced. Shift slightly left (15 to 75) to counter visual right-heaviness.
        // Base top compressed (25 to 70) to prevent bottom overflow.
        const baseLeft = 15 + (col * (60 / (cols - 1))); // 15% to 75%
        const baseTop = 25 + (row * (45 / (rows - 1))); // 25% to 70%
        
        // Add random jitter within the cell to make it look scattered instead of like a strict table
        // We use a high frequency multiplier to ensure uniform distribution of jitter
        const pseudoRandom1 = Math.abs(Math.sin(i * 123.456)) % 1;
        const pseudoRandom2 = Math.abs(Math.cos(i * 987.654)) % 1;
        const pseudoRandom3 = Math.abs(Math.sin(i * 333.333)) % 1;
        const pseudoRandom4 = Math.abs(Math.cos(i * 555.555)) % 1;
        
        const leftJitter = (pseudoRandom1 - 0.5) * (60 / cols); // +/- half cell width
        const topJitter = (pseudoRandom2 - 0.5) * (45 / rows); // +/- half cell height
        
        let left = baseLeft + leftJitter;
        let top = baseTop + topJitter;
        
        // Portrait (Flutter) images tend to look bad if cut off at the bottom. 
        // Force them into the upper/middle half of the screen.
        if (item.src.includes('flutter')) {
          if (top > 50) {
            top = 100 - top; // Mirror it upwards
          }
          top = Math.min(top, 50); // Hard clamp just in case
        }

        // Randomize sizes completely to prevent any grid-based visual weight bias
        const width = 120 + (pseudoRandom3 * 60); // 120px to 180px
        const rotation = ((pseudoRandom4 - 0.5) * 70); // -35deg to +35deg
        
        // Convert to fixed decimal strings to prevent React hydration mismatch between Node and Browser
        // Strict clamps to absolutely guarantee they never go off screen
        const finalTop = Math.max(15, Math.min(75, top)).toFixed(2); 
        const finalLeft = Math.max(10, Math.min(85, left)).toFixed(2); 
        const finalWidth = width.toFixed(2);
        const finalRotation = rotation.toFixed(2);
        
        return (
          <div 
            key={i}
            data-index={i}
            className="scatter-wrapper" 
            style={{
              top: `${finalTop}%`,
              left: `${finalLeft}%`,
              width: `clamp(80px, 20vw, ${finalWidth}px)`,
              transform: `translate(-50%, -50%) rotate(${finalRotation}deg)`
            }}
          >
            <Image 
              src={item.src} 
              className="scatter-img" 
              alt={item.title}
              width={200}
              height={200}
              quality={60}
              style={{ objectFit: 'cover' }}
            />
            <div className="scatter-label">{item.title}</div>
          </div>
        );
      })}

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
        <span className="hero-portfolio-text-fade" style={{ fontFamily: "var(--font-geist-pixel-square), sans-serif", fontWeight: 'bold', letterSpacing: '0.05em' }}>Steven Mulya</span>
      </div>


    </div>
  );
}
