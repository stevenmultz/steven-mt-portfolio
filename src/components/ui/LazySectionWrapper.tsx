"use client";

import React, { useState, useEffect, useRef } from 'react';

interface LazySectionWrapperProps {
  children: React.ReactNode;
  rootMargin?: string;
}

export default function LazySectionWrapper({ children, rootMargin = '500px 0px' }: LazySectionWrapperProps) {
  const [isRendered, setIsRendered] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // If IntersectionObserver is not supported, just render immediately
    if (typeof IntersectionObserver === 'undefined') {
      setIsRendered(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRendered(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, [rootMargin]);

  return (
    <div ref={containerRef} style={{ minHeight: isRendered ? 'auto' : '50dvh', width: '100%' }}>
      {isRendered && children}
    </div>
  );
}
