'use client';

import '@/lib/polyfills';
import { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, useAnimations, AsciiRenderer, Center } from '@react-three/drei';
import * as THREE from 'three';
import { useIsMobile } from '@/hooks/useIsMobile';
import { BREAKPOINTS } from '@/constants/breakpoints';
import { APP_EVENTS } from '@/lib/events';

const GLB_PATH = '/source/horse.glb';

function HorseModel() {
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

    const materials: THREE.Material[] = [];
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const mat = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          roughness: 0.1,
          metalness: 0.9,
        });
        mesh.material = mat;
        materials.push(mat);
      }
    });

    const timer = setTimeout(() => {
      window.dispatchEvent(new Event(APP_EVENTS.MODEL_LOADED));
    }, 150);

    return () => {
      clearTimeout(timer);
      materials.forEach(mat => mat.dispose());
    };
  }, [actions, scene]);

  useFrame(() => {
    // No rotation, just let the galloping animation play
  });

  return (
    <group ref={group} position={[0, -0.5, 0]} rotation={[0, Math.PI / 2, 0]} scale={3.0}>
      <Center>
        <primitive object={scene} />
      </Center>
    </group>
  );
}

export default function HorseHeroAscii() {
  const isMobile = useIsMobile(BREAKPOINTS.MOBILE_CSS);

  if (isMobile) return null;

  return (
    <div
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
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }} dpr={1} gl={{ alpha: true }}>
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 10, 10]} intensity={5} />
        <HorseModel />
        <AsciiRenderer
          fgColor="#F7F5F0"
          bgColor="transparent"
          characters=" 01111"
          resolution={0.25}
          invert={false}
          color={false}
        />
      </Canvas>
    </div>
  );
}

useGLTF.preload(GLB_PATH);
