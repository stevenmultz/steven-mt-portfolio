'use client';

import { useEffect } from 'react';
import { gsap } from '@/lib/gsap';
import { DURATION, EASE, FLICKER_KEYFRAMES } from '@/lib/animation';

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
    duration = DURATION.MEDIUM,
    yOffset = 0,
    once = false,
  } = options;

  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;

    const targets = targetClass ? (Array.from(el.querySelectorAll(targetClass)) as HTMLElement[]) : [];
    const hasTargets = targets.length > 0;
    const animTargets = hasTargets ? targets : [el];

    gsap.set(animTargets, { opacity: 0, ...(yOffset ? { y: yOffset } : {}) });

    if (typeof IntersectionObserver === 'undefined') {
      gsap.to(animTargets, {
        opacity: 1,
        y: 0,
        duration: DURATION.FAST,
        clearProps: 'opacity,transform',
      });
      return;
    }

    let hasEntered = false;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            hasEntered = true;
            if (once) observer.unobserve(el);

            if (type === 'fade') {
              gsap.to(animTargets, {
                opacity: 1,
                y: 0,
                duration,
                stagger: hasTargets ? stagger : 0,
                ease: EASE.OUT,
                overwrite: 'auto',
              });
            } else {
              gsap.to(animTargets, {
                keyframes: yOffset
                  ? [
                      { ...FLICKER_KEYFRAMES[0], y: 0, ease: EASE.OUT },
                      ...FLICKER_KEYFRAMES.slice(1),
                    ]
                  : FLICKER_KEYFRAMES,
                stagger: hasTargets ? stagger : 0,
                ease: EASE.NONE,
                overwrite: 'auto',
              });
            }
          } else if (!once && hasEntered) {
            // Smooth, gentle fade-away when leaving viewport
            gsap.to(animTargets, {
              opacity: 0,
              duration: DURATION.MEDIUM,
              ease: EASE.POWER2_OUT,
              overwrite: 'auto',
              onComplete: () => {
                if (yOffset) {
                  gsap.set(animTargets, { y: yOffset });
                }
              },
            });
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [ref, type, targetClass, stagger, duration, yOffset, once]);
}
