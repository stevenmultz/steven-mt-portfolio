'use client';

import { useEffect } from 'react';
import { gsap } from '@/lib/gsap';
import { DURATION, EASE } from '@/lib/animation';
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
export type AppearanceType = 'fade' | 'scramble' | 'flicker';

export interface AppearanceOptions {
  type?: AppearanceType;
  targetClass?: string;
  stagger?: number | any;
  duration?: number;
  yOffset?: number;
}

export function useAppearanceEffect(
  ref: React.RefObject<HTMLElement | null>,
  options: AppearanceOptions = {},
  dependencies: React.DependencyList = []
) {
  const isMobile = useIsMobile(BREAKPOINTS.MOBILE_CSS);

  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;
    
    let observer: IntersectionObserver;
    const scrambleTimers: ReturnType<typeof setTimeout>[] = [];

    const {
      type = 'scramble',
      targetClass = '.split-word',
      stagger = 0.02,
      duration = DURATION.MEDIUM,
      yOffset = 20
    } = options;

    const initTimer = setTimeout(() => {
      // Find targets. If targetClass is provided and elements exist, use them. Otherwise, animate the container itself.
      const targets = targetClass ? Array.from(el.querySelectorAll(targetClass)) as HTMLElement[] : [];
      const hasTargets = targets.length > 0;
      const animTargets = hasTargets ? targets : [el];

      // Initial state
      if (type === 'flicker') {
        gsap.set(animTargets, { opacity: 0 });
      } else {
        gsap.set(animTargets, { opacity: 0, filter: isMobile ? 'none' : 'blur(8px)', y: yOffset });
      }

      if (typeof IntersectionObserver === 'undefined') {
        gsap.to(animTargets, { opacity: 1, filter: isMobile ? 'none' : 'blur(0px)', y: 0, duration: DURATION.FAST });
        return;
      }

      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            observer.unobserve(el);

            if (type === 'flicker') {
              gsap.to(animTargets, {
                keyframes: {
                  '0%': { opacity: 0 },
                  '10%': { opacity: 1 },
                  '20%': { opacity: 0 },
                  '40%': { opacity: 1 },
                  '50%': { opacity: 0 },
                  '60%': { opacity: 0.4 },
                  '80%': { opacity: 0 },
                  '100%': { opacity: 1 }
                },
                duration: duration || 0.8,
                stagger: hasTargets ? stagger : 0,
                ease: 'none',
              });
            } else {
              gsap.to(animTargets, {
                opacity: 1,
                filter: isMobile ? 'none' : 'blur(0px)',
                y: 0,
                duration: duration,
                ease: EASE.OUT,
                stagger: hasTargets ? stagger : 0,
                overwrite: 'auto',
                clearProps: 'filter,transform',
              });

              if (type === 'scramble' && !isMobile) {
                animTargets.forEach((target, i) => {
                  const t = setTimeout(() => {
                    scrambleTextNodes(target, duration * 0.5);
                  }, hasTargets ? i * (stagger * 1000) : 0);
                  scrambleTimers.push(t);
                });
              }
            }
          }
        });
      }, { threshold: 0.15 });

      observer.observe(el);
    }, 100);

    return () => {
      clearTimeout(initTimer);
      scrambleTimers.forEach(t => clearTimeout(t));
      if (observer) observer.disconnect();
    };
  }, [ref, isMobile, ...dependencies]);
}
