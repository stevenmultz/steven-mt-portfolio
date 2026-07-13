"use client";

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { HERO_VIDEO_PROJECTS as projects } from '@/constants/data';

export default function HeroVideoBackground() {
  const [isMobile, setIsMobile] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isInView, setIsInView] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView) return; 
    
    let interval: NodeJS.Timeout;
    const delayTimer = setTimeout(() => {
      interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length);
      }, 3000); 
    }, 2000);

    return () => {
      clearTimeout(delayTimer);
      if (interval) clearInterval(interval);
    };
  }, [isInView]);

  return (
    <div ref={containerRef} className="hero-video-wrapper" style={{ overflow: 'hidden', position: 'relative', width: '100%', height: '100%' }}>
      {/* Background Video (Duo Tone B&W, Darker) */}
      <video
        src="/homehero.mp4"
        autoPlay
        loop
        muted
        playsInline
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: 0,
          opacity: 0.4, // Reduced opacity for a much darker feel
          filter: 'grayscale(100%) contrast(150%) brightness(50%)', // True Black & White Duo Tone effect
          pointerEvents: 'none'
        }}
      />

      {/* Editorial Style "chosen by" block */}
      <div className="editorial-trusted-by chosen-by-anim" style={{
        position: 'absolute',
        bottom: '15dvh',
        right: 'var(--layout-padding-x)',
        zIndex: 50, 
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        width: 'max-content',
        textTransform: 'uppercase',
        lineHeight: 1.3,
        color: 'white',
        opacity: 1, // Dipertahankan 1 demi Zero-Delay LCP Score
        pointerEvents: 'auto', 
      }}>
        {/* worked with */}
        <div style={{ 
          opacity: 0.6, 
          fontSize: 'var(--font-size-mini-desktop)',
          letterSpacing: '0.05em',
          fontWeight: 500,
          marginBottom: '0.8rem',
          textAlign: 'right'
        }}>
          worked with
        </div>

        {/* Dynamic Project Content (Fades in/out on index change) */}
        <div className="dynamic-project-container" style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'flex-end' }}>
          {projects.map((project, index) => {
            const isActive = index === currentIndex;
            const isPrev = index === (currentIndex - 1 + projects.length) % projects.length;
            const yOffset = isActive ? '0' : (isPrev ? '-10px' : '15px');
            return (
              <a 
                key={project.name || index}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="dynamic-project-link"
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.4rem', 
                  fontWeight: 800,
                  fontSize: 'var(--font-size-small-desktop)',
                  letterSpacing: '0.05em',
                  color: 'white',
                  textDecoration: 'none',
                  transition: 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
                  cursor: isActive ? 'pointer' : 'default',
                  whiteSpace: 'nowrap',
                  position: isActive ? 'relative' : 'absolute',
                  opacity: isActive ? 1 : 0,
                  transform: `translateY(${yOffset})`,
                  pointerEvents: isActive ? 'auto' : 'none',
                  zIndex: isActive ? 100 : 0
                }}
                onMouseOver={(e) => {
                  if (isActive) e.currentTarget.style.color = 'var(--color-blue)';
                }}
                onMouseOut={(e) => {
                  if (isActive) e.currentTarget.style.color = 'white';
                }}
              >
                {project.logo && (
                  <Image 
                    src={project.logo} 
                    alt={`${project.name} logo`} 
                    width={100}
                    height={20}
                    style={{ 
                      height: '1.2em', 
                      width: 'auto', 
                      objectFit: 'contain',
                      filter: 'brightness(0) invert(1)',
                      pointerEvents: 'none'
                    }} 
                  />
                )}
                <span style={{ pointerEvents: 'none' }}>{project.name}</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, pointerEvents: 'none' }}>
                  <path d="M7 17l9.2-9.2M17 17V7H7"/>
                </svg>
              </a>
            );
          })}
        </div>

        {/* to elevate their digital presence */}
        <div style={{ 
          fontWeight: 400,
          fontSize: 'var(--font-size-mini-desktop)',
          letterSpacing: '0.15em',
          opacity: 0.7,
          marginTop: '0.8rem', 
          textAlign: 'right'
        }}>
          to elevate their digital presence
        </div>

      </div>
    </div>
  );
}
