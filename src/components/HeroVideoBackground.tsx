"use client";

import { useState, useRef, useEffect } from 'react';

const projects = [
  { video: "/video-gohte.mp4", logo: "/logo-gohte.svg", name: "GOHTE ARCHITECT", url: "https://instagram.com/gohte.architect" },
  { video: "/video-daune.mp4", logo: "/logo-daune.png", name: "DAUNE", url: "#" },
  { video: "/video-hms.mp4", logo: "/logo-hms.png", name: "HUTAMA MAJU SUKSES", url: "#" },
  { video: "/video-assurenex.mp4", logo: "/logo-assurenex.png", name: "ASSURENEX TRUSTEE", url: "#" },
  { video: "/video-dama.mp4", logo: "/logo-dama.png", name: "DAMA STUDIO", url: "#" }
];

export default function HeroVideoBackground() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    let fadeOutTimeoutId: NodeJS.Timeout;
    let changeIndexTimeoutId: NodeJS.Timeout;

    if (videoRef.current) {
      videoRef.current.src = projects[currentIndex].video;
      videoRef.current.play().catch(err => console.log("Video play failed:", err));
      
      // Fade in
      setIsFading(false);
      
      // Schedule next video
      changeIndexTimeoutId = setTimeout(() => {
        // Start fading out
        setIsFading(true);
        
        // Change index after fade out completes (800ms)
        fadeOutTimeoutId = setTimeout(() => {
          setCurrentIndex((prevIndex) => (prevIndex + 1) % projects.length);
        }, 800);
        
      }, 5000);
    }

    return () => {
      clearTimeout(changeIndexTimeoutId);
      clearTimeout(fadeOutTimeoutId);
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
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        @keyframes slideUpIn {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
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
          opacity: isFading ? 0 : 0.7,
          transition: 'opacity 0.8s ease-in-out'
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

      {/* Welcome Text Block */}
      <div className="editorial-welcome-text welcome-text-anim" style={{
        position: 'absolute',
        bottom: '15vh',
        left: '5vw',
        zIndex: 2,
        maxWidth: '350px',
        color: 'rgba(255,255,255,0.7)',
        fontSize: '12px',
        lineHeight: 1.6,
        letterSpacing: '0.02em',
        opacity: 0, // Let GSAP handle opacity
      }}>
        Welcome to my digital space. <br />
        Explore my portfolio, view my resume, <br />
        and let’s collaborate on your next project.


      </div>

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
        {/* work with */}
        <div style={{ 
          opacity: 0.6, 
          fontSize: 'clamp(0.45rem, 1vw, 0.65rem)',
          letterSpacing: '0.05em',
          fontWeight: 500,
          marginBottom: '0.4rem',
          textAlign: 'right'
        }}>
          work with
        </div>

        {/* Link Text */}
        <a 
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
            transition: 'color 0.3s ease, transform 0.3s ease, opacity 0.8s ease-in-out',
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            opacity: isFading ? 0 : 1,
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
          {projects[currentIndex].logo && (
            <img 
              src={projects[currentIndex].logo} 
              alt={`${projects[currentIndex].name} logo`} 
              style={{ 
                height: '1.2em', 
                width: 'auto', 
                objectFit: 'contain',
                filter: projects[currentIndex].name === "DAMA STUDIO" ? 'brightness(0) invert(1)' : 'none'
              }} 
            />
          )}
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
