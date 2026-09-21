'use client';

import { useEffect } from 'react';
import { ScrollTrigger } from '@/lib/gsap';
import { APP_EVENTS } from '@/lib/events';

export default function GlobalScrollManager() {
  useEffect(() => {
    const handleBeforeUnload = () => window.scrollTo(0, 0);
    window.addEventListener('beforeunload', handleBeforeUnload);

    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', handleLoad);
    window.addEventListener(APP_EVENTS.LANDING_COMPLETE, handleLoad);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('load', handleLoad);
      window.removeEventListener(APP_EVENTS.LANDING_COMPLETE, handleLoad);
    };
  }, []);

  return null;
}
