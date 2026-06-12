"use client";
import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

import HeroWebGLBackground from './HeroWebGLBackground';
import AnimatedText from './AnimatedText';
import './HeroSection.css';

export default function HeroSection({ masterPinRef }: { masterPinRef?: React.RefObject<HTMLDivElement | null> }) {
  const container = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const triggerElement = masterPinRef?.current || '.portal-master-pin';

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerElement, // Use passed ref to completely avoid selector issues
        start: 'top top',
        end: '+=250%',
        scrub: 2.5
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
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 1.5, delay: 4.5, ease: 'power3.out' }
    );

    // Scroll to discover bounce animation
    gsap.to('.mobile-bottom-value', {
      y: 10,
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
      duration: 1,
      delay: 5 // Start bouncing after entrance animation finishes
    });

    const mobileChars = gsap.utils.toArray('.mobile-hero-text .animate-item');

    // Scroll Depth Exit Animations (executes over the first 60% of scrub distance)
    tl.to('.hero-bg-text', { scale: 2.5, opacity: 0, ease: 'power2.in', duration: 6 })
      .to('.hero-text-left', { xPercent: -150, opacity: 0, ease: 'power2.inOut', duration: 6 }, "<")
      .to('.hero-text-right', { xPercent: 150, opacity: 0, ease: 'power2.inOut', duration: 6 }, "<")
      .to(mobileChars, { 
        opacity: 0, 
        scale: () => 1 + Math.random(),
        x: () => (Math.random() - 0.5) * 150,
        y: () => (Math.random() - 0.5) * 150 + 50,
        rotationZ: () => (Math.random() - 0.5) * 90,
        rotationX: () => (Math.random() - 0.5) * 180,
        ease: 'power3.inOut', 
        duration: 6,
        stagger: { amount: 3, from: 'random' }
      }, "<")
      .to('.hero-bottom-col', { yPercent: 150, opacity: 0, ease: 'power3.in', duration: 1.5 }, "<")
      .to('.mobile-hero-bottom-bar', { yPercent: 150, opacity: 0, ease: 'power2.inOut', duration: 6 }, "<")
      .to({}, { duration: 4 }, "<");
  }, { scope: container });

  return (
    <div className="hero-fluid" ref={container} id="home">
      <HeroWebGLBackground />
      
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
          <span className="mobile-bottom-value" style={{ textTransform: 'uppercase', letterSpacing: '0.2em', opacity: 0.5, fontSize: '0.6rem' }}>Scroll to discover ↓</span>
        </div>
      </div>

      <div className="hero-bottom-bar desktop-only-bottom">
        <div className="hero-bottom-col"><a href="#services" className="hero-bottom-value link-hover hover-yellow">Freelance Developer</a></div>
        <div className="hero-bottom-col"><span className="hero-bottom-value link-hover hover-blue" style={{ cursor: 'default' }}>Jakarta, Indonesia</span></div>
        <div className="hero-bottom-col"><a href="mailto:stevenmulya@gmail.com" className="hero-bottom-value link-hover hover-green">stevenmulya@gmail.com</a></div>
        <div className="hero-bottom-col"><a href="https://wa.me/6287773298907" target="_blank" rel="noopener noreferrer" className="hero-bottom-value link-hover hover-red">+6287773298907</a></div>
      </div>
    </div>
  );
}
