import type Lenis from 'lenis';

interface WindowWithLenis extends Window {
  __lenis?: Lenis;
}

/**
 * Centralized scroll helper that coordinates with the active Lenis instance on desktop
 * and falls back to native browser scrolling on mobile or when Lenis is inactive.
 */
export function scrollToTarget(
  target: number | string | HTMLElement,
  options: { immediate?: boolean } = {}
) {
  if (typeof window === 'undefined') return;

  const { immediate = false } = options;
  const lenis = (window as unknown as WindowWithLenis).__lenis;

  if (lenis) {
    lenis.scrollTo(target, { immediate });
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({
      top: target,
      behavior: immediate ? 'instant' : 'smooth',
    });
  } else if (typeof target === 'string') {
    const el = document.querySelector<HTMLElement>(target);
    el?.scrollIntoView({ behavior: immediate ? 'instant' : 'smooth' });
  } else if (target instanceof HTMLElement) {
    target.scrollIntoView({ behavior: immediate ? 'instant' : 'smooth' });
  }
}
