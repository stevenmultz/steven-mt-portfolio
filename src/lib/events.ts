/**
 * Centralized custom event name constants.
 *
 * Prevents magic strings from being scattered across 7+ files.
 * Use these constants everywhere instead of raw string literals.
 *
 * @example
 * window.dispatchEvent(new Event(APP_EVENTS.LANDING_COMPLETE));
 * window.addEventListener(APP_EVENTS.MODEL_LOADED, handler);
 */
export const APP_EVENTS = {
  /** Fired by LandingExperience when the loading overlay finishes fading out. */
  LANDING_COMPLETE: 'landing-animation-complete',
  /** Fired by HorseModel / HorseSculptureModel when the GLB has rendered its first frame. */
  MODEL_LOADED: '3d-model-loaded',
} as const;
