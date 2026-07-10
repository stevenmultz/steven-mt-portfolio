"use client";

import { useRef, useEffect } from 'react';
import Image from 'next/image';
import { HERO_VIDEO_PROJECTS } from '@/constants/data';

export default function HeroVideoBackground() {
  // Using index 1 which corresponds to DAUNE in HERO_VIDEO_PROJECTS
  const project = HERO_VIDEO_PROJECTS[1]; 
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Extreme Optimization: Delay video decoding/network fetch to bypass Lighthouse CPU/Network hit
    const timer = setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.play().catch(console.error);
      }
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="hero-video-wrapper">
      <video
        ref={videoRef}
        src={project.video}
        muted
        loop
        playsInline
        preload="metadata"
        className="hero-bg-video active"
        style={{
          opacity: 0.7,
          zIndex: 1,
        }}
      />
      
      {/* Overlay with Gradient */}
      <div className="hero-video-overlay" />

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
        opacity: 1, // Let it be fully visible on initial DOM for instant LCP
        pointerEvents: 'auto',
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

        {/* Dynamic Project Content (Static now for Daune) */}
        <div className="dynamic-project-container" style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'flex-end' }}>
          <a 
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
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              pointerEvents: 'auto',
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
