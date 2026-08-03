"use client";
import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, AsciiRenderer, Center } from '@react-three/drei';
import * as THREE from 'three';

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

function HorseSculptureModel() {
  const { scene } = useGLTF('/horse_sculpture.glb');
  const group = useRef<THREE.Group>(null);
  const lastScrollY = useRef(typeof window !== 'undefined' ? window.scrollY : 0);
  const currentVelocity = useRef(0);

  useFrame((state, delta) => {
    if (group.current) {
      const currentScrollY = window.scrollY;
      const scrollDelta = currentScrollY - lastScrollY.current;
      
      // Calculate target velocity based on scroll direction and speed
      let targetVelocity = 0;
      if (Math.abs(scrollDelta) > 0) {
        targetVelocity = scrollDelta * 0.08; // Decreased sensitivity for more natural feel
        
        // Clamp maximum spin speed to prevent wild rotations
        if (targetVelocity > 3) targetVelocity = 3;
        if (targetVelocity < -3.8) targetVelocity = -3.8; 
      }

      // Smoother interpolation (lowered from 0.1 to 0.04 for buttery smooth decay)
      currentVelocity.current += (targetVelocity - currentVelocity.current) * 0.04;

      // Base speed is 0.4. Scroll velocity adds to it. 
      // If scrolling up (negative delta), it subtracts enough to reverse direction.
      const baseRotationSpeed = 0.4;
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
          metalness: 0.8
        });
      }
    });
  }, [scene]);

  return (
    <group ref={group} scale={0.040} position={[0.8, -0.2, 0]}>
      <Center>
        <primitive object={scene} />
      </Center>
    </group>
  );
}

export default function HorseSculptureAscii() {
  return (
    <div className="horse-sculpture-container" style={{ 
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
      marginTop: '2rem',
      marginBottom: '2rem'
    }}>
      <Canvas camera={{ position: [0, 0, 20], fov: 50 }} dpr={1} gl={{ alpha: true }}>
        <ambientLight intensity={1} />
        <directionalLight position={[10, 10, 10]} intensity={3} />
        
        <HorseSculptureModel />
        
        <AsciiRenderer 
          fgColor="#ffffff" 
          bgColor="transparent" 
          characters="  .,-~:;=!*#$@01" 
          resolution={0.25}
          invert={false} 
        />
      </Canvas>
    </div>
  );
}

useGLTF.preload('/horse_sculpture.glb');
