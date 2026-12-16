'use client';

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEventHandler,
} from 'react';
import Link from 'next/link';

const SCRAMBLE_CHARS = 'abcdefghijklmnopqrstuvwxyz0123456789/_-+*#%@&=?';
const SCRAMBLE_INTERVAL_MS = 28;
const SCRAMBLE_DURATION_MS = 380;

interface BracketButtonProps {
  label: string;
  href?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
  target?: string;
  rel?: string;
  className?: string;
  style?: CSSProperties;
  type?: 'button' | 'submit' | 'reset';
}

export default function BracketButton({
  label,
  href,
  onClick,
  target,
  rel,
  className = '',
  style,
  type = 'button',
}: BracketButtonProps) {
  const [scrambledText, setScrambledText] = useState<string | null>(null);
  const [glitchTransform, setGlitchTransform] = useState<string | undefined>(undefined);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const triggerScramble = () => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    const startTime = performance.now();
    let lastTick = 0;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / SCRAMBLE_DURATION_MS, 1);

      if (now - lastTick >= SCRAMBLE_INTERVAL_MS || progress >= 1) {
        lastTick = now;
        const lockProgress = Math.pow(progress, 1.25);
        const lockedCount = Math.floor(lockProgress * label.length);

        setScrambledText(
          label
            .split('')
            .map((char, idx) => {
              if (char === ' ' || idx < lockedCount) return char;
              return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
            })
            .join('')
        );

        if (progress > 0.12 && progress < 0.85) {
          const shiftX = (Math.random() - 0.5) * 3;
          const skew = (Math.random() - 0.5) * 8;
          setGlitchTransform(`translateX(${shiftX.toFixed(1)}px) skewX(${skew.toFixed(1)}deg)`);
        } else {
          setGlitchTransform(undefined);
        }
      }

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setScrambledText(null);
        setGlitchTransform(undefined);
        rafRef.current = 0;
      }
    };

    rafRef.current = requestAnimationFrame(step);
  };

  const baseClassName = `group inline-flex items-center gap-1.5 text-label uppercase tracking-[0.16em] font-tech whitespace-nowrap cursor-pointer ${className}`.trim();

  const innerContent = (
    <>
      <span className="opacity-45 group-hover:opacity-100 transition-opacity">[</span>
      <span
        className="inline-block"
        style={glitchTransform ? { transform: glitchTransform } : undefined}
      >
        {scrambledText ?? label}
      </span>
      <span className="opacity-45 group-hover:opacity-100 transition-opacity">]</span>
    </>
  );

  if (href) {
    const isInternalRoute = href.startsWith('/') && !href.startsWith('//');
    if (isInternalRoute) {
      return (
        <Link
          href={href}
          onClick={onClick as MouseEventHandler<HTMLAnchorElement> | undefined}
          onMouseEnter={triggerScramble}
          onFocus={triggerScramble}
          className={baseClassName}
          style={style}
        >
          {innerContent}
        </Link>
      );
    }

    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick as MouseEventHandler<HTMLAnchorElement> | undefined}
        onMouseEnter={triggerScramble}
        onFocus={triggerScramble}
        className={baseClassName}
        style={style}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick as MouseEventHandler<HTMLButtonElement> | undefined}
      onMouseEnter={triggerScramble}
      onFocus={triggerScramble}
      className={baseClassName}
      style={style}
    >
      {innerContent}
    </button>
  );
}
