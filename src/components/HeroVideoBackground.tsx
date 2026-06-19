"use client";

import { useState, useRef, useEffect } from 'react';

const projects = [
  { video: "/video-gohte.mp4", logo: "/logo-gohte.png", name: "GOHTE ARCHITECT", url: "https://instagram.com/gohte.architect" },
  { video: "/video-daune.mp4", logo: "/logo-daune.png", name: "DAUNE", url: "#" },
  { video: "/video-hms.mp4", logo: "/logo-hms.png", name: "HUTAMA MAJU SUKSES", url: "#" }
];

export default function HeroVideoBackground() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    if (videoRef.current) {
      videoRef.current.src = projects[currentIndex].video;
      videoRef.current.play().catch(err => console.log("Video play failed:", err));
      
      timeoutId = setTimeout(() => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length);
      }, 5000);
    }

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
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
      <style>{`
        @keyframes fadeInSmooth {
          0% {
            opacity: 0;
          }
          100% {
            opacity: 1;
          }
        }
      `}</style>
      
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: 0.7,
          transition: 'opacity 0.5s ease'
        }}
      />
      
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
      <div className="editorial-trusted-by" style={{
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
      }}>
        {/* chosen by */}
        <div style={{ 
          opacity: 0.6, 
          fontSize: 'clamp(0.45rem, 1vw, 0.65rem)',
          letterSpacing: '0.05em',
          fontWeight: 500,
          marginBottom: '0.4rem',
          textAlign: 'right'
        }}>
          chosen by
        </div>

        {/* Link Text */}
        <a 
          key={`link-${currentIndex}`}
          href={projects[currentIndex].url}
          target="_blank"
          rel="noopener noreferrer"
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.4rem', 
            fontWeight: 800,
            fontSize: 'clamp(0.6rem, 1.2vw, 0.9rem)',
            letterSpacing: '0.05em',
            color: 'white',
            textDecoration: 'none',
            transition: 'color 0.3s ease, transform 0.3s ease',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            animation: 'fadeInSmooth 0.8s cubic-bezier(0.22, 1, 0.36, 1) forwards',
            textAlign: 'right'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.color = 'var(--color-blue)';
            e.currentTarget.style.transform = 'translateX(-4px)'; // Move left on hover since it's right-aligned
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.color = 'white';
            e.currentTarget.style.transform = 'translateX(0)';
          }}
        >
          <span>{projects[currentIndex].name}</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
            <path d="M7 17l9.2-9.2M17 17V7H7"/>
          </svg>
        </a>

        {/* to elevate their digital presence */}
        <div style={{ 
          fontWeight: 400,
          fontSize: 'clamp(0.45rem, 1vw, 0.65rem)',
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
