"use client";

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const CUBE_COUNT = 80;
const GHOST_COUNT = 3;

export const threeDStreamState = { speedMultiplier: 1 };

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
      
      data.push({
        startPos: new THREE.Vector3(startX, startY, startZ),
        currentPos: new THREE.Vector3(startX, startY, startZ),
        speed,
        history: [] as THREE.Vector3[],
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
      
      // Move Z
      cube.currentPos.z -= cube.speed * threeDStreamState.speedMultiplier * delta;
      
      // Add drift
      cube.currentPos.x += Math.sin(state.clock.elapsedTime * 0.5 + cube.startPos.x) * 0.2 * delta;
      cube.currentPos.y += Math.cos(state.clock.elapsedTime * 0.5 + cube.startPos.y) * 0.2 * delta;

      // Reset if too far forward
      if (cube.currentPos.z < -30) {
        cube.currentPos.z = 10;
        cube.currentPos.x = (Math.random() - 0.5) * 25;
        cube.currentPos.y = (Math.random() - 0.5) * 25;
        cube.history = [];
      }
      
      // Reset if pushed too far backward (prevents clustering out of bounds on weird scrub states)
      if (cube.currentPos.z > 15) {
        cube.currentPos.z = -30;
        cube.currentPos.x = (Math.random() - 0.5) * 25;
        cube.currentPos.y = (Math.random() - 0.5) * 25;
        cube.history = [];
      }

      // History
      cube.history.unshift(cube.currentPos.clone());
      if (cube.history.length > 50) {
        cube.history.pop();
      }

      // Main Mesh
      dummy.position.copy(cube.currentPos);
      dummy.rotation.copy(initialRotation);
      dummy.lookAt(cube.currentPos.x, cube.currentPos.y, -100);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
      
      // Ghosts
      const ghostFrames = [15, 30, 45];
      for (let g = 0; g < GHOST_COUNT; g++) {
        if (ghostRefs.current[g]) {
          const histPos = cube.history[ghostFrames[g]];
          if (histPos) {
            dummy.position.copy(histPos);
            dummy.rotation.copy(initialRotation);
            dummy.lookAt(histPos.x, histPos.y, -100);
            dummy.updateMatrix();
            ghostRefs.current[g].setMatrixAt(i, dummy.matrix);
          } else {
            // Hide if no history
            dummy.position.set(0, 0, 1000);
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
    const geo = new THREE.BoxGeometry(0.4, 0.4, 0.4);
    geo.setAttribute('color', new THREE.InstancedBufferAttribute(instanceData.colorArray, 3));
    return geo;
  }, [instanceData.colorArray]);

  const matMain = useMemo(() => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.5 }), []);
  const matGhost1 = useMemo(() => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.5, transparent: true, opacity: 0.4 }), []);
  const matGhost2 = useMemo(() => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.5, transparent: true, opacity: 0.15 }), []);
  const matGhost3 = useMemo(() => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.5, transparent: true, opacity: 0.05 }), []);

  return (
    <group>
      <instancedMesh ref={meshRef} args={[geometry, matMain, CUBE_COUNT]} />
      <instancedMesh ref={(el) => { if(el) ghostRefs.current[0] = el }} args={[geometry, matGhost1, CUBE_COUNT]} />
      <instancedMesh ref={(el) => { if(el) ghostRefs.current[1] = el }} args={[geometry, matGhost2, CUBE_COUNT]} />
      <instancedMesh ref={(el) => { if(el) ghostRefs.current[2] = el }} args={[geometry, matGhost3, CUBE_COUNT]} />
    </group>
  );
};

export default function MonochromeObjects3D() {
  return (
    <div className="monochrome-3d-wrapper" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 15, opacity: 0 }}>
      <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
        <fog attach="fog" args={['#050505', 10, 25]} />
        <ambientLight intensity={1} />
        <directionalLight position={[10, 10, 5]} intensity={2} />
        <directionalLight position={[-10, -10, -5]} intensity={1} color="#ffffff" />
        <InstancedCubes />
      </Canvas>
    </div>
  );
}
