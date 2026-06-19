"use client";
import { useRef, useState, useEffect } from 'react';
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
  return text.split('').map((char, i) => (
    <span key={i} className="grad-char" style={{ display: 'inline-block', opacity: 0, whiteSpace: char === ' ' ? 'pre' : 'normal' }}>
      {char}
    </span>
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
  useGSAP(() => {
    const triggerElement = masterPinRef?.current || '.portal-master-pin';

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerElement, // Use passed ref to completely avoid selector issues
        start: 'top top',
        end: '+=600%',
        scrub: 1.5
      }
    });

    // Hero entrance animation (runs once on load)
    gsap.fromTo('.hero-bg-text', 
      { opacity: 0, scale: 0.8 },
      { opacity: 0.2, scale: 1, duration: 1.5, delay: 3, ease: 'power3.out' }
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

    const mobileChars = gsap.utils.toArray('.mobile-hero-text .animate-item');

    // Scroll Depth Exit Animations (executes over the first part of scrub distance)
    tl.to('.hero-bg-text', { scale: 2.5, opacity: 0, ease: 'power2.in', duration: 2 })
      .to('.hero-text-left', { xPercent: -150, opacity: 0, ease: 'power2.inOut', duration: 2 }, "<")
      .to('.hero-text-right', { xPercent: 150, opacity: 0, ease: 'power2.inOut', duration: 2 }, "<")
      .to(mobileChars, { 
        opacity: 0, 
        scale: 0.5, 
        y: -20,
        ease: 'power2.inOut', 
        duration: 2,
        stagger: { amount: 1, from: 'center' } 
      }, "<")
      .to('.mobile-hero-bottom-bar', { opacity: 0, ease: 'power2.inOut', duration: 2 }, "<")
      .to('.trusted-by-container', { opacity: 0, scale: 0.8, y: -50, ease: 'power2.in', duration: 2 }, "<");

    // Phase 2: Shrink video box until it disappears
    tl.to('.hero-media-container', {
      scale: 0,
      opacity: 0,
      ease: 'power3.in',
      duration: 3
    });

    // Phase 3: Pop out scattered images rapidly from left to right
    const scatteredImgs = gsap.utils.toArray('.scatter-wrapper') as HTMLElement[];
    // Sort them by their left style property so they pop in from left to right
    scatteredImgs.sort((a, b) => parseFloat(a.style.left) - parseFloat(b.style.left));
    
    tl.to(scatteredImgs, {
      scale: 1,
      opacity: 1,
      stagger: 0.05, 
      ease: 'back.out(1.5)',
      duration: 1
    });

    // Phase 4: Sweep ALL scatter images to the right
    tl.to('.scatter-wrapper', {
      x: window.innerWidth * 1.5, // All sweep right
      y: (i) => (Math.random() - 0.5) * 500, // slightly random vertical sweep
      opacity: 0,
      ease: 'power3.inOut',
      stagger: 0.02, // Add slight stagger for a sweeping wave effect
      duration: 1.5
    }, "+=1");
    // End of timeline    
    // Animate the entire content block appearing immersively
    tl.fromTo('.grad-slide-content', 
      { opacity: 0, scale: 0.8, filter: 'blur(10px)' },
      {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        ease: 'power3.out',
        duration: 1.5
      }
    );

    // Hold again
    tl.to({}, { duration: 1.5 });

    // Animate leaving the screen immersively
    tl.to('.grad-slide-content', {
      opacity: 0,
      scale: 1.5,
      filter: 'blur(10px)',
      ease: 'power2.in',
      duration: 1.5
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

  }, { scope: container });

  return (
    <div className="hero-fluid" ref={container} id="home">
      <div className="hero-media-container">
        <div className="hero-video-wrapper" style={{ width: '100%', height: '100%' }}>
          <HeroVideoBackground />
        </div>
      </div>

      {ALL_PROJECT_IMAGES.map((item, i) => {
        // Generate pseudo-random layout based on index
        const angle = (i * 137.5) * (Math.PI / 180); // Golden angle distribution
        const radius = 10 + (i * 1.2); // Tight radius to stay on screen (Max ~35%)
        
        // Elliptical mapping:
        // Center at 50% / 50%
        const top = 50 + (Math.sin(angle) * (radius * 0.8)); // Max dev ~28% (Top: 22% to 78%)
        const left = 50 + (Math.cos(angle) * (radius * 1.2)); // Max dev ~42% (Left: 8% to 92%)
        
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

      <div className="hero-floating-text hero-text-left desktop-hero-text">
        <AnimatedText text="A PORTFOLIO BY" splitType="chars" as="div" delay={3.5} duration={1.5} stagger={0.05} colorfulAppearance={true} />
      </div>
      <div className="hero-floating-text hero-text-right desktop-hero-text">
        <AnimatedText text="STEVEN MULYA" splitType="chars" as="div" delay={4.2} duration={1.2} stagger={0.03} colorfulAppearance={true} />
      </div>
      
      <div className="hero-floating-text mobile-hero-text">
        <div className="mobile-hero-subtitle">
          <AnimatedText text="A PORTFOLIO BY" splitType="chars" as="div" delay={3.5} duration={1.5} stagger={0.05} colorfulAppearance={true} />
        </div>
        <div className="mobile-hero-title">
          <AnimatedText text="STEVEN MULYA" splitType="chars" as="div" delay={4.2} duration={1.2} stagger={0.03} colorfulAppearance={true} />
        </div>
        <div className="mobile-hero-bottom-bar">
          <span className="mobile-bottom-value" style={{ textTransform: 'uppercase', letterSpacing: '0.2em', opacity: 0.5, fontSize: '0.6rem' }}>↓ Scroll to discover ↓</span>
        </div>
      </div>
    </div>
  );
}
