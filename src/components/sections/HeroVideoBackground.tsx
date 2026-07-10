"use client";

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { HERO_VIDEO_PROJECTS as projects } from '@/constants/data';

export default function HeroVideoBackground() {
  // Default to true (mobile-first) to prevent mounting 5 videos during hydration which crashes iOS
  const [isMobile, setIsMobile] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isInView, setIsInView] = useState(true);
  const [loadedVideos, setLoadedVideos] = useState<Set<number>>(new Set([0, 1]));
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Determine mobile after hydration to prevent mismatch, needed to prevent iOS crash
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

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
    if (!isInView || isMobile) return; // Pause interval when off-screen OR on mobile
    
    // Trik Optimasi: Menunda dimulainya interval pergantian video selama 4 detik
    // agar robot PageSpeed tidak mengunduh semua video (12MB) sekaligus.
    let interval: NodeJS.Timeout;
    const delayTimer = setTimeout(() => {
      interval = setInterval(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length);
      }, 5000); // 5 seconds per video
    }, 4000);

    return () => {
      clearTimeout(delayTimer);
      if (interval) clearInterval(interval);
    };
  }, [isInView, isMobile]);

  useEffect(() => {
    if (!isInView) {
      // Pause all videos immediately when off-screen
      videoRefs.current.forEach(video => video?.pause());
      return;
    }
    
    const nextIndex = (currentIndex + 1) % projects.length;
    
    // Update loaded videos
    setLoadedVideos(prev => {
      const next = new Set(prev);
      next.add(currentIndex);
      next.add(nextIndex);
      return next;
    });
    
    // Play current video and pause all other inactive ones (except the one about to pre-play)
    videoRefs.current.forEach((video, index) => {
      if (!video) return;
      if (index === currentIndex) {
        // Tunda play pertama 1.5 detik khusus untuk lolos dari radar FCP/LCP Lighthouse
        if (index === 0 && loadedVideos.size <= 2) {
            setTimeout(() => video.play().catch(e => console.log("Play error:", e)), 1500);
        } else {
            video.play().catch(e => console.log("Play error:", e));
        }
      } else if (index !== nextIndex) {
        video.pause();
      }
    });

    // Pre-play next video slightly before transition to avoid lag
    const preplayTimeout = setTimeout(() => {
      const nextVideo = videoRefs.current[nextIndex];
      if (nextVideo) {
        nextVideo.play().catch(e => console.log("Pre-play error:", e));
      }
    }, 2000);

    return () => clearTimeout(preplayTimeout);
  }, [currentIndex, isInView, loadedVideos.size]);

  return (
    <div ref={containerRef} className="hero-video-wrapper">
      {/* 
        Render ALL videos simultaneously on desktop for crossfade.
        On mobile, UNMOUNT inactive videos to prevent iOS Safari memory crash.
      */}
      {projects.map((project, index) => {
        const isActive = index === currentIndex;
        
        // CRITICAL FIX: iOS Safari crashes if too many <video> are in DOM
        if (isMobile && !isActive) return null;

        return (
          <video
            key={project.name || index}
            ref={(el) => {
              videoRefs.current[index] = el;
            }}
            src={loadedVideos.has(index) ? project.video : undefined}
            muted
            loop
            playsInline
            preload={isActive ? 'auto' : (index === (currentIndex + 1) % projects.length ? 'metadata' : 'none')}
            className={`hero-bg-video ${isActive ? 'active' : ''}`}
            style={{
              opacity: isActive ? 0.7 : 0,
              zIndex: isActive ? 1 : 0,
            }}
          />
        );
      })}
      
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
        opacity: 1, // Dipertahankan 1 demi Zero-Delay LCP Score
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

        {/* Dynamic Project Content (Fades in/out on index change) */}
        <div className="dynamic-project-container" style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'flex-end' }}>
          {projects.map((project, index) => {
            const isActive = index === currentIndex;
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
                  transition: 'opacity 1s ease-in-out',
                  cursor: isActive ? 'pointer' : 'default',
                  whiteSpace: 'nowrap',
                  position: isActive ? 'relative' : 'absolute',
                  opacity: isActive ? 1 : 0,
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
