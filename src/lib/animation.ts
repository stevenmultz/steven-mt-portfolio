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
  { opacity: 0.6, duration: 0.05 },
  { opacity: 0.2, duration: 0.05 },
  { opacity: 0.8, duration: 0.05 },
  { opacity: 0.4, duration: 0.05 },
  { opacity: 1.0, duration: 0.05 },
];

export const FLICKER_KEYFRAMES_ENTRANCE = [
  { opacity: 0.8, duration: 0.05 },
  { opacity: 0.1, duration: 0.05 },
  { opacity: 1.0, duration: 0.05 },
  { opacity: 0.4, duration: 0.05 },
  { opacity: 1.0, duration: 0.05 },
  { opacity: 0.2, duration: 0.05 },
  { opacity: 1.0, duration: 0.5, ease: EASE.POWER2_OUT },
];
