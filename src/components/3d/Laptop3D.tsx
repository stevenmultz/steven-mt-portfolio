"use client";

import React, { useRef, useEffect, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Center, Environment } from '@react-three/drei';
import * as THREE from 'three';

function LaptopModel() {
  const { scene } = useGLTF('/laptop.glb');
  const rotationGroupRef = useRef<THREE.Group>(null);
  const floatGroupRef = useRef<THREE.Group>(null);

  const chromeMaterial = React.useMemo(() => new THREE.MeshStandardMaterial({
    color: '#ffffff', // Putih murni untuk refleksi maksimal
    roughness: 0.0,   // 0 = licin sempurna (cermin)
    metalness: 1.0,   // 1 = 100% metal (chrome)
    envMapIntensity: 2.5 // Meningkatkan intensitas pantulan lingkungan
  }), []);

  // Traverse model untuk mengubah warnanya jadi CHROME MENGKILAT dan mencegah memory leak
  useEffect(() => {
    if (scene) {
      scene.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          // Dispose original materials from the GLTF to free up GPU memory
          if (mesh.material && mesh.material !== chromeMaterial) {
            if (Array.isArray(mesh.material)) {
              mesh.material.forEach(m => m.dispose());
            } else {
              mesh.material.dispose();
            }
          }
          mesh.material = chromeMaterial;
        }
      });
    }
  }, [scene, chromeMaterial]);

  // Cleanup material saat komponen di-unmount agar RAM/VRAM tidak penuh
  useEffect(() => {
    return () => {
      chromeMaterial.dispose();
    };
  }, [chromeMaterial]);

  useFrame((state, delta) => {
    if (rotationGroupRef.current) {
      rotationGroupRef.current.rotation.y += delta * 0.8; 
    }
    if (floatGroupRef.current) {
      floatGroupRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
    }
  });

  return (
    <group ref={floatGroupRef}>
      <group ref={rotationGroupRef}>
        <Center>
          <primitive object={scene} scale={0.05} />
        </Center>
      </group>
    </group>
  );
}





export default function Laptop3D() {
  const [isInView, setIsInView] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0, rootMargin: '200px 0px' }
    );
    
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef} style={{ width: '100%', height: '100%', pointerEvents: 'none' }}>
      <Canvas
        frameloop={isInView ? "always" : "demand"}
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={1.0} />
        <directionalLight position={[10, 10, 5]} intensity={2.0} />
        <directionalLight position={[-10, -10, -5]} intensity={1.0} />
        <directionalLight position={[0, 10, 0]} intensity={1.5} />
        
        {/* Menggunakan Procedural Environment lokal agar tidak perlu download file HDR 1MB+ dari internet */}
        <Environment frames={1} resolution={256}>
          {/* Langit buatan sederhana: atas putih-abu terang, bawah gelap, agar chrome memantulkannya */}
          <mesh scale={100}>
            <sphereGeometry />
            <meshBasicMaterial side={THREE.BackSide} color="#dddddd" />
          </mesh>
          <directionalLight position={[5, 5, 5]} intensity={2} color="#ffffff" />
          <directionalLight position={[-5, 5, -5]} intensity={1} color="#aaaaff" />
        </Environment>
        
        <Suspense fallback={null}>
          <LaptopModel />
        </Suspense>
      </Canvas>
    </div>
  );
}
