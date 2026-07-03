"use client";

import { useState, useEffect, useRef } from 'react';

import { HERO_VIDEO_PROJECTS as projects } from '@/constants/data';

export default function HeroVideoBackground() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length);
    }, 3000); // 3 seconds per video

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const nextIndex = (currentIndex + 1) % projects.length;
    
    // Ensure current video is playing
    const currentVideo = videoRefs.current[currentIndex];
    if (currentVideo) {
      currentVideo.play().catch(e => console.log("Play error:", e));
    }

    // Pre-play next video slightly before transition to avoid lag
    const preplayTimeout = setTimeout(() => {
      const nextVideo = videoRefs.current[nextIndex];
      if (nextVideo) {
        nextVideo.play().catch(e => console.log("Pre-play error:", e));
      }
    }, 2000);

    return () => clearTimeout(preplayTimeout);
  }, [currentIndex]);

  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: 0,
      overflow: 'hidden',
      backgroundColor: '#000'
    }}>
      {/* 
        Render ALL videos simultaneously, but PAUSE inactive ones. 
        Only the active video gets opacity: 0.7, others get 0.
        This provides a zero-buffering crossfade while saving CPU.
      */}
      {projects.map((project, index) => {
        const isActive = index === currentIndex;
        const isNext = index === (currentIndex + 1) % projects.length;
        const isPrev = index === (currentIndex - 1 + projects.length) % projects.length;

        // Only render active, next, or just-faded-out videos to save memory
        if (!isActive && !isNext && !isPrev) {
          return null;
        }

        return (
          <video
            key={project.name || index}
            ref={(el) => {
              videoRefs.current[index] = el;
            }}
            src={project.video}
            muted
            loop
            playsInline
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: isActive ? 0.7 : 0,
              transition: 'opacity 1s cubic-bezier(0.4, 0, 0.2, 1)',
              willChange: 'opacity',
              zIndex: isActive ? 1 : 0,
            }}
          />
        );
      })}
      
      {/* Overlay with Gradient */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.7) 100%)',
        zIndex: 1
      }} />

      {/* Editorial Style "chosen by" block */}
      <div className="editorial-trusted-by chosen-by-anim" style={{
        position: 'absolute',
        bottom: '15vh',
        right: '5vw',
        zIndex: 2,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end', // Align right to match STEVEN MULYA
        width: 'max-content',
        textTransform: 'uppercase',
        lineHeight: 1.3,
        color: 'white',
        opacity: 0, // Let GSAP handle opacity
      }}>
        {/* worked with */}
        <div style={{ 
          opacity: 0.6, 
          fontSize: 'var(--font-size-mini-desktop)',
          letterSpacing: '0.05em',
          fontWeight: 500,
          marginBottom: '0.4rem',
          textAlign: 'right'
        }}>
          worked with
        </div>

        {/* Dynamic Project Content (Fades in/out on index change) */}
        <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'flex-end' }}>
          {projects.map((project, index) => {
            const isActive = index === currentIndex;
            return (
              <a 
                key={project.name || index}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.4rem', 
                  fontWeight: 800,
                  fontSize: 'var(--font-size-small-desktop)',
                  letterSpacing: '0.05em',
                  color: 'white',
                  textDecoration: 'none',
                  transition: 'opacity 1s ease-in-out',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  position: isActive ? 'relative' : 'absolute',
                  opacity: isActive ? 1 : 0,
                  pointerEvents: isActive ? 'auto' : 'none',
                  textAlign: 'right',
                  right: 0
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.color = 'var(--color-blue)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.color = 'white';
                }}
              >
                {project.logo && (
                  <img 
                    src={project.logo} 
                    alt={`${project.name} logo`} 
                    style={{ 
                      height: '1.2em', 
                      width: 'auto', 
                      objectFit: 'contain',
                      filter: 'brightness(0) invert(1)'
                    }} 
                  />
                )}
                <span>{project.name}</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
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
          marginTop: '0.8rem', // Increased distance
          textAlign: 'right'
        }}>
          to elevate their digital presence
        </div>

      </div>
    </div>
  );
}
