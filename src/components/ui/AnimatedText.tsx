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
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  as?: any;
  className?: string;
  delay?: number;
  duration?: number;
  stagger?: number;
  splitType?: 'words' | 'lines' | 'chars';
  style?: React.CSSProperties;
  colorfulAppearance?: boolean;
  toggleActions?: string;
}

export default function AnimatedText({
  text,
  as: Tag = 'p',
  className = '',
  delay = 0,
  duration = 1,
  stagger = 0.03,
  splitType = 'words',
  style,
  colorfulAppearance = false,
  toggleActions = "play none none reverse"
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
          toggleActions: toggleActions,
          onEnter: () => {
            if (colorfulAppearance) {
              const isMobileCheck = window.innerWidth <= 768;
              const colors = ['#ffffff', '#cccccc', '#999999', '#666666'];
              elements.forEach((el, i) => {
                const color = colors[i % 4];
                gsap.to(el, {
                  color: color,
                  textShadow: isMobileCheck ? 'none' : `0 10px 20px ${color}80`,
                  duration: 0.4,
                  delay: delay + (i * stagger),
                });
                gsap.to(el, {
                  color: 'white',
                  textShadow: 'none',
                  duration: 0.6,
                  delay: delay + (i * stagger) + 0.8,
                  clearProps: 'color,textShadow'
                });
              });
            }
          }
        }
      }
    );
  }, { scope: containerRef });

  // Simple split implementation since we can't guarantee GSAP SplitText is available
  const renderSplit = () => {
    const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;
    const effectiveSplitType = isMobile && splitType === 'chars' ? 'words' : splitType;

    const handleToggle = (e: React.MouseEvent<HTMLSpanElement>) => {
      e.currentTarget.classList.toggle('active-color');
    };

    if (effectiveSplitType === 'chars') {
      return text.split(' ').map((word, wordIndex, wordsArray) => (
        <React.Fragment key={`word-frag-${wordIndex}`}>
          <span style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
            {word.split('').map((char, charIndex) => (
              <span key={`char-${wordIndex}-${charIndex}`} style={{ overflow: 'hidden', display: 'inline-block' }}>
                <span 
                  className="animate-item" 
                  style={{ display: 'inline-block' }}
                  onClick={handleToggle}
                >
                  {char}
                </span>
              </span>
            ))}
          </span>
          {wordIndex < wordsArray.length - 1 && (
            <span key={`space-${wordIndex}`} style={{ overflow: 'hidden', display: 'inline-block' }}>
              <span 
                className="animate-item" 
                style={{ display: 'inline-block', whiteSpace: 'pre' }}
                onClick={handleToggle}
              >
                {' '}
              </span>
            </span>
          )}
        </React.Fragment>
      ));
    }
    
    if (effectiveSplitType === 'words') {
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
    <Tag ref={containerRef as React.Ref<HTMLElement>} className={className} style={style}>
      {renderSplit()}
    </Tag>
  );
}
