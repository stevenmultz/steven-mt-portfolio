'use client';

import { useEffect } from 'react';
import { gsap } from '@/lib/gsap';
import { DURATION, FLICKER_KEYFRAMES } from '@/lib/animation';

export type AppearanceType = 'flicker' | 'fade';

export interface AppearanceOptions {
  type?: AppearanceType;
  targetClass?: string;
  stagger?: number | gsap.StaggerVars;
  duration?: number;
  yOffset?: number;
  once?: boolean;
}

export function useAppearanceEffect(
  ref: React.RefObject<HTMLElement | null>,
  options: AppearanceOptions = {}
) {
  const {
    type = 'flicker',
    targetClass = '.split-word',
    stagger = 0.03,
    once = false,
  } = options;

  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;

    let observer: IntersectionObserver | null = null;

    // Find targets immediately to avoid FOUC
    const targets = targetClass ? (Array.from(el.querySelectorAll(targetClass)) as HTMLElement[]) : [];
    const hasTargets = targets.length > 0;
    const animTargets = hasTargets ? targets : [el];

    gsap.set(animTargets, { opacity: 0 });

    if (typeof IntersectionObserver === 'undefined') {
      gsap.to(animTargets, { opacity: 1, duration: DURATION.FAST, clearProps: 'opacity' });
      return;
    }

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (once) observer?.unobserve(el);

            gsap.to(animTargets, {
              keyframes: FLICKER_KEYFRAMES,
              stagger: hasTargets ? stagger : 0,
              ease: 'none',
              overwrite: 'auto',
            });
          } else if (!once) {
            // Reset opacity when element leaves viewport so it flickers again on re-entering
            gsap.set(animTargets, { opacity: 0, overwrite: 'auto' });
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    observer.observe(el);

    return () => {
      if (observer) observer.disconnect();
    };
  }, [ref, type, targetClass, stagger, once]);
}
