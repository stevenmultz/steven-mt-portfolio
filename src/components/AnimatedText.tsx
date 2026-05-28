"use client";

import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface AnimatedTextProps {
  text: string;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  delay?: number;
  duration?: number;
  stagger?: number;
  splitType?: 'words' | 'lines' | 'chars';
  style?: React.CSSProperties;
}

export default function AnimatedText({
  text,
  as: Tag = 'p',
  className = '',
  delay = 0,
  duration = 1,
  stagger = 0.03,
  splitType = 'words',
  style
}: AnimatedTextProps) {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;
    
    const elements = containerRef.current.querySelectorAll('.animate-item');
    
    gsap.fromTo(elements,
      { yPercent: 100, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration,
        stagger,
        delay,
        ease: "power4.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    );
  }, { scope: containerRef });

  // Simple split implementation since we can't guarantee GSAP SplitText is available
  const renderSplit = () => {
    const handleToggle = (e: React.MouseEvent<HTMLSpanElement>) => {
      e.currentTarget.classList.toggle('active-color');
    };

    if (splitType === 'chars') {
      return text.split('').map((char, i) => (
        <span key={i} style={{ overflow: 'hidden', display: 'inline-block' }}>
          <span 
            className="animate-item" 
            style={{ display: 'inline-block', whiteSpace: char === ' ' ? 'pre' : 'normal' }}
            onClick={handleToggle}
          >
            {char}
          </span>
        </span>
      ));
    }
    
    if (splitType === 'words') {
      return text.split(' ').map((word, i) => (
        <span key={i} style={{ overflow: 'hidden', display: 'inline-block', marginRight: '0.25em' }}>
          <span className="animate-item" style={{ display: 'inline-block' }} onClick={handleToggle}>
            {word}
          </span>
        </span>
      ));
    }

    // Default to lines (naive split by \n)
    return text.split('\n').map((line, i) => (
      <span key={i} style={{ overflow: 'hidden', display: 'block' }}>
        <span className="animate-item" style={{ display: 'block' }} onClick={handleToggle}>
          {line}
        </span>
      </span>
    ));
  };

  return (
    <Tag ref={containerRef as any} className={className} style={style}>
      {renderSplit()}
    </Tag>
  );
}
