"use client";
import '@/lib/polyfills';
import { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, AsciiRenderer, Center } from '@react-three/drei';
import * as THREE from 'three';

function HorseSculptureModel() {
  const { scene } = useGLTF('/horse_sculpture.glb');
  const group = useRef<THREE.Group>(null);
  const scrollY = useRef(typeof window !== 'undefined' ? window.scrollY : 0);
  const lastScrollY = useRef(typeof window !== 'undefined' ? window.scrollY : 0);
  const currentVelocity = useRef(0);
  const scrollDirection = useRef(1); // 1 for forward, -1 for backward
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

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

        // Reduced sensitivity so it's not too wild, but still noticeable
        targetVelocity = scrollDelta * 0.15; 
        
        // Lower maximum spin speed so it doesn't become a helicopter
        if (targetVelocity > 4) targetVelocity = 4;
        if (targetVelocity < -4) targetVelocity = -4; 
      }

      // Snappier interpolation for immediate response, but still smooth decay
      currentVelocity.current += (targetVelocity - currentVelocity.current) * 0.08;

      // Base speed adapts to the last scroll direction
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
          metalness: 0.8
        });
      }
    });
    
    if (typeof window !== 'undefined') {
      // Memberitahu LandingExperience bahwa 3D model sudah selesai di-*render*
      window.dispatchEvent(new Event('3d-model-loaded'));
    }
  }, [scene]);

  return (
    <group ref={group} scale={isMobile ? 0.02 : 0.036} position={isMobile ? [0, 0, 0] : [1.2, 0.4, 0]}>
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
      overflow: 'hidden'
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

