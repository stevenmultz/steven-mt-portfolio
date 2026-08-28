'use client';

import '@/lib/polyfills';
import { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, AsciiRenderer, Center } from '@react-three/drei';
import * as THREE from 'three';
import { COLORS } from '@/constants/colors';
import { useIsMobile } from '@/hooks/useIsMobile';
import { BREAKPOINTS } from '@/constants/breakpoints';

/**
 * GLB moved to /public/source/ to consolidate all 3D assets in one directory.
 * Previously was at /public/horse_sculpture.glb (root).
 */
const GLB_PATH = '/source/horse_sculpture.glb';

function HorseSculptureModel() {
  const { scene } = useGLTF(GLB_PATH);
  const group = useRef<THREE.Group>(null);
  const scrollY = useRef(typeof window !== 'undefined' ? window.scrollY : 0);
  const lastScrollY = useRef(typeof window !== 'undefined' ? window.scrollY : 0);
  const currentVelocity = useRef(0);
  const scrollDirection = useRef(1); // 1 for forward, -1 for backward

  useEffect(() => {
    const onScroll = () => {
      scrollY.current = window.scrollY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useFrame((state, delta) => {
    if (group.current) {
      const currentScrollY = scrollY.current;
      const scrollDelta = currentScrollY - lastScrollY.current;

      let targetVelocity = 0;
      if (Math.abs(scrollDelta) > 0) {
        if (scrollDelta > 0) scrollDirection.current = 1;
        if (scrollDelta < 0) scrollDirection.current = -1;

        targetVelocity = scrollDelta * 0.15;

        if (targetVelocity > 4) targetVelocity = 4;
        if (targetVelocity < -4) targetVelocity = -4;
      }

      currentVelocity.current += (targetVelocity - currentVelocity.current) * 0.08;

      const baseRotationSpeed = 0.2 * scrollDirection.current;
      const totalRotationSpeed = baseRotationSpeed + currentVelocity.current;

      group.current.rotation.y += delta * totalRotationSpeed;

      lastScrollY.current = currentScrollY;
    }
  });

  useEffect(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.material = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          roughness: 0.2,
          metalness: 0.8,
        });
      }
    });

    // Delay dispatch to ensure the canvas has actually rendered a frame.
    // Previously dispatched immediately on material setup, before the canvas had
    // rendered � causing LandingExperience to close the loading screen too early.
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event('3d-model-loaded'));
    }, 150);

    return () => clearTimeout(timer);
  }, [scene]);

  return (
    <group ref={group} scale={0.036} position={[1.2, 0.4, 0]}>
      <Center>
        <primitive object={scene} />
      </Center>
    </group>
  );
}

export default function HorseSculptureAscii() {
  // Use centralized hook (MOBILE_CSS = 768, matches Tailwind md: breakpoint).
  // Default to false on first render to avoid flash � canvas shown until hook resolves.
  const isMobile = useIsMobile(BREAKPOINTS.MOBILE_CSS);

  // MOBILE PERFORMANCE FIX:
  // Don't render the WebGL Canvas on mobile. Three.js + useFrame runs on the
  // main thread every animation frame and competes with native scroll rendering,
  // causing severe jank on touch devices.
  if (isMobile) return null;

  return (
    <div
      className="horse-sculpture-container"
      style={{
        position: 'relative',
        width: '100%',
        height: '60vh',
        minHeight: '500px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
        userSelect: 'none',
        overflow: 'hidden',
      }}
    >
      <Canvas camera={{ position: [0, 0, 20], fov: 50 }} dpr={1} gl={{ alpha: true }}>
        <ambientLight intensity={1} />
        <directionalLight position={[10, 10, 10]} intensity={3} />
        <HorseSculptureModel />
        <AsciiRenderer
          fgColor={COLORS.ASCII_BRIGHT}
          bgColor="transparent"
          characters=" 01"
          resolution={0.25}
          invert={false}
        />
      </Canvas>
    </div>
  );
}

useGLTF.preload(GLB_PATH);
