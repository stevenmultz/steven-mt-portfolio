/**
 * Centralized breakpoint constants.
 *
 * Keep in sync with Tailwind / CSS media queries in globals.css.
 * - MOBILE_CSS: matches Tailwind `md:` breakpoint (768px) used in CSS media queries
 * - TABLET: used for Lenis & interaction features (hover/pointer detection preferred)
 */
export const BREAKPOINTS = {
  /** CSS media query breakpoint — same as Tailwind `md:` */
  MOBILE_CSS: 768,
  /** Interaction breakpoint for Lenis, WorksSection hover, etc. */
  TABLET: 991,
} as const;

export function isMobileNow(breakpoint: number = BREAKPOINTS.MOBILE_CSS) {
  if (typeof window === 'undefined') return false;
  const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
  const isSmallScreen = window.innerWidth <= breakpoint;
  return isTouch || isSmallScreen;
}
