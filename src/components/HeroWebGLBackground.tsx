"use client";

import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { MeshDistortMaterial, Float, Environment, Text } from '@react-three/drei';
import * as THREE from 'three';

import gsap from 'gsap';

function LiquidBlob({ onClick }: { onClick: () => void }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<any>(null);
  const [hovered, setHover] = useState(false);

  const targetRotation = useRef({ x: 0, y: 0 });
  const entranceScale = useRef(0);
  const hasEntered = useRef(false);

  useEffect(() => {
    // Pop in precisely at 3.4s when curtain opens
    gsap.to(entranceScale, {
      current: 1,
      duration: 1.5,
      delay: 3.4,
      ease: 'elastic.out(1, 0.6)',
      onComplete: () => {
        hasEntered.current = true;
      }
    });
  }, []);

  useFrame((state, delta) => {
    if (meshRef.current) {
      const mouseX = (state.pointer.x * Math.PI) / 4;
      const mouseY = (state.pointer.y * Math.PI) / 4;

      targetRotation.current.x += (mouseY - targetRotation.current.x) * 0.05;
      targetRotation.current.y += (mouseX - targetRotation.current.y) * 0.05;

      meshRef.current.rotation.x = targetRotation.current.x;
      meshRef.current.rotation.y = targetRotation.current.y;

      // Smoothly animate distortion and speed based on hover state
      if (materialRef.current) {
        const targetDistort = hovered ? 0.6 : 0.4;
        const targetSpeed = hovered ? 5 : 2;
        
        materialRef.current.distort += (targetDistort - materialRef.current.distort) * 0.05;
        materialRef.current.speed += (targetSpeed - materialRef.current.speed) * 0.05;
      }
      
      // Smooth scale on hover + Scroll progress
      const scrollY = typeof window !== 'undefined' ? window.scrollY : 0;
      // The pin distance is 250vh, so we use 2.5 * innerHeight for our progress max
      const pinDistance = typeof window !== 'undefined' ? window.innerHeight * 2.5 : 1000;
      const scrollProgress = Math.min(scrollY / pinDistance, 1);
      
      const isMobile = typeof window !== 'undefined' ? window.innerWidth < 768 : false;
      const mobileMultiplier = isMobile ? 0.65 : 1.0;

      if (!hasEntered.current && scrollProgress === 0) {
        // Direct assignment during entrance for sharp elastic effect
        const s = entranceScale.current * mobileMultiplier;
        meshRef.current.scale.set(s, s, s);
      } else {
        // Lerp based scaling after entrance is complete
        const baseScale = hovered ? 1.1 : 1;
        // Exponential scale: grows slowly at first, then explodes massively at the end to engulf the camera
        const explosionScale = Math.pow(scrollProgress, 5) * 60;
        const finalScale = (baseScale + explosionScale) * mobileMultiplier;
        
        // Fast lerp so it keeps up with fast scrolling
        meshRef.current.scale.lerp(new THREE.Vector3(finalScale, finalScale, finalScale), 0.15);
      }
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh
        ref={meshRef}
        onPointerOver={() => { setHover(true); document.body.style.cursor = 'pointer'; }}
        onPointerOut={() => { setHover(false); document.body.style.cursor = 'default'; }}
        onPointerDown={(e) => { e.stopPropagation(); onClick(); }}
        scale={1}
      >
        <icosahedronGeometry args={[1.8, 64]} />
        <MeshDistortMaterial
          ref={materialRef}
          color="#ffffff"
          envMapIntensity={1}
          clearcoat={1}
          clearcoatRoughness={0.3}
          metalness={0.7}
          roughness={0.4}
          distort={0.4}
          speed={2}
          side={THREE.DoubleSide}
        />
      </mesh>
    </Float>
  );
}

function DynamicLights() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.2;
      groupRef.current.rotation.z = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <pointLight position={[3.5, 2, 2.5]} color="#2563eb" intensity={60} distance={15} />
      <pointLight position={[-3.5, -2, 2.5]} color="#eab308" intensity={60} distance={15} />
      <pointLight position={[2, -3.5, -2.5]} color="#16a34a" intensity={60} distance={15} />
      <pointLight position={[-2, 3.5, -2.5]} color="#dc2626" intensity={60} distance={15} />
    </group>
  );
}

interface FloatingSymbolData {
  id: number;
  symbol: string;
  color: string;
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  rotationSpeed: THREE.Vector3;
  createdAt: number;
}

function FloatingSymbolMesh({ data }: { data: FloatingSymbolData }) {
  const meshRef = useRef<any>(null);
  const materialRef = useRef<THREE.MeshStandardMaterial>(null);
  
  const pos = useRef(data.position.clone());
  const vel = useRef(data.velocity.clone());
  const scale = useRef(0.01);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    
    // Move
    pos.current.addScaledVector(vel.current, delta);
    meshRef.current.position.copy(pos.current);
    
    // Friction/drag creates a smooth deceleration after the burst
    vel.current.multiplyScalar(Math.pow(0.05, delta)); 

    // Rotation
    meshRef.current.rotation.x += data.rotationSpeed.x * delta;
    meshRef.current.rotation.y += data.rotationSpeed.y * delta;
    meshRef.current.rotation.z += data.rotationSpeed.z * delta;

    // Smooth scale up (pop out effect)
    if (scale.current < 1) {
      scale.current += delta * 6;
      meshRef.current.scale.setScalar(Math.min(scale.current, 1));
    }

    // Fade out
    const age = (Date.now() - data.createdAt) / 1000;
    if (materialRef.current) {
      if (age > 0.8) {
        materialRef.current.opacity = Math.max(0, 1 - (age - 0.8) * 1.5);
      }
    }
  });

  return (
    <Text
      ref={meshRef}
      position={data.position}
      fontSize={0.9}
      fontWeight="bold"
      font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuGKYMZhrib2Bg-4.ttf"
    >
      {data.symbol}
      <meshStandardMaterial 
        ref={materialRef} 
        color={data.color} 
        emissive={data.color}
        emissiveIntensity={2}
        transparent 
        opacity={1} 
      />
    </Text>
  );
}

function InteractiveScene() {
  const [symbols, setSymbols] = useState<FloatingSymbolData[]>([]);

  const handlePointerDown = () => {
    const newSymbols: FloatingSymbolData[] = [];
    const symList = ['[]', '&', '+', '>'];
    const colors = ['#2563eb', '#eab308', '#16a34a', '#dc2626'];
    
    const count = 6 + Math.floor(Math.random() * 4); // more symbols per burst
    
    for (let i = 0; i < count; i++) {
      // Create random omnidirectional velocity
      const vel = new THREE.Vector3(
        (Math.random() - 0.5),
        (Math.random() - 0.5),
        (Math.random() - 0.5)
      ).normalize().multiplyScalar(Math.random() * 15 + 15);

      newSymbols.push({
        id: Date.now() + i + Math.random(),
        symbol: symList[i % 4],
        color: colors[i % 4],
        // Start exactly in the center so they come out from INSIDE the blob
        position: new THREE.Vector3(0, 0, 0),
        velocity: vel,
        rotationSpeed: new THREE.Vector3(
          (Math.random() - 0.5) * 15,
          (Math.random() - 0.5) * 15,
          (Math.random() - 0.5) * 15
        ),
        createdAt: Date.now()
      });
    }
    setSymbols(prev => [...prev, ...newSymbols]);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setSymbols(prev => prev.filter(s => Date.now() - s.createdAt < 2000));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <LiquidBlob onClick={handlePointerDown} />
      {symbols.map(s => <FloatingSymbolMesh key={s.id} data={s} />)}
    </>
  );
}

export default function HeroWebGLBackground() {
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'auto' }}>
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
        <color attach="background" args={['#050505']} />
        <fog attach="fog" args={['#050505', 5, 20]} />
        
        <ambientLight intensity={0.2} />
        <DynamicLights />
        <Environment preset="city" />

        <InteractiveScene />

        <EffectComposer>
          <Bloom luminanceThreshold={0.5} luminanceSmoothing={0.9} height={300} intensity={1.2} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
