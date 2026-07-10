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
import './HeroSection.css';
import { ALL_PROJECT_IMAGES } from '@/constants/data';
import { threeDStreamState } from '@/store/threeState';
import dynamic from 'next/dynamic';

const MonochromeObjects3D = dynamic(() => import('../3d/MonochromeObjects3D'), { ssr: false });
const Laptop3D = dynamic(() => import('../3d/Laptop3D'), { ssr: false });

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
  
  // Deteksi mobile untuk mematikan WebGL (Mencegah OOM Crash di HP)
  const [isMobile, setIsMobile] = useState(true); // Default true (Mobile First) untuk SSR/Hydration
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 991);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useGSAP(() => {
    const triggerElement = masterPinRef?.current || '.portal-master-pin';

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerElement,
        start: 'top top',
        end: '+=400%',
        scrub: 1.5,
        onUpdate: (self) => {
          threeDStreamState.direction = self.direction;
        }
      }
    });

    // Hanya "a portfolio by steven mulya" yang mendapatkan efek masuk (fade in)
    // Delay 2.9s agar teks muncul sedikit lebih cepat, persis saat loading screen meledak dan memudar
    gsap.fromTo('.hero-center-portfolio-text',
      { opacity: 0 },
      { opacity: 1, duration: 1.5, delay: 2.9, ease: 'power2.inOut' }
    );

    tl.to({}, { duration: 3 });

    // Scroll Depth Exit Animations
    tl.fromTo('.chosen-by-anim', { opacity: 1 }, { opacity: 0, ease: 'power2.in', duration: 2, immediateRender: false })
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
    tl.fromTo(threeDStreamState, 
      { speedMultiplier: 30 }, 
      { speedMultiplier: 1, duration: 2.5, ease: 'power3.out' }, "-=0.5"
    )
    .fromTo('.monochrome-3d-wrapper', 
      { opacity: 0 }, 
      { opacity: 1, duration: 1.5, ease: 'power2.out' }, "<"
    );

    // Text 1: "Hi, I'm Steven."
    tl.to(chars1, { opacity: 1, stagger: 0.015, ease: 'none', duration: 0.5 }, "-=1") 
      .to('.hero-intro-text-1', { opacity: 0, duration: 0.5 }, "+=3");
      
    // Text 2: "Website Developer based in Jakarta."
    tl.to(chars2, { opacity: 1, stagger: 0.015, ease: 'none', duration: 0.5 })
      .to('.hero-intro-text-2', { opacity: 0, duration: 0.5 }, "+=3");

    // Text 3: "Open to remote roles and freelance projects worldwide."
    tl.to(chars3, { opacity: 1, stagger: 0.015, ease: 'none', duration: 0.5 })
      .to('.hero-intro-text-3', { opacity: 0, duration: 0.5 }, "+=3");

    // Text 4: "Explore my projects below."
    tl.to(chars4, { opacity: 1, stagger: 0.015, ease: 'none', duration: 0.5 })
      // Jeda sejenak untuk membiarkan teks terbaca penuh
      .to({}, { duration: 1.0 })
      // Teks explore mengecil dan memudar
      .to('.hero-intro-text-4', { opacity: 0, scale: 0.5, duration: 1.5, ease: 'power2.in' })
      // Akselerasi kubus dibalik (lambat ke cepat) menyerupai timing saat awal (cepat ke lambat)
      .to(threeDStreamState, { speedMultiplier: 30, duration: 2.5, ease: 'power3.in' }, "<")
      // Layar meredup di penghujung akselerasi tanpa jeda terlalu panjang
      .to('.monochrome-3d-wrapper', { opacity: 0, duration: 1.5, ease: 'power2.in' }, "-=1.0")
      // Memunculkan Laptop 3D (tanpa animasi scale DOM untuk mencegah WebGL ResizeObserver lag)
      .fromTo('.hero-laptop-3d', 
        { opacity: 0.001, xPercent: -50, yPercent: -50 }, 
        { opacity: 1, xPercent: -50, yPercent: -50, duration: 1.5, ease: 'power2.inOut' },
        "-=0.5"
      );

    // Phase 4: Fade out the center logo to transition cleanly to the next section
    tl.to('.hero-center-logo', {
      opacity: 0,
      scale: 0.8,
      duration: 2,
      ease: 'power3.inOut'
    });

    // Add empty space at the end of timeline to ensure pin holds until everything is gone
    tl.to({}, { duration: 4 });

    // Center logo subtle infinite rotation and fade in
    gsap.fromTo('.hero-center-logo', 
      { opacity: 1, scale: 0, rotation: -90 },
      { opacity: 1, scale: 1, rotation: 0, duration: 2.5, ease: 'back.out(1.5)', delay: 1.0, immediateRender: false }
    );

  }, { scope: container });

  return (
    <div 
      ref={container}
      className="hero-section"
      style={{
        position: 'relative',
        width: '100%',
        height: '100dvh',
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
        mixBlendMode: isMobile ? 'normal' : 'difference'
      }}>
        <div className="hero-intro-text-line hero-intro-text-1">
          {splitTextToWords("Hi, I'm Steven, a junior fullstack developer based in Jakarta.")}
        </div>
        <div className="hero-intro-text-line hero-intro-text-2">
          {splitTextToWords("Fresh graduate with a passion for building end-to-end web applications.")}
        </div>
        <div className="hero-intro-text-line hero-intro-text-3">
          {splitTextToWords("Open to remote full-time roles abroad or any collaboration opportunity.")}
        </div>
        <div className="hero-intro-text-line hero-intro-text-4">
          {splitTextToWords("Explore my projects below.")}
        </div>
      </div>

      {/* Hanya render WebGL jika BUKAN mobile untuk mencegah Crash Memory */}
      {!isMobile && (
        <>
          <div className="monochrome-3d-wrapper" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 15, opacity: 0 }}>
            <MonochromeObjects3D />
          </div>
          
          <div className="hero-laptop-3d" style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '500px',
            height: '500px',
            zIndex: 25,
            opacity: 0.001,
            pointerEvents: 'none'
          }}>
            <Laptop3D />
          </div>
        </>
      )}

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
