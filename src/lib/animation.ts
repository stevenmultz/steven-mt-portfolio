/**
 * Centralized animation constants.
 *
 * Durations (in seconds) and easing strings for GSAP animations.
 * Keeps animation timing consistent across all components.
 *
 * Usage:
 *   import { DURATION, EASE } from '@/lib/animation';
 *   gsap.to(el, { duration: DURATION.SLOW, ease: EASE.OUT });
 */

export const DURATION = {
  /** 0.3s — snappy transitions, overlays, tooltips */
  FAST: 0.3,
  /** 0.8s — standard entrance animations for list items */
  MEDIUM: 0.8,
  /** 1.5s — hero-level entrances, scroll-linked reveals */
  SLOW: 1.5,
  /** 3.0s — navbar and landing sequence (intentionally long for dramatic effect) */
  VERY_SLOW: 3.0,
  /** 2.5s — loading screen counter (aesthetic minimum) */
  LOADING: 2.5,
} as const;

export const EASE = {
  /** Standard entrance: fast start, smooth stop */
  OUT: 'power3.out',
  /** Standard exit: slow start, fast stop */
  IN: 'power3.in',
  /** Smooth in-out for scrubbed scroll animations */
  IN_OUT: 'power2.inOut',
  /** Exponential deceleration for large-distance slides */
  EXPO_OUT: 'expo.out',
  /** Linear — for scrub-based progress bars */
  NONE: 'none',
} as const;

export const FLICKER_KEYFRAMES = [
  { opacity: 0.6, duration: 0.08 },
  { opacity: 0.2, duration: 0.08 },
  { opacity: 0.8, duration: 0.08 },
  { opacity: 0.4, duration: 0.08 },
  { opacity: 1.0, duration: 0.08 }
];
