"use client";

import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const CUBE_COUNT = 40;

export const threeDStreamState = { speedMultiplier: 1, direction: 1 };

const GHOST_COUNT = 4; // Use 4 ghosts for a clearer trail

const InstancedCubes = () => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const ghostRefs = useRef<THREE.InstancedMesh[]>([]);
  
  // Instance data: position, speed, startPos
  const instanceData = useMemo(() => {
    const data = [];
    const colors = ['#ffffff', '#bbbbbb', '#888888', '#555555'];
    const tempColor = new THREE.Color();
    
    const colorArray = new Float32Array(CUBE_COUNT * 3);
    
    for (let i = 0; i < CUBE_COUNT; i++) {
      const startX = (Math.random() - 0.5) * 25;
      const startY = (Math.random() - 0.5) * 25;
      const startZ = 5 - Math.random() * 35;
      
      const speed = 2.0 + Math.random() * 4.0;
      const hasEcho = Math.random() > 0.85; // Only ~15% of cubes have echoes
      
      data.push({
        startPos: new THREE.Vector3(startX, startY, startZ),
        currentPos: new THREE.Vector3(startX, startY, startZ),
        speed,
        hasEcho,
        history: hasEcho ? Array.from({ length: 80 }, () => new THREE.Vector3(startX, startY, startZ)) : null,
        historyIndex: 0,
      });
      
      const colorHex = colors[Math.floor(Math.random() * colors.length)];
      tempColor.set(colorHex);
      tempColor.toArray(colorArray, i * 3);
    }
    return { data, colorArray };
  }, []);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  const initialRotation = useMemo(() => {
    return new THREE.Euler(
      Math.random() * 0.2, 
      Math.random() * 0.2, 
      Math.random() * 0.2
    );
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    
    for (let i = 0; i < CUBE_COUNT; i++) {
      const cube = instanceData.data[i];
      
      // Move Z (direction 1 = away/inside, direction -1 = towards/outside)
      cube.currentPos.z -= cube.speed * threeDStreamState.speedMultiplier * threeDStreamState.direction * delta;
      
      // Add drift
      cube.currentPos.x += Math.sin(state.clock.elapsedTime * 0.5 + cube.startPos.x) * 0.2 * delta;
      cube.currentPos.y += Math.cos(state.clock.elapsedTime * 0.5 + cube.startPos.y) * 0.2 * delta;

      // Reset if too far forward
      if (cube.currentPos.z < -30) {
        cube.currentPos.z = 10;
        cube.currentPos.x = (Math.random() - 0.5) * 25;
        cube.currentPos.y = (Math.random() - 0.5) * 25;
        if (cube.hasEcho && cube.history) {
          cube.history.forEach(v => v.copy(cube.currentPos));
        }
      }
      
      // Reset if pushed too far backward (prevents clustering out of bounds on weird scrub states)
      if (cube.currentPos.z > 15) {
        cube.currentPos.z = -30;
        cube.currentPos.x = (Math.random() - 0.5) * 25;
        cube.currentPos.y = (Math.random() - 0.5) * 25;
        if (cube.hasEcho && cube.history) {
          cube.history.forEach(v => v.copy(cube.currentPos));
        }
      }

      // History tracking for sporadic echoes using a pre-allocated Circular Buffer to avoid GC pressure
      if (cube.hasEcho && cube.history) {
        // Move index backwards (wrapping around) and copy current position
        cube.historyIndex = (cube.historyIndex - 1 + 80) % 80;
        cube.history[cube.historyIndex].copy(cube.currentPos);
      }

      // Main Mesh
      dummy.position.copy(cube.currentPos);
      dummy.rotation.copy(initialRotation);
      dummy.scale.set(1, 1, 1);
      dummy.lookAt(cube.currentPos.x, cube.currentPos.y, -100);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);

      // Ghost Meshes
      if (cube.hasEcho && cube.history) {
        // Tighter gap but more instances to form a visible trail
        const ghostFrames = [12, 24, 36, 48]; 
        for (let g = 0; g < GHOST_COUNT; g++) {
          if (ghostRefs.current[g]) {
            // Calculate circular buffer index based on current historyIndex
            const histIndex = (cube.historyIndex + ghostFrames[g]) % 80;
            const histPos = cube.history[histIndex];
            
            if (histPos) {
              dummy.position.copy(histPos);
              dummy.rotation.copy(initialRotation);
              dummy.lookAt(histPos.x, histPos.y, -100);
              
              const scaleAmount = 1 - (g * 0.2); // 0.8, 0.6, 0.4, 0.2
              dummy.scale.set(scaleAmount, scaleAmount, scaleAmount);
              
              dummy.updateMatrix();
              ghostRefs.current[g].setMatrixAt(i, dummy.matrix);
            } else {
              dummy.position.set(0, 0, 1000);
              dummy.scale.set(0, 0, 0);
              dummy.updateMatrix();
              ghostRefs.current[g].setMatrixAt(i, dummy.matrix);
            }
          }
        }
      } else {
        // Hide ghosts for non-echo cubes
        for (let g = 0; g < GHOST_COUNT; g++) {
          if (ghostRefs.current[g]) {
            dummy.position.set(0, 0, 1000);
            dummy.scale.set(0, 0, 0);
            dummy.updateMatrix();
            ghostRefs.current[g].setMatrixAt(i, dummy.matrix);
          }
        }
      }
    }
    
    meshRef.current.instanceMatrix.needsUpdate = true;
    for (let g = 0; g < GHOST_COUNT; g++) {
      if (ghostRefs.current[g]) {
        ghostRefs.current[g].instanceMatrix.needsUpdate = true;
      }
    }
  });

  const geometry = useMemo(() => {
    // Made it slightly shorter (Z-axis is the third parameter)
    const geo = new THREE.BoxGeometry(0.15, 0.15, 1.5);
    geo.setAttribute('color', new THREE.InstancedBufferAttribute(instanceData.colorArray, 3));
    return geo;
  }, [instanceData.colorArray]);

  const matMain = useMemo(() => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.5 }), []);
  const matGhost1 = useMemo(() => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.5, transparent: true, opacity: 0.6 }), []);
  const matGhost2 = useMemo(() => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.5, transparent: true, opacity: 0.4 }), []);
  const matGhost3 = useMemo(() => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.5, transparent: true, opacity: 0.2 }), []);
  const matGhost4 = useMemo(() => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.5, transparent: true, opacity: 0.1 }), []);

  return (
    <group>
      <instancedMesh ref={meshRef} args={[geometry, matMain, CUBE_COUNT]} />
      <instancedMesh ref={(el) => { if(el) ghostRefs.current[0] = el }} args={[geometry, matGhost1, CUBE_COUNT]} />
      <instancedMesh ref={(el) => { if(el) ghostRefs.current[1] = el }} args={[geometry, matGhost2, CUBE_COUNT]} />
      <instancedMesh ref={(el) => { if(el) ghostRefs.current[2] = el }} args={[geometry, matGhost3, CUBE_COUNT]} />
      <instancedMesh ref={(el) => { if(el) ghostRefs.current[3] = el }} args={[geometry, matGhost4, CUBE_COUNT]} />
    </group>
  );
};

export default function MonochromeObjects3D() {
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
    <div ref={containerRef} className="monochrome-3d-wrapper" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 15, opacity: 0 }}>
      <Canvas frameloop={isInView ? "always" : "demand"} dpr={[1, 1.5]} camera={{ position: [0, 0, 10], fov: 60 }} style={{ pointerEvents: 'none' }}>
        <fog attach="fog" args={['#050505', 10, 25]} />
        <ambientLight intensity={1} />
        <directionalLight position={[10, 10, 5]} intensity={2} />
        <directionalLight position={[-10, -10, -5]} intensity={1} color="#ffffff" />
        <InstancedCubes />
      </Canvas>
    </div>
  );
}
