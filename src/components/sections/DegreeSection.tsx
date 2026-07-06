import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import AnimatedText from '../ui/AnimatedText';
import './DegreeSection.css';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const COLLEGE_IMAGES = [
  '/certificate-aws-fundamentals.jpg',
  '/flutter-homepage.png',
  '/videotron-jetson.jpg',
  '/mechanical-trigger.jpg',
  '/certificate-python.png',
  '/flutter-landingpage.png',
  '/videotron-deadpanel.jpg',
  '/certificate-internship.jpg',
  '/flutter-detailpage.png',
  '/videotron-training-asset.jpg'
];

export default function DegreeSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    gsap.fromTo('.degree-label-anim', 
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out', scrollTrigger: { trigger: containerRef.current, start: 'top 85%' } }
    );
  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="degree" className="bg-black" style={{ paddingTop: 'clamp(4rem, 10vw, 6rem)', paddingBottom: 'clamp(4rem, 10vw, 6rem)', overflow: 'hidden' }}>
      <div className="container" style={{ marginBottom: '3rem', textAlign: 'left' }}>
        <div className="section-header-top degree-label-anim" style={{ marginBottom: 'clamp(0.5rem, 2vw, 1rem)', opacity: 0, overflow: 'hidden', display: 'flex', justifyContent: 'flex-start' }}>
          <AnimatedText text="Behind the Degree" as="span" className="section-header-label type-label" splitType="chars" duration={0.8} stagger={0.02} delay={0} />
        </div>
        <h2 className="degree-label-anim" style={{ marginBottom: 0, color: 'white', opacity: 0, overflow: 'hidden', fontFamily: 'var(--font-heading)', fontWeight: 'normal', WebkitFontSmoothing: 'none', WebkitTextStroke: '0.5px currentColor', letterSpacing: '1px', fontSize: 'var(--font-size-h5-desktop)' }}>
          <AnimatedText text="Bachelor of Engineering · Computer Engineering · Bina Nusantara University · 2025" as="span" splitType="chars" colorfulAppearance={true} duration={0.8} stagger={0.02} delay={0.2} />
        </h2>
      </div>

      <div className="degree-marquee-container">
        <div className="degree-marquee-track">
          <div className="marquee-group">
            {COLLEGE_IMAGES.map((src, idx) => (
              <div key={idx} className="degree-marquee-item">
                <img src={src} alt={`College project ${idx}`} draggable={false} />
              </div>
            ))}
          </div>
          <div className="marquee-group">
            {COLLEGE_IMAGES.map((src, idx) => (
              <div key={idx} className="degree-marquee-item">
                <img src={src} alt={`College project ${idx}`} draggable={false} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
