"use client";

import React, { useState, useEffect } from 'react';

interface MobileDropdownTextProps {
  text: string;
  className?: string;
  maxLength?: number;
}

export default function MobileDropdownText({ text, className = '', maxLength = 150 }: MobileDropdownTextProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 992);
    };
    handleResize(); // Check on mount
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!isMobile || text.length <= maxLength) {
    return <p className={className}>{text}</p>;
  }

  return (
    <div className={`mobile-dropdown-text ${className}`} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <div 
        className="dropdown-header" 
        onClick={() => setIsOpen(!isOpen)}
        style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          cursor: 'pointer',
          borderBottom: '1px solid rgba(255,255,255,0.2)',
          paddingBottom: '0.5rem'
        }}
      >
        <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.6)' }}>
          {isOpen ? 'Hide Description' : 'View Description'}
        </span>
        <span style={{ 
          transition: 'transform 0.3s ease', 
          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          fontSize: '0.8rem',
          color: 'rgba(255,255,255,0.6)'
        }}>
          ▼
        </span>
      </div>
      
      <div 
        style={{ 
          display: 'grid', 
          gridTemplateRows: isOpen ? '1fr' : '0fr', 
          transition: 'grid-template-rows 0.3s ease' 
        }}
      >
        <div style={{ overflow: 'hidden' }}>
          <p style={{ margin: '0.5rem 0 0 0', fontSize: 'inherit', lineHeight: 'inherit', color: 'inherit' }}>
            {text}
          </p>
        </div>
      </div>
    </div>
  );
}
