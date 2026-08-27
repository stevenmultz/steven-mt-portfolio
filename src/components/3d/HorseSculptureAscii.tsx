"use client";
import '@/lib/polyfills';
import { useRef, useEffect } from 'react';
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

  // Deteksi mobile sekali saat mount — disimpan di ref agar bisa diakses di useFrame
  // tanpa memicu re-render (ref tidak re-render komponen saat berubah)
  const isMobileRef = useRef(false);
  useEffect(() => {
    isMobileRef.current =
      window.matchMedia('(hover: none) and (pointer: coarse)').matches ||
      window.innerWidth <= 991;
  }, []);

  useEffect(() => {
    // Mobile: tidak perlu listen scroll — useFrame tidak akan pakai scrollY
    if (isMobileRef.current) return;

    const onScroll = () => {
      scrollY.current = window.scrollY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useFrame((state, delta) => {
    if (!group.current) return;

    // MOBILE: rotasi konstan pelan tanpa membaca scrollY.
    // Scroll-reactive animation (baca scrollY diff, hitung velocity) sangat berat
    // di mobile karena berjalan setiap frame dan bersaing dengan scroll compositing.
    if (isMobileRef.current) {
      group.current.rotation.y += delta * 0.25;
      return;
    }

    // DESKTOP: scroll-reactive velocity animation seperti semula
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

    currentVelocity.current += (targetVelocity - currentVelocity.current) * 0.08;
    const baseRotationSpeed = 0.2 * scrollDirection.current;
    const totalRotationSpeed = baseRotationSpeed + currentVelocity.current;
    group.current.rotation.y += delta * totalRotationSpeed;
    lastScrollY.current = currentScrollY;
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
    <group ref={group} scale={0.036} position={[1.2, 0.4, 0]}>
      <Center>
        <primitive object={scene} />
      </Center>
    </group>
  );
}

export default function HorseSculptureAscii() {
  return (
    // Mobile: diperkecil (35vh, max 280px) dan DPR diturunkan ke 0.5
    // untuk mengurangi beban GPU yang bersaing dengan scroll compositing.
    // Desktop: tetap 60vh, 500px, DPR 1.
    <div className="horse-sculpture-container" style={{ 
      position: 'relative',
      width: '100%', 
      height: 'clamp(260px, 35svh, 500px)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      pointerEvents: 'none', 
      userSelect: 'none',
      overflow: 'hidden'
    }}>
      <Canvas
        camera={{ position: [0, 0, 20], fov: 50 }}
        // dpr responsive: mobile 0.5 (setengah resolusi render = 75% less GPU work),
        // desktop 1. Pakai array untuk breakpoint otomatis dari R3F.
        dpr={[0.5, 1]}
        gl={{ alpha: true }}
      >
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
