const fs = require('fs');

// HorseAscii.tsx
fs.writeFileSync('src/components/3d/HorseAscii.tsx', [
  "use client",
  "",
  "import '@/lib/polyfills';",
  "import { useRef, useEffect, useState } from 'react';",
  "import { Canvas } from '@react-three/fiber';",
  "import { useGLTF, AsciiRenderer, useAnimations, Center } from '@react-three/drei';",
  "import * as THREE from 'three';",
  "import { gsap } from '@/lib/gsap';",
  "import { useGSAP } from '@gsap/react';",
  "import { BREAKPOINTS } from '@/constants/breakpoints';",
  "import { COLORS } from '@/constants/colors';",
  "import { useIsMobile } from '@/hooks/useIsMobile';",
].join('\n') + '\n');
console.log('Done');
