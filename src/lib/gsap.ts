/**
 * Centralized GSAP setup.
 *
 * Import this file anywhere you need GSAP + ScrollTrigger.
 * Plugins are registered once here — no need to call
 * gsap.registerPlugin(ScrollTrigger) in individual components.
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
  // Prevent ScrollTrigger from refreshing on every mobile resize
  // (address bar show/hide fires resize events constantly on iOS/Android)
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export { gsap, ScrollTrigger };
