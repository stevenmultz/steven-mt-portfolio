'use client';

import React, { useRef, useEffect, useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { useGLTF, useAnimations, Center } from '@react-three/drei';
import * as THREE from 'three';
import { useClientIsMobile } from '@/hooks/useClientIsMobile';
import { BREAKPOINTS } from '@/constants/breakpoints';
import { APP_EVENTS } from '@/lib/events';

const GLB_PATH = '/source/horse.glb';

function HorseModel({ isMobile }: { isMobile: boolean }) {
  const { scene, animations } = useGLTF(GLB_PATH);
  const group = useRef<THREE.Group>(null);
  const { actions } = useAnimations(animations, group);

  useEffect(() => {
    // Play the first animation available in horse.glb
    if (actions && Object.keys(actions).length > 0) {
      const actionName = Object.keys(actions)[0];
      const action = actions[actionName];
      if (action) {
        action.play();
      }
    }

    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        if (mesh.material) {
          const updateMat = (m: THREE.MeshStandardMaterial) => {
            if (m.color) m.color.setHex(0x999999); // Obvious silver/monochrome
            m.map = null; // Remove any textures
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

    const timer = setTimeout(() => {
      window.dispatchEvent(new Event(APP_EVENTS.MODEL_LOADED));
    }, 150);

    return () => {
      clearTimeout(timer);
    };
  }, [actions, scene]);


  return (
    <group ref={group} position={[0, -0.5, 0]} rotation={[0, Math.PI / 2, 0]} scale={isMobile ? 1.8 : 3.0}>
      <Center>
        <primitive object={scene} />
      </Center>
    </group>
  );
}

export default function HorseHero() {
  const isMobile = useClientIsMobile(BREAKPOINTS.MOBILE_CSS);
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: '200px' }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="horse-hero-ascii"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'none',
        userSelect: 'none',
        overflow: 'hidden',
        zIndex: 0
      }}
    >
      <Canvas frameloop={inView ? 'always' : 'never'} camera={{ position: [0, 0, 5], fov: 50 }} dpr={[1, 2]} gl={{ alpha: true }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 10, 10]} intensity={5} />
        <React.Suspense fallback={null}>
          <HorseModel isMobile={isMobile} />
        </React.Suspense>
      </Canvas>
    </div>
  );
}

useGLTF.preload(GLB_PATH);
