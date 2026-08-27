"use client";

import { useEffect, RefObject, DependencyList } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrambleTextNodes } from '@/lib/scrambleText';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function useAppearanceEffect(
  ref: RefObject<HTMLElement | null>,
  dependencies: DependencyList = []
) {
  useEffect(() => {
    if (!ref.current) return;
    const el = ref.current;

    // Tunggu sedikit agar layout selesai (terutama font yang loading)
    // agar offsetTop yang dihitung benar.
    const timer = setTimeout(() => {
      const words = Array.from(el.querySelectorAll('.split-word')) as HTMLElement[];
      
      if (typeof IntersectionObserver === 'undefined') {
        // Fallback for very old browsers (iOS < 12.2)
        if (words.length > 0) {
          gsap.to(words, { opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.5 });
        } else {
          gsap.to(el, { opacity: 1, filter: 'blur(0px)', y: 0, duration: 0.5 });
        }
        return;
      }

      if (words.length > 0) {
        words.forEach((word, i) => {
          word.dataset.wordIndex = i.toString();
          gsap.set(word, { opacity: 0, filter: 'blur(20px)', y: 20 });
        });

        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              observer.unobserve(el);

              gsap.to(words, {
                opacity: 1,
                filter: 'blur(0px)',
                y: 0,
                duration: 1.5, // Faster
                ease: 'power3.out',
                stagger: 0.04, // 40ms per word (word by word)
                overwrite: 'auto'
              });

              words.forEach((word, i) => {
                setTimeout(() => {
                  scrambleTextNodes(word, 1.2); // Faster scramble
                }, i * 40);
              });
            }
          });
        }, { threshold: 0.15 });

        observer.observe(el);
        return () => observer.disconnect();

      } else {
        gsap.set(el, { opacity: 0, filter: 'blur(20px)', y: 30 });

        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              observer.unobserve(el);
              gsap.to(el, {
                opacity: 1,
                filter: 'blur(0px)',
                y: 0,
                duration: 1.5,
                ease: 'power3.out',
                overwrite: 'auto'
              });
              scrambleTextNodes(el, 1.5);
            }
          });
        }, { threshold: 0.15 });

        observer.observe(el);
        return () => observer.disconnect();
      }
    }, 100);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, ...dependencies]);
}
