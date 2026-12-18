/**
 * Centralized animation constants.
 *
 * Durations (in seconds) and easing strings for GSAP animations.
 * Keeps animation timing consistent across all components.
 */

export const DURATION = {
  FAST: 0.2,
  MEDIUM: 0.5,
  SLOW: 1.0,
} as const;

export const EASE = {
  OUT: 'power3.out',
  POWER2_OUT: 'power2.out',
  POWER2_IN_OUT: 'power2.inOut',
  EXPO_IN_OUT: 'expo.inOut',
  NONE: 'none',
} as const;

export const FLICKER_KEYFRAMES = [
  { opacity: 1.0, duration: 0.045 },
  { opacity: 0.05, duration: 0.045 },
  { opacity: 0.95, duration: 0.045 },
  { opacity: 0.15, duration: 0.05 },
  { opacity: 1.0, duration: 0.045 },
  { opacity: 0.1, duration: 0.05 },
  { opacity: 0.85, duration: 0.045 },
  { opacity: 0.25, duration: 0.05 },
  { opacity: 1.0, duration: 0.22, ease: EASE.POWER2_OUT },
];

export const FLICKER_KEYFRAMES_ENTRANCE = [
  { opacity: 1.0, duration: 0.045 },
  { opacity: 0.05, duration: 0.045 },
  { opacity: 1.0, duration: 0.05 },
  { opacity: 0.1, duration: 0.05 },
  { opacity: 0.95, duration: 0.045 },
  { opacity: 0.15, duration: 0.05 },
  { opacity: 1.0, duration: 0.045 },
  { opacity: 0.2, duration: 0.05 },
  { opacity: 1.0, duration: 0.35, ease: EASE.POWER2_OUT },
];
