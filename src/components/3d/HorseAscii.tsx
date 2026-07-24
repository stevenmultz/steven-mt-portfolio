"use client";
import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, AsciiRenderer, useAnimations, Center } from '@react-three/drei';
import * as THREE from 'three';

// --- MONKEY PATCH TO FIX GETIMAGEDATA CRASH ---
if (typeof window !== 'undefined' && typeof CanvasRenderingContext2D !== 'undefined') {
  if (!(CanvasRenderingContext2D.prototype as { _isPatchedForAscii?: boolean })._isPatchedForAscii) {
    const originalGetImageData = CanvasRenderingContext2D.prototype.getImageData;
    CanvasRenderingContext2D.prototype.getImageData = function(sx: number, sy: number, sw: number, sh: number) {
      // Pastikan semua parameter diconvert ke integer (long) dan tangani NaN
      const safeSx = Math.floor(Number(sx) || 0);
      const safeSy = Math.floor(Number(sy) || 0);
      const safeSw = Math.max(1, Math.floor(Number(sw) || 1));
      const safeSh = Math.max(1, Math.floor(Number(sh) || 1));
      return originalGetImageData.call(this, safeSx, safeSy, safeSw, safeSh);
    };
    (CanvasRenderingContext2D.prototype as { _isPatchedForAscii?: boolean })._isPatchedForAscii = true;
  }
}
// ----------------------------------------------

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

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
      actions[firstActionKey]?.play();
    }
    // Scene and animations are ready, notify the loading screen to start!
    window.dispatchEvent(new Event('3d-model-loaded'));
  }, [actions]);
  
  useFrame(() => {
    // Auto-rotation has been removed as requested. Movement is now purely driven by ScrollTrigger.
  });

  useGSAP(() => {
    if (!group.current) return;

    // Babak 1: Dari atas halaman sampai menyentuh bagian atas komponen #works
    const tl1 = gsap.timeline({
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        endTrigger: '#works',
        end: 'top top',
        scrub: 1.5,
      }
    });

    // POV: Berubah menuju "Third Player" (Kamera mengikuti dari belakang punggung)
    tl1.to(group.current.position, {
      y: -1.5, // Kamera agak ke atas menatap ke bawah
      z: 0,
      x: 0.8, // Sedikit bergeser ke kanan layar agar karakter di kiri (seperti game third person)
      ease: 'power2.inOut'
    }, 0)
    .to(group.current.rotation, {
      x: 0.2, // Sedikit menunduk
      y: Math.PI - 0.4, // Kuda membelakangi kita (kamera di belakang punggung)
      z: 0, 
      ease: 'power1.inOut'
    }, 0)
    .to(group.current.scale, {
      x: 2.2,
      y: 2.2,
      z: 2.2, // Tetap besar agar terasa imersif seperti di game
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
      y: Math.PI / 2, // Tampak samping penuh
      z: -0.1,
      ease: 'power1.inOut'
    }, 0)
    .to(group.current.position, {
      x: -0.5,
      y: 0,
      ease: 'power1.inOut'
    }, 0)
    .to(group.current.scale, {
      x: 2.5,
      y: 2.5,
      z: 2.5, // Perbesar kembali untuk drama akhir halaman
      ease: 'power1.inOut'
    }, 0);

  });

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
    <group ref={group} position={[-0.5, 0.5, 2.5]} rotation={[-0.3, Math.PI / 4, 0.1]} scale={3.0}>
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
      top: '-2%', 
      left: '-2%', 
      width: '104%', 
      height: '104%', 
      pointerEvents: 'none', 
      userSelect: 'none',
      overflow: 'hidden'
    }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }} dpr={1} gl={{ alpha: true }}>
        <ambientLight intensity={1} />
        <directionalLight position={[10, 10, 10]} intensity={3} />
        
        <HorseModel />
        
        <AsciiRenderer 
          fgColor="#666666" 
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
