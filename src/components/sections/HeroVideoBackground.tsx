"use client";

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { HERO_VIDEO_PROJECTS as projects } from '@/constants/data';

export default function HeroVideoBackground() {
  const [isMobile, setIsMobile] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isInView, setIsInView] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Double-buffering state for seamless memory-safe video transitions
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([null, null]);
  const [bufferState, setBufferState] = useState({
    activeBuffer: 0,
    src0: projects[0].video,
    src1: ''
  });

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
        setCurrentIndex((prevIndex) => {
          const nextIndex = (prevIndex + 1) % projects.length;
          
          setBufferState(prev => {
            const nextBuffer = 1 - prev.activeBuffer;
            return {
              ...prev,
              activeBuffer: nextBuffer,
              [`src${nextBuffer}`]: projects[nextIndex].video
            };
          });

          return nextIndex;
        });
      }, 4000); // 4 seconds per video gives a nice steady rhythm
    }, 2000);

    return () => {
      clearTimeout(delayTimer);
      if (interval) clearInterval(interval);
    };
  }, [isInView]);

  // Handle Play/Pause logic for the double buffers
  useEffect(() => {
    const activeVid = videoRefs.current[bufferState.activeBuffer];
    const inactiveVid = videoRefs.current[1 - bufferState.activeBuffer];

    if (activeVid) {
      activeVid.play().catch(() => console.log('play error'));
    }

    if (inactiveVid) {
      // Wait for the CSS crossfade transition (1s) to finish before pausing and clearing the inactive video
      const t = setTimeout(() => {
        inactiveVid.pause();
        inactiveVid.removeAttribute('src');
        inactiveVid.load(); // Flush memory
      }, 1000);
      return () => clearTimeout(t);
    }
  }, [bufferState.activeBuffer]);

  return (
    <div ref={containerRef} className="hero-video-wrapper" style={{ overflow: 'hidden', position: 'relative', width: '100%', height: '100%', backgroundColor: '#050505' }}>
      
      {/* Buffer 0 */}
      <video
        ref={el => { videoRefs.current[0] = el; }}
        src={bufferState.src0 || undefined}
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
          opacity: bufferState.activeBuffer === 0 ? 0.4 : 0,
          filter: 'grayscale(100%) contrast(150%) brightness(50%)',
          pointerEvents: 'none',
          transition: 'opacity 1s cubic-bezier(0.4, 0, 0.2, 1)'
        }}
      />

      {/* Buffer 1 */}
      <video
        ref={el => { videoRefs.current[1] = el; }}
        src={bufferState.src1 || undefined}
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
          opacity: bufferState.activeBuffer === 1 ? 0.4 : 0,
          filter: 'grayscale(100%) contrast(150%) brightness(50%)',
          pointerEvents: 'none',
          transition: 'opacity 1s cubic-bezier(0.4, 0, 0.2, 1)'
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
                  fontWeight: 500,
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
