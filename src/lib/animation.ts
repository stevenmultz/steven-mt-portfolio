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
  FAST: 0.2,
  MEDIUM: 0.5,
  SLOW: 1.0,
  VERY_SLOW: 1.5,
  LOADING: 0.8,
} as const;

export const EASE = {
  OUT: 'power3.out',
  IN: 'power3.in',
  IN_OUT: 'power3.inOut',
  EXPO_OUT: 'expo.out',
  NONE: 'none',
} as const;

export const FLICKER_KEYFRAMES = [
  { opacity: 0.6, duration: 0.05 },
  { opacity: 0.2, duration: 0.05 },
  { opacity: 0.8, duration: 0.05 },
  { opacity: 0.4, duration: 0.05 },
  { opacity: 1.0, duration: 0.05 }
];

export const FLICKER_KEYFRAMES_ENTRANCE = [
  { opacity: 0.8, duration: 0.05 },
  { opacity: 0.1, duration: 0.05 },
  { opacity: 1,   duration: 0.05 },
  { opacity: 0.4, duration: 0.05 },
  { opacity: 1,   duration: 0.05 },
  { opacity: 0.2, duration: 0.05 },
  { opacity: 1,   duration: 0.5, clearProps: 'all' }
];
