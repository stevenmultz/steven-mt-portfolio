"use client";
import React, { useRef, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { useGLTF, AsciiRenderer, useAnimations, Center } from '@react-three/drei';
import * as THREE from 'three';


import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

// --- MONKEY PATCH TO FIX GETIMAGEDATA CRASH ---
if (typeof window !== 'undefined' && typeof CanvasRenderingContext2D !== 'undefined') {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  if (!(CanvasRenderingContext2D.prototype as any)._isPatchedForAscii) {
    const originalGetImageData = CanvasRenderingContext2D.prototype.getImageData;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    CanvasRenderingContext2D.prototype.getImageData = function(sx: number, sy: number, sw: number, sh: number, ...args: any[]) {
      const safeSx = Math.floor(Number(sx) || 0);
      const safeSy = Math.floor(Number(sy) || 0);
      const safeSw = Math.max(1, Math.floor(Number(sw) || 1));
      const safeSh = Math.max(1, Math.floor(Number(sh) || 1));
      return originalGetImageData.call(this, safeSx, safeSy, safeSw, safeSh, ...args);
    };
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (CanvasRenderingContext2D.prototype as any)._isPatchedForAscii = true;
  }
}
// ----------------------------------------------

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

function HorseModel() {
  const { scene, animations } = useGLTF('/source/horse.glb');
  const group = useRef<THREE.Group>(null);
  
  const { actions } = useAnimations(animations, group);
  useEffect(() => {
    if (actions && Object.keys(actions).length > 0) {
      const firstActionKey = Object.keys(actions)[0];
      actions[firstActionKey]?.reset().play();
    }
    // Scene and animations are ready, notify the loading screen to start!
    window.dispatchEvent(new Event('3d-model-loaded'));
  }, [actions]);
  
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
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

    // Babak 1: Dari atas halaman sampai menyentuh bagian atas komponen #works
    const tl1 = gsap.timeline({
      scrollTrigger: {
        trigger: '.layout-wrapper',
        start: 'top top',
        endTrigger: '#works',
        end: 'top top',
        scrub: 1.5,
      }
    });

    // POV: Berubah menuju "Third Player" (Kamera mengikuti dari belakang punggung)
    tl1.to(group.current.position, {
      y: -1.5, 
      z: 0,
      x: isMobile ? 0 : 0.8, 
      ease: 'power2.inOut'
    }, 0)
    .to(group.current.rotation, {
      x: 0.2, 
      y: Math.PI - 0.4, 
      z: 0, 
      ease: 'power1.inOut'
    }, 0)
    .to(group.current.scale, {
      x: 2.2,
      y: 2.2,
      z: 2.2, 
      ease: 'power1.inOut'
    }, 0);

    // FASE FREEZE: Selama berada di dalam #works, tidak ada scroll trigger yang berjalan, 
    // sehingga kuda membeku dan hanya melakukan auto-rotasi bawaan yang lambat.

    // Babak 2: Dari akhir komponen #works sampai dasar halaman
    const tl2 = gsap.timeline({
      scrollTrigger: {
        trigger: '#works',
        start: 'bottom bottom',
        endTrigger: document.body,
        end: 'bottom bottom',
        scrub: 1.5,
      }
    });

    // POV: "Cinematic Side Pan" atau Isometric (Berubah ke sudut pandang kamera pelacak dari samping)
    tl2.to(group.current.rotation, {
      x: -0.2, 
      y: Math.PI / 2, 
      z: -0.1,
      ease: 'power1.inOut'
    }, 0)
    .to(group.current.position, {
      x: isMobile ? 0 : -0.5,
      y: 0,
      ease: 'power1.inOut'
    }, 0)
    .to(group.current.scale, {
      x: 2.5,
      y: 2.5,
      z: 2.5, 
      ease: 'power1.inOut'
    }, 0);

  }, { dependencies: [isMobile, elementsReady] });

  useEffect(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.material = new THREE.MeshStandardMaterial({
          color: 0xffffff,
          roughness: 0.1,
          metalness: 0.9
        });
      }
    });
  }, [scene]);

  return (
    // Posisi awal: POV Sudut Samping Bawah (Low Angle Side Cam) layaknya Opening Cutscene
    // Skala raksasa (3.0), rotasi menghadap serong, dan kamera mendongak dari bawah kaki kuda
    // Disesuaikan x=0 agar kuda berada di tengah layar pada mobile, menghindari blok hitam di satu sisi
    <group ref={group} position={[0, 0.5, 2.5]} rotation={[-0.3, Math.PI / 4, 0.1]} scale={3.0}>
      <Center>
        <primitive object={scene} />
      </Center>
    </group>
  );
}

export default function HorseAsciiBackground() {
  return (
    <div style={{ 
      position: 'fixed', 
      top: '-5vh', 
      left: '-5vw', 
      width: '110vw', 
      height: '110vh', 
      pointerEvents: 'none', 
      userSelect: 'none',
      overflow: 'hidden'
    }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }} dpr={1} gl={{ alpha: true }}>
        <ambientLight intensity={1} />
        <directionalLight position={[10, 10, 10]} intensity={3} />
        
        <HorseModel />
        
        <AsciiRenderer 
          fgColor="#333333" 
          bgColor="transparent" 
          characters="  .,-~:;=!*#$@01" 
          resolution={0.25}
          invert={false} 
        />
      </Canvas>
    </div>
  );
}

useGLTF.preload('/source/horse.glb');

