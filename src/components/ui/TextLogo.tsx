"use client";

import React, { forwardRef } from 'react';

interface TextLogoProps {
  className?: string;
  as?: React.ElementType;
  style?: React.CSSProperties;
}

const TextLogo = forwardRef<HTMLElement, TextLogoProps>(
  ({ className = '', as = 'h2', style = {} }, ref) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const Tag = as as any;
    
    return (
      <Tag 
        ref={ref}
        className={`transform-gpu ${className}`}
        style={{ 
          fontFamily: 'var(--font-digital, "KK Topo", sans-serif)',
          fontWeight: 'normal',
          color: '#ffffff',
          lineHeight: 1,
          ...style
        }}
      >
        <span className="leading-none block">MULATAMA</span>
      </Tag>
    );
  }
);

TextLogo.displayName = 'TextLogo';
export default TextLogo;

