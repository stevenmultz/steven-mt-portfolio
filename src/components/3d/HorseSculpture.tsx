'use client';

import React, { useRef, useEffect, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Center } from '@react-three/drei';
import * as THREE from 'three';

import { useClientIsMobile } from '@/hooks/useClientIsMobile';
import { BREAKPOINTS } from '@/constants/breakpoints';
import { APP_EVENTS } from '@/lib/events';
import { HEX } from '@/constants/colors';

/**
 * GLB moved to /public/source/ to consolidate all 3D assets in one directory.
 * Previously was at /public/horse_sculpture.glb (root).
 */
const GLB_PATH = '/source/horse_sculpture.glb';

function HorseSculptureModel({ isMobile }: { isMobile?: boolean }) {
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
    if (!group.current) return;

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

    currentVelocity.current += (targetVelocity - currentVelocity.current) * 0.04;

    const baseRotationSpeed = 0.2 * scrollDirection.current;
    const totalRotationSpeed = baseRotationSpeed + currentVelocity.current;
    if (Math.abs(totalRotationSpeed) < 0.001 && Math.abs(scrollDelta) === 0) {
      lastScrollY.current = currentScrollY;
      return;
    }

    group.current.rotation.y += delta * totalRotationSpeed;
    lastScrollY.current = currentScrollY;
  });

  React.useLayoutEffect(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        if (mesh.material) {
          const updateMat = (m: THREE.MeshStandardMaterial) => {
            if (m.color) m.color.setHex(HEX.WHITE);
            m.map = null;
            m.roughness = 0.8;
            m.metalness = 0.1;
          };
          if (Array.isArray(mesh.material)) {
            (mesh.material as THREE.MeshStandardMaterial[]).forEach(updateMat);
          } else {
            updateMat(mesh.material as THREE.MeshStandardMaterial);
          }
        }
      }
    });
  }, [scene]);

  useEffect(() => {
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event(APP_EVENTS.MODEL_LOADED));
    }, 150);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <group ref={group} scale={isMobile ? 0.024 : 0.036} position={[isMobile ? 0 : 0.8, 0.4, 0]}>
      <Center>
        <primitive object={scene} />
      </Center>
    </group>
  );
}

export default function HorseSculpture() {
  const isMobile = useClientIsMobile(BREAKPOINTS.MOBILE_CSS);
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: '0px' }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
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
      <Canvas frameloop={inView ? 'always' : 'never'} camera={{ position: [0, 0, 20], fov: 50 }} dpr={isMobile ? 1 : [1, 2]} gl={{ alpha: true }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 10, 10]} intensity={5} />
        <React.Suspense fallback={null}>
          <HorseSculptureModel isMobile={isMobile} />
        </React.Suspense>
      </Canvas>
    </div>
  );
}

useGLTF.preload(GLB_PATH);
