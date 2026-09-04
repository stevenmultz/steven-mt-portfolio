'use client';

import { useEffect } from 'react';
import { gsap } from '@/lib/gsap';
import { scrambleTextNodes } from '@/lib/scrambleText';
import { useIsMobile } from './useIsMobile';
import { BREAKPOINTS } from '@/constants/breakpoints';

/**
 * Animates an element into view when it enters the viewport.
 * Uses IntersectionObserver to avoid animating off-screen elements.
 *
 * If the element contains `.split-word` spans (from SplitWords component),
 * each word animates in with a stagger. Otherwise the whole element animates.
 *
 * Blur amounts are intentionally kept low (8px) to balance aesthetics vs GPU cost.
 * CSS `filter: blur()` forces repaint on every frame — large values (20px+) are expensive.
 */
export function useAppearanceEffect(
  ref: React.RefObject<HTMLElement | null>,
  dependencies: React.DependencyList = []
) {
  const isMobile = useIsMobile(BREAKPOINTS.MOBILE_CSS);

  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    
    let observer: IntersectionObserver;
    const scrambleTimers: ReturnType<typeof setTimeout>[] = [];

    // Small delay to let layout finish (especially font loading)
    const initTimer = setTimeout(() => {
      const words = Array.from(el.querySelectorAll('.split-word')) as HTMLElement[];

      if (typeof IntersectionObserver === 'undefined') {
        // Fallback for very old browsers (iOS < 12.2)
        if (words.length > 0) {
          gsap.to(words, { opacity: 1, filter: isMobile ? 'none' : 'blur(0px)', y: 0, duration: 0.5 });
        } else {
          gsap.to(el, { opacity: 1, filter: isMobile ? 'none' : 'blur(0px)', y: 0, duration: 0.5 });
        }
        return;
      }

      if (words.length > 0) {
        words.forEach((word) => {
          gsap.set(word, { opacity: 0, filter: isMobile ? 'none' : 'blur(8px)', y: 20 });
        });

        observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              observer.unobserve(el);

              gsap.to(words, {
                opacity: 1,
                filter: isMobile ? 'none' : 'blur(0px)',
                y: 0,
                duration: 0.9,
                ease: 'power3.out',
                stagger: 0.04,
                overwrite: 'auto',
                clearProps: 'filter,transform',
              });

              if (!isMobile) {
                words.forEach((word, i) => {
                  const t = setTimeout(() => {
                    scrambleTextNodes(word, 0.7);
                  }, i * 40);
                  scrambleTimers.push(t);
                });
              }
            }
          });
        }, { threshold: 0.15 });

        observer.observe(el);

      } else {
        gsap.set(el, { opacity: 0, filter: isMobile ? 'none' : 'blur(8px)', y: 30 });

        observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              observer.unobserve(el);
              gsap.to(el, {
                opacity: 1,
                filter: isMobile ? 'none' : 'blur(0px)',
                y: 0,
                duration: 0.9,
                ease: 'power3.out',
                overwrite: 'auto',
                clearProps: 'filter,transform',
              });
              
              if (!isMobile) {
                scrambleTextNodes(el, 0.9);
              }
            }
          });
        }, { threshold: 0.15 });

        observer.observe(el);
      }
    }, 100);

    return () => {
      clearTimeout(initTimer);
      scrambleTimers.forEach(t => clearTimeout(t));
      if (observer) observer.disconnect();
    };
  // ref is stable (useRef never changes), spreading dependencies is intentional here
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, isMobile, ...dependencies]);
}
