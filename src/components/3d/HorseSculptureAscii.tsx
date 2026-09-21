'use client';

import '@/lib/polyfills';
import { useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, AsciiRenderer, Center } from '@react-three/drei';
import * as THREE from 'three';
import { COLORS } from '@/constants/colors';
import { useIsMobile } from '@/hooks/useIsMobile';
import { BREAKPOINTS } from '@/constants/breakpoints';
import { APP_EVENTS } from '@/lib/events';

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

    // Idle optimization: skip rotation update jika velocity mendekati nol.
    // Ambang 0.001 cukup kecil untuk tidak terdeteksi secara visual.
    // Ini mencegah WebGL re-render setiap frame saat model diam.
    const baseRotationSpeed = 0.2 * scrollDirection.current;
    const totalRotationSpeed = baseRotationSpeed + currentVelocity.current;
    if (Math.abs(totalRotationSpeed) < 0.001 && Math.abs(scrollDelta) === 0) {
      lastScrollY.current = currentScrollY;
      return;
    }

    group.current.rotation.y += delta * totalRotationSpeed;
    lastScrollY.current = currentScrollY;
  });

  useEffect(() => {
    const materials: THREE.Material[] = [];
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const mat = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          roughness: 0.2,
          metalness: 0.8,
        });
        mesh.material = mat;
        materials.push(mat);
      }
    });

    // Delay dispatch to ensure the canvas has actually rendered a frame.
    // Previously dispatched immediately on material setup, before the canvas had
    // rendered � causing LandingExperience to close the loading screen too early.
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event(APP_EVENTS.MODEL_LOADED));
    }, 150);

    return () => {
      clearTimeout(timer);
      materials.forEach(mat => mat.dispose());
    };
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
  const isMobile = useIsMobile(BREAKPOINTS.MOBILE_CSS);

  // MOBILE PERFORMANCE FIX: Canvas WebGL (render loop + getImageData setiap frame)
  // terlalu berat untuk HP. Di mobile, about section tidak menampilkan horse sculpture.
  // Ini juga menghapus GLB 740KB dari download list di mobile.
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
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 10, 10]} intensity={5} />
        <HorseSculptureModel />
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
