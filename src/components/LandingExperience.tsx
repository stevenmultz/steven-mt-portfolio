"use client";

import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './LandingExperience.css';

const GREETINGS = [
  "Hello",
  "Bonjour",
  "Hola",
  "Ciao",
  "Konnichiwa",
  "Halo"
];

export default function LandingExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isComplete, setIsComplete] = useState(false);

  // Use a slight delay before showing the first greeting to avoid FOUC
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Only run on client
    setIsReady(true);
  }, []);

  useGSAP(() => {
    if (!isReady) return;

    // Force scroll to top on reload/refresh
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    const tl = gsap.timeline({
      onComplete: () => setIsComplete(true)
    });

    const words = document.querySelectorAll('.le-greeting-word');

    if (words.length > 0) {
      // Flash each word quickly
      words.forEach((word, index) => {
        const isLast = index === words.length - 1;
        
        tl.set(word, { opacity: 1 })
          .to(word, { 
            opacity: isLast ? 1 : 0, 
            duration: isLast ? 0.8 : 0.15, // Last word stays longer
            ease: "none"
          });
      });

      // Fly up the last word
      tl.to(words[words.length - 1], { y: -100, opacity: 0, duration: 0.6, ease: 'power3.in' }, "+=0.2")
        // Slide the background up
        .to('.le-bg', { yPercent: -100, duration: 0.8, ease: 'expo.inOut' }, "-=0.4")
        // Cleanup container
        .to(containerRef.current, { opacity: 0, duration: 0.1 });
    }

  }, { scope: containerRef, dependencies: [isReady] });

  if (isComplete) return null;

  return (
    <div className="le-overlay" ref={containerRef}>
      <div className="le-bg"></div>
      <div className="le-greetings">
        {GREETINGS.map((word, i) => (
          <div key={i} className="le-greeting-word">
            {word}
          </div>
        ))}
      </div>
    </div>
  );
}
