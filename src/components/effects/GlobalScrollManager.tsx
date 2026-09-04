'use client';

import { useEffect } from 'react';
import { ScrollTrigger } from '@/lib/gsap';

export default function GlobalScrollManager() {
  useEffect(() => {
    const handleBeforeUnload = () => window.scrollTo(0, 0);
    window.addEventListener('beforeunload', handleBeforeUnload);

    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', handleLoad);
    window.addEventListener('landing-animation-complete', handleLoad);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('load', handleLoad);
      window.removeEventListener('landing-animation-complete', handleLoad);
    };
  }, []);

  return null;
}
