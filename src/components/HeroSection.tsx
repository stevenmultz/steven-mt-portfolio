"use client";
import React, { useRef, useState, useEffect, Fragment } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Draggable } from 'gsap/Draggable';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, Draggable);

import HeroAuroraBackground from './HeroAuroraBackground';
import HeroWebGLBackground from './HeroWebGLBackground';
import HeroVideoBackground from './HeroVideoBackground';
import AnimatedText from './AnimatedText';
import './HeroSection.css';

const splitTextToChars = (text: string) => {
  const words = text.split(' ');
  
  return words.map((word, wordIndex) => (
    <React.Fragment key={wordIndex}>
      <span style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
        {word.split('').map((char, charIndex) => (
          <span key={`${wordIndex}-${charIndex}`} className="grad-char" style={{ display: 'inline-block', opacity: 0 }}>
            {char}
          </span>
        ))}
      </span>
      {wordIndex < words.length - 1 && (
        <span className="grad-char" style={{ display: 'inline-block', opacity: 0, whiteSpace: 'pre' }}>
          {' '}
        </span>
      )}
    </React.Fragment>
  ));
};

const ALL_PROJECT_IMAGES = [
  { src: '/mechanical-trigger-1.jpg', title: 'Pure Hardware Automation: Microprocessor-Free Ambient Light Curtain Controller via Custom PCB' },
  { src: '/mechanical-trigger.jpg', title: 'Pure Hardware Automation: Microprocessor-Free Ambient Light Curtain Controller via Custom PCB' },
  { src: '/flutter-homepage.png', title: 'End-to-End IoT Weather Station: Real-Time Environmental Monitoring with ESP32, Firebase, and Flutter' },
  { src: '/flutter-landingpage.png', title: 'End-to-End IoT Weather Station: Real-Time Environmental Monitoring with ESP32, Firebase, and Flutter' },
  { src: '/flutter-searchcitypage.png', title: 'End-to-End IoT Weather Station: Real-Time Environmental Monitoring with ESP32, Firebase, and Flutter' },
  { src: '/flutter-detailpage.png', title: 'End-to-End IoT Weather Station: Real-Time Environmental Monitoring with ESP32, Firebase, and Flutter' },
  { src: '/flutter-newspage.png', title: 'End-to-End IoT Weather Station: Real-Time Environmental Monitoring with ESP32, Firebase, and Flutter' },
  { src: '/weatherstation.jpg', title: 'End-to-End IoT Weather Station: Real-Time Environmental Monitoring with ESP32, Firebase, and Flutter' },
  { src: '/videotron-deadpanel-detect.jpg', title: 'Edge AI Vision System: Automated Videotron Anomaly Detection with Jetson Nano, Roboflow, and Telegram' },
  { src: '/videotron-jetson.jpg', title: 'Edge AI Vision System: Automated Videotron Anomaly Detection with Jetson Nano, Roboflow, and Telegram' },
  { src: '/videotron-webcam.jpg', title: 'Edge AI Vision System: Automated Videotron Anomaly Detection with Jetson Nano, Roboflow, and Telegram' },
  { src: '/videotron-training-asset.jpg', title: 'Edge AI Vision System: Automated Videotron Anomaly Detection with Jetson Nano, Roboflow, and Telegram' },
  { src: '/videotron-deadpanel.jpg', title: 'Edge AI Vision System: Automated Videotron Anomaly Detection with Jetson Nano, Roboflow, and Telegram' },
  { src: '/videotron-notif-telegram.jpg', title: 'Edge AI Vision System: Automated Videotron Anomaly Detection with Jetson Nano, Roboflow, and Telegram' },
  { src: '/videotron-monitor-jetson.jpg', title: 'Edge AI Vision System: Automated Videotron Anomaly Detection with Jetson Nano, Roboflow, and Telegram' },
  { src: '/certificate-internship.jpg', title: '"Certificate of Internship" by NTT DATA' },
  { src: '/certificate-aws-fundamentals.jpg', title: '"AWS Services Fundamentals" by SimpleLearn' },
  { src: '/certificate-aws-beginner.jpg', title: '"AWS for Beginners" by SimpleLearn' },
  { src: '/certificate-python.png', title: '"Python" by Kaggle' },
  { src: '/certificate-intro-programming.png', title: '"Intro to Programming" by Kaggle' },
  { src: '/certificate-web-responsive-design.jpg', title: '"Responsive Web Design" by FreeCodeCamp' }
];

export default function HeroSection({ masterPinRef }: { masterPinRef?: React.RefObject<HTMLDivElement | null> }) {
  const container = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<{src: string, title: string} | null>(null);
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
      { opacity: 0.2, scale: 1, duration: 1.5, delay: 3, ease: 'power3.out' }
    );

    gsap.fromTo(['.welcome-text-anim', '.chosen-by-anim'],
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1.5, delay: 1, ease: 'power3.out' }
    );

    gsap.fromTo('.hero-bottom-bar', 
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1.5, delay: 4.5, ease: 'power3.out' }
    );

    gsap.fromTo('.mobile-hero-bottom-bar', 
      { opacity: 0 },
      { opacity: 1, duration: 1.5, delay: 4.5, ease: 'power3.out' }
    );

    // Scroll to discover pulse (beeping) animation
    gsap.to('.mobile-bottom-value', {
      opacity: 0.2,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
      duration: 1,
      delay: 5 // Start pulsing after entrance animation finishes
    });



    // Add a pause before animations start so the hero stays in place for a bit when scrolling begins (requires a few scrolls)
    tl.to({}, { duration: 8 }); // Increased from 5 to make hero text stay much longer

    // Scroll Depth Exit Animations (executes over the first part of scrub distance)
    tl.fromTo('.hero-bg-text', { scale: 1, opacity: 0.2 }, { scale: 2.5, opacity: 0, ease: 'power2.in', duration: 2 })
      .fromTo('.hero-text-left', { xPercent: 0, opacity: 1 }, { xPercent: -150, opacity: 0, ease: 'power2.inOut', duration: 2 }, "<")
      .fromTo('.hero-text-right', { xPercent: 0, opacity: 1 }, { xPercent: 150, opacity: 0, ease: 'power2.inOut', duration: 2 }, "<")
      .fromTo('.mobile-only-hero-title', { opacity: 1, scale: 1, y: 0 }, { 
        opacity: 0, 
        scale: 0.8, 
        y: -30,
        ease: 'power2.inOut', 
        duration: 2
      }, "<")
      .fromTo('.mobile-hero-bottom-bar', { opacity: 1 }, { opacity: 0, ease: 'power2.inOut', duration: 2 }, "<")
      .fromTo('.welcome-text-anim, .chosen-by-anim', { opacity: 1 }, { opacity: 0, ease: 'power2.in', duration: 2 }, "<");

    // Phase 2: Shrink video box until it disappears
    tl.to('.hero-media-container', {
      scale: 0,
      opacity: 0,
      ease: 'power3.in',
      duration: 3
    });

    // Phase 2.5: Type Intro Texts line by line and fade out sequentially
    const chars1 = gsap.utils.toArray('.hero-intro-text-1 .grad-char');
    const chars2 = gsap.utils.toArray('.hero-intro-text-2 .grad-char');
    const chars3 = gsap.utils.toArray('.hero-intro-text-3 .grad-char');
    const chars4 = gsap.utils.toArray('.hero-intro-text-4 .grad-char');
    const chars5 = gsap.utils.toArray('.hero-intro-text-5 .grad-char');
    const chars6 = gsap.utils.toArray('.hero-intro-text-6 .grad-char');
    const chars7 = gsap.utils.toArray('.hero-intro-text-7 .grad-char');
    const chars8 = gsap.utils.toArray('.hero-intro-text-8 .grad-char');

    // Increased hold time for all text lines from +=2 to +=4
    tl.to(chars1, { opacity: 1, stagger: 0.015, ease: 'none', duration: 0.5 }, "-=1")
      .to('.hero-intro-text-1', { opacity: 0, duration: 0.5 }, "+=4") 
      .to(chars2, { opacity: 1, stagger: 0.015, ease: 'none', duration: 0.5 })
      .to('.hero-intro-text-2', { opacity: 0, duration: 0.5 }, "+=4")
      .to(chars3, { opacity: 1, stagger: 0.015, ease: 'none', duration: 0.5 })
      .to('.hero-intro-text-3', { opacity: 0, duration: 0.5 }, "+=4")
      .to(chars4, { opacity: 1, stagger: 0.015, ease: 'none', duration: 0.5 })
      .to('.hero-intro-text-4', { opacity: 0, duration: 0.5 }, "+=4")
      .to(chars5, { opacity: 1, stagger: 0.015, ease: 'none', duration: 0.5 })
      .to('.hero-intro-text-5', { opacity: 0, duration: 0.5 }, "+=4")
      .to(chars6, { opacity: 1, stagger: 0.015, ease: 'none', duration: 0.5 })
      .to('.hero-intro-text-6', { opacity: 0, duration: 0.5 }, "+=4")
      .to(chars7, { opacity: 1, stagger: 0.015, ease: 'none', duration: 0.5 })
      .to('.hero-intro-text-7', { opacity: 0, duration: 0.5 }, "+=4")
      .to(chars8, { opacity: 1, stagger: 0.015, ease: 'none', duration: 0.5 })
      .to('.hero-intro-text-8', { opacity: 0, duration: 0.5 }, "+=4"); 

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
    tl.to({}, { duration: 10 });

    // End of timeline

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
      },
      onClick: function() {
        const indexStr = this.target.getAttribute('data-index');
        if (indexStr !== null) {
          setSelectedImage(ALL_PROJECT_IMAGES[parseInt(indexStr)]);
        }
      }
    });

    // Center logo subtle infinite rotation and fade in
    gsap.fromTo('.hero-center-logo', 
      { opacity: 0, scale: 0, rotation: -90 },
      { opacity: 1, scale: 1, rotation: 0, duration: 2.5, ease: 'back.out(1.5)', delay: 1 }
    );
    gsap.to('.logo-symbol-huge', {
      rotation: 360,
      duration: 60,
      repeat: -1,
      ease: 'none'
    });

  }, { scope: container });

  const handleMouseMove = (e: React.MouseEvent) => {
    // Calculate normalized mouse position (-1 to 1)
    const { clientX, clientY } = e;
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    const normalizedX = (clientX - centerX) / centerX;
    const normalizedY = (clientY - centerY) / centerY;
    
    // Tilt the center logo based on mouse position
    gsap.to('.hero-center-logo', {
      rotationX: -normalizedY * 35, // max 35 deg tilt
      rotationY: normalizedX * 35,
      transformPerspective: 1000,
      duration: 0.8,
      ease: 'power3.out'
    });
  };

  const handleMouseLeave = () => {
    // Reset tilt when mouse leaves the hero section
    gsap.to('.hero-center-logo', {
      rotationX: 0,
      rotationY: 0,
      duration: 1.5,
      ease: 'elastic.out(1, 0.5)' // Bounce back to center
    });
  };

  return (
    <div className="hero-fluid" ref={container} id="home" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      <div className="hero-media-container">
        <div className="hero-video-wrapper" style={{ width: '100%', height: '100%' }}>
          <HeroVideoBackground />
        </div>
      </div>

      <div className="hero-intro-texts" style={{
        position: 'absolute',
        top: '60%',
        left: '50%',
        transform: 'translate(-50%, 0)',
        zIndex: 20,
        color: '#fff',
        fontSize: 'clamp(0.9rem, 2vw, 1.3rem)',
        textAlign: 'center',
        lineHeight: 1.6,
        letterSpacing: '0.02em',
        width: '90vw',
        maxWidth: '800px',
        pointerEvents: 'none',
        display: 'block',
        height: '100px',
        textShadow: '0 2px 10px rgba(0,0,0,0.5)'
      }}>
        <div className="hero-intro-text-line hero-intro-text-1" style={{ position: 'absolute', width: '100%', top: 0, left: 0, fontWeight: 500 }}>
          {splitTextToChars("Hi, I'm Steven.")}
        </div>
        <div className="hero-intro-text-line hero-intro-text-2" style={{ position: 'absolute', width: '100%', top: 0, left: 0, fontWeight: 500 }}>
          {splitTextToChars("A full-stack developer based in Jakarta.")}
        </div>
        <div className="hero-intro-text-line hero-intro-text-3" style={{ position: 'absolute', width: '100%', top: 0, left: 0, fontWeight: 500 }}>
          {splitTextToChars("I hold a degree in Computer Engineering (Embedded Systems)")}
        </div>
        <div className="hero-intro-text-line hero-intro-text-4" style={{ position: 'absolute', width: '100%', top: 0, left: 0, fontWeight: 500 }}>
          {splitTextToChars("from Bina Nusantara University.")}
        </div>
        <div className="hero-intro-text-line hero-intro-text-5" style={{ position: 'absolute', width: '100%', top: 0, left: 0, fontWeight: 500 }}>
          {splitTextToChars("Currently open to full-time remote roles worldwide,")}
        </div>
        <div className="hero-intro-text-line hero-intro-text-6" style={{ position: 'absolute', width: '100%', top: 0, left: 0, fontWeight: 500 }}>
          {splitTextToChars("as well as freelance collaborations.")}
        </div>
        <div className="hero-intro-text-line hero-intro-text-7" style={{ position: 'absolute', width: '100%', top: 0, left: 0, fontWeight: 500 }}>
          {splitTextToChars("Feel free to look around my portfolio.")}
        </div>
        <div className="hero-intro-text-line hero-intro-text-8" style={{ position: 'absolute', width: '100%', top: 0, left: 0, fontWeight: 500 }}>
          {splitTextToChars("academic projects and certificates")}
        </div>
      </div>

      {ALL_PROJECT_IMAGES.map((item, i) => {
        // Organic pseudo-random scatter layout (Golden angle)
        const angle = (i * 137.5) * (Math.PI / 180);
        const radius = 8 + (i * 1.5); // Spread them out organically
        
        let top = 50 + (Math.sin(angle) * (radius * 0.8)); 
        const left = 50 + (Math.cos(angle) * (radius * 1.2)); 
        
        // Portrait (Flutter) images tend to look bad if cut off at the bottom. 
        // Force them into the upper/middle half of the screen.
        if (item.src.includes('flutter')) {
          if (top > 55) {
            top = 100 - top; // Mirror it upwards
          }
          top = Math.min(top, 55); // Hard clamp just in case
        }

        // Randomize sizes but keep them modest so they don't hit edges
        const width = 120 + (Math.abs(Math.sin(i)) * 60); // 120px to 180px
        const rotation = (Math.sin(i * 10) * 35); // -35deg to 35deg
        
        // Convert to fixed decimal strings to prevent React hydration mismatch between Node and Browser
        // Strict clamps to absolutely guarantee they never go off screen
        const finalTop = Math.max(15, Math.min(85, top)).toFixed(2); 
        const finalLeft = Math.max(12, Math.min(88, left)).toFixed(2); 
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
              width: `${finalWidth}px`,
              transform: `translate(-50%, -50%) rotate(${finalRotation}deg)`
            }}
          >
            <img 
              src={item.src} 
              className="scatter-img" 
              alt={item.title} 
            />
            <div className="scatter-label">{item.title}</div>
          </div>
        );
      })}

      <div className="hero-center-logo">
        <span className="logo-symbol-huge">✱</span>
      </div>

      <div className="hero-floating-text hero-text-left desktop-hero-text">
        <AnimatedText text="A PORTFOLIO BY" splitType="chars" as="div" delay={3.5} duration={1.5} stagger={0.05} colorfulAppearance={true} />
      </div>
      <div className="hero-floating-text hero-text-right desktop-hero-text">
        <AnimatedText text="STEVEN MULYA" splitType="chars" as="div" delay={4.2} duration={1.2} stagger={0.03} colorfulAppearance={true} />
      </div>
      
      {/* EXCLUSIVE MOBILE TITLE (Strictly positioned at the top) */}
      <div className="mobile-absolute-title mobile-only-hero-title">
        <div className="mobile-absolute-subtitle">
          <AnimatedText text="A PORTFOLIO BY" splitType="chars" as="div" delay={1.5} duration={1.5} stagger={0.05} colorfulAppearance={true} />
        </div>
        <div className="mobile-absolute-name">
          <AnimatedText text="STEVEN MULYA" splitType="chars" as="div" delay={2.2} duration={1.2} stagger={0.03} colorfulAppearance={true} />
        </div>
      </div>

      {selectedImage && (
        <div 
          style={{
            position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
            backgroundColor: 'rgba(0,0,0,0.9)', zIndex: 9999999, // extremely high z-index to cover navbar
            display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center',
            backdropFilter: 'blur(10px)', opacity: 0, animation: 'fadeInSmooth 0.3s forwards',
            pointerEvents: 'auto'
          }}
          // Removed onClick here so clicking the background DOES NOT close it, as requested
        >
          <button 
            style={{
              position: 'absolute', top: '2rem', right: '2rem',
              background: 'none', border: 'none', color: 'white', fontSize: '3rem', cursor: 'pointer',
              zIndex: 99999999, fontWeight: 300, lineHeight: 1
            }}
            onClick={() => setSelectedImage(null)}
          >×</button>
          <img 
            src={selectedImage.src} 
            alt={selectedImage.title} 
            style={{
              maxWidth: '90%', maxHeight: '80%', objectFit: 'contain',
              boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
              borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)'
            }}
          />
          <div style={{
            color: 'white', marginTop: '1.5rem', fontSize: 'clamp(1rem, 1.5vw, 1.5rem)',
            fontWeight: 500, letterSpacing: '0.05em', textAlign: 'center', maxWidth: '80%',
            textShadow: '0 2px 10px rgba(0,0,0,0.5)'
          }}>
            {selectedImage.title}
          </div>
        </div>
      )}
    </div>
  );
}
