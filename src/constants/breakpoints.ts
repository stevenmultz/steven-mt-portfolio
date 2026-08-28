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
