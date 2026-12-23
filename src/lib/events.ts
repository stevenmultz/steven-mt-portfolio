/**
 * Centralized custom event name constants.
 *
 * Prevents magic strings from being scattered across files.
 * Use these constants everywhere instead of raw string literals.
 */
export const APP_EVENTS = {
  /** Fired when 3D scene finishes initial setup. */
  LANDING_COMPLETE: 'landing-animation-complete',
  /** Fired when bottom hero curtain finishes sliding up and hero content reveals. */
  HERO_REVEAL_READY: 'hero-reveal-ready',
  /** Fired when 3D horse finishes its camera orbit to side view. */
  HORSE_SIDEVIEW_READY: 'horse-sideview-ready',
} as const;
