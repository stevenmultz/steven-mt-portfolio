'use client';

import '@/lib/polyfills';
import { useRef, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { useGLTF, AsciiRenderer, useAnimations, Center } from '@react-three/drei';
import * as THREE from 'three';
import { gsap } from '@/lib/gsap';
import { useGSAP } from '@gsap/react';
import { BREAKPOINTS } from '@/constants/breakpoints';
import { COLORS } from '@/constants/colors';

function HorseModel() {
  const { scene, animations } = useGLTF('/source/horse.glb');
  const group = useRef<THREE.Group>(null);

  const { actions } = useAnimations(animations, group);
  useEffect(() => {
    if (actions && Object.keys(actions).length > 0) {
      const firstActionKey = Object.keys(actions)[0];
      actions[firstActionKey]?.reset().play();
    }
    window.dispatchEvent(new Event('3d-model-loaded'));
  }, [actions]);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < BREAKPOINTS.MOBILE_CSS);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const [elementsReady, setElementsReady] = useState(false);

  useEffect(() => {
    const checkInterval = setInterval(() => {
      if (document.querySelector('#works')) {
        setElementsReady(true);
        clearInterval(checkInterval);
      }
    }, 100);
    return () => clearInterval(checkInterval);
  }, []);

  useGSAP(() => {
    if (!group.current || !elementsReady) return;
    // On mobile: horse animation runs but no scroll scrub (avoids competing with native scroll)
    if (isMobile) return;

    // Act 1: From top of page to #works
    const tl1 = gsap.timeline({
      scrollTrigger: {
        trigger: '.layout-wrapper',
        start: 'top top',
        endTrigger: '#works',
        end: 'top top',
        scrub: 1.5,
      },
    });

    tl1.to(group.current.position, { y: -1.5, z: 0, x: 0.8, ease: 'power2.inOut' }, 0)
      .to(group.current.rotation, { x: 0.2, y: Math.PI - 0.4, z: 0, ease: 'power1.inOut' }, 0)
      .to(group.current.scale, { x: 2.2, y: 2.2, z: 2.2, ease: 'power1.inOut' }, 0);

    // Act 2: From end of #works to bottom of page
    const tl2 = gsap.timeline({
      scrollTrigger: {
        trigger: '#works',
        start: 'bottom bottom',
        endTrigger: document.body,
        end: 'bottom bottom',
        scrub: 1.5,
      },
    });

    tl2.to(group.current.rotation, { x: -0.2, y: Math.PI / 2, z: -0.1, ease: 'power1.inOut' }, 0)
      .to(group.current.position, { x: -0.5, y: 0, ease: 'power1.inOut' }, 0)
      .to(group.current.scale, { x: 2.5, y: 2.5, z: 2.5, ease: 'power1.inOut' }, 0);

  }, { dependencies: [isMobile, elementsReady] });

  useEffect(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.material = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          roughness: 0.1,
          metalness: 0.9,
        });
      }
    });
  }, [scene]);

  return (
    <group ref={group} position={[0, 0.5, 2.5]} rotation={[-0.3, Math.PI / 4, 0.1]} scale={3.0}>
      <Center>
        <primitive object={scene} />
      </Center>
    </group>
  );
}

export default function HorseAsciiBackground() {
  return (
    // hide-on-mobile: Three.js + AsciiRenderer runs on the main thread every frame,
    // making mobile scroll heavy (jank). Native iOS/Android scroll is already smooth.
    <div
      className="hide-on-mobile"
      style={{
        position: 'fixed',
        top: '-5svh',
        left: '-5vw',
        width: '110vw',
        height: '110svh',
        pointerEvents: 'none',
        userSelect: 'none',
        overflow: 'hidden',
      }}
    >
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }} dpr={1} gl={{ alpha: true }}>
        <ambientLight intensity={1} />
        <directionalLight position={[10, 10, 10]} intensity={3} />
        <HorseModel />
        <AsciiRenderer
          fgColor={COLORS.ASCII_DARK}
          bgColor="transparent"
          characters=" 01"
          resolution={0.25}
          invert={false}
        />
      </Canvas>
    </div>
  );
}

useGLTF.preload('/source/horse.glb');
