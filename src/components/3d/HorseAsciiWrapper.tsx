'use client';

import dynamic from 'next/dynamic';

const HorseAsciiBackground = dynamic(() => import('./HorseAscii'), { ssr: false });

export default function HorseAsciiWrapper() {
  return <HorseAsciiBackground />;
}
