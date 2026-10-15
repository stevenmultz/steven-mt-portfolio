'use client';

import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { useGLTF, useAnimations, Center } from '@react-three/drei';
import * as THREE from 'three';
import { useClientIsMobile } from '@/hooks/useClientIsMobile';
import { BREAKPOINTS } from '@/constants/breakpoints';
import { APP_EVENTS } from '@/lib/events';
import { gsap } from '@/lib/gsap';
import { HEX } from '@/constants/colors';

const GLB_PATH = '/source/horse.glb';

function CameraController({ isMobile }: { isMobile: boolean }) {
  const { camera, scene } = useThree();
  const [sideViewReady, setSideViewReady] = useState(false);

  useEffect(() => {
    // Posisi kamera dinaikkan sedikit ke tengah (Y = 1.0)
    const targetY = isMobile ? 0.7 : 1.0; 
    
    camera.position.set(0, targetY, isMobile ? 5.5 : 5);
    camera.lookAt(0, targetY, 0);

    const lookTarget = new THREE.Vector3(0, targetY, 0);

    const handleLandingComplete = () => {
      // Radius orbit akhir (kuda profil menghadap kanan) — mobile & desktop sama-sama berputar ke samping
      const targetX = isMobile ? -5.2 : -5;
      const targetZ = isMobile ? 0.8 : 0.5; 

      // Animasi Kabut: Membuka perlahan dari "kosongan" (putih murni) hingga mengekspos kuda
      if (scene.fog instanceof THREE.Fog) {
        gsap.to(scene.fog, {
          near: 4.0,
          far: 9.0,
          duration: 3.0,
          ease: 'power2.out',
        });
      }

      // Kamera berputar ke samping (sama persis di mobile & desktop)
      gsap.to(camera.position, {
        x: targetX,
        y: targetY,
        z: targetZ,
        duration: 2.5,
        delay: 1.0, 
        ease: 'power2.inOut',
        onUpdate: () => {
          camera.lookAt(lookTarget);
        },
        onComplete: () => {
          setSideViewReady(true);
          window.dispatchEvent(new Event(APP_EVENTS.HORSE_SIDEVIEW_READY));
        }
      });
    };

    window.addEventListener(APP_EVENTS.LANDING_COMPLETE, handleLandingComplete);
    return () => window.removeEventListener(APP_EVENTS.LANDING_COMPLETE, handleLandingComplete);
  }, [camera, isMobile, scene]);

  // Subtle dynamic camera parallax with mouse
  useFrame((state, delta) => {
    if (!sideViewReady) return;
    const targetX = isMobile ? -5.2 : -5;
    const targetY = isMobile ? 0.7 : 1.0;
    const targetZ = isMobile ? 0.8 : 0.5;

    const px = THREE.MathUtils.damp(state.camera.position.x, targetX - state.pointer.x * 0.35, 2.5, delta);
    const py = THREE.MathUtils.damp(state.camera.position.y, targetY + state.pointer.y * 0.22, 2.5, delta);
    const pz = THREE.MathUtils.damp(state.camera.position.z, targetZ + state.pointer.x * 0.15, 2.5, delta);

    state.camera.position.set(px, py, pz);
    state.camera.lookAt(0, targetY, 0);
  });

  return null;
}

/*
 * FogAnimator — lives inside Canvas, accesses scene.fog via useThree.
 *
 * On LANDING_COMPLETE it animates FogExp2.density from 0.12 → 0.010.
 * Because fog is exponential-distance-based, the horse's HEAD (x≈-2 from
 * camera at x=-4.5 → shorter distance) emerges from the mist FIRST,
 * then shoulders, body, rear hooves — exactly the part-by-part reveal.
 */


interface HorseModelProps {
  isMobile: boolean;
}

function HorseModel({ isMobile }: HorseModelProps) {
  const { scene, animations } = useGLTF(GLB_PATH);
  const group = useRef<THREE.Group>(null);
  const { actions } = useAnimations(animations, group);
  const animGroup = useRef<THREE.Group>(null);
  const [sideViewReady, setSideViewReady] = useState(false);
  const actionRef = useRef<THREE.AnimationAction | null>(null);
  const lastStepTimeRef = useRef(0);

  useEffect(() => {
    if (actions && Object.keys(actions).length > 0) {
      const actionName = Object.keys(actions)[0];
      const action = actions[actionName];
      if (action) {
        action.play();
        action.setEffectiveTimeScale(1.2);
        actionRef.current = action;
      }
    }

    if (animGroup.current) {
      animGroup.current.position.z = -3.5;
      animGroup.current.rotation.y = -Math.PI / 2;
    }

    const timer = setTimeout(() => {
      window.dispatchEvent(new Event(APP_EVENTS.LANDING_COMPLETE));
    }, 300);

    const handleLandingComplete = () => {
      if (animGroup.current) {
        gsap.to(animGroup.current.position, {
          z: 0,
          duration: 3.0,
          ease: 'none', 
        });
      }
    };

    const handleSideviewReady = () => {
      setSideViewReady(true);
    };

    window.addEventListener(APP_EVENTS.LANDING_COMPLETE, handleLandingComplete);
    window.addEventListener(APP_EVENTS.HORSE_SIDEVIEW_READY, handleSideviewReady);

    return () => {
      clearTimeout(timer);
      window.removeEventListener(APP_EVENTS.LANDING_COMPLETE, handleLandingComplete);
      window.removeEventListener(APP_EVENTS.HORSE_SIDEVIEW_READY, handleSideviewReady);
    };
  }, [actions]);

  useFrame((state, delta) => {
    if (!animGroup.current) return;

    if (sideViewReady) {
      // 1. Dynamic posture & gaze: Horse subtly turns & tilts to follow cursor
      const targetRotY = -Math.PI / 2 + state.pointer.x * 0.18;
      const targetRotX = -state.pointer.y * 0.08;
      const targetRotZ = state.pointer.x * 0.04;

      animGroup.current.rotation.y = THREE.MathUtils.damp(
        animGroup.current.rotation.y,
        targetRotY,
        3.0,
        delta
      );
      animGroup.current.rotation.x = THREE.MathUtils.damp(
        animGroup.current.rotation.x,
        targetRotX,
        3.0,
        delta
      );
      animGroup.current.rotation.z = THREE.MathUtils.damp(
        animGroup.current.rotation.z,
        targetRotZ,
        3.0,
        delta
      );

      // 2. Proximity reaction: when user "strokes" or hovers near horse, gait accelerates
      const distFromCenter = Math.hypot(state.pointer.x, state.pointer.y);
      const isNearHorse = distFromCenter < 0.45;

      if (actionRef.current) {
        const targetSpeed = isNearHorse ? 1.42 : 1.2;
        actionRef.current.timeScale = THREE.MathUtils.damp(
          actionRef.current.timeScale,
          targetSpeed,
          2.5,
          delta
        );
      }

      // 3. Periodic Hoofstep Water Ripple:
      const now = performance.now();
      const strideInterval = actionRef.current ? 820 / actionRef.current.timeScale : 700;
      if (now - lastStepTimeRef.current > strideInterval) {
        lastStepTimeRef.current = now;
        window.dispatchEvent(
          new CustomEvent(APP_EVENTS.HOOF_STEP, {
            detail: {
              xRatio: isMobile ? 0.5 : 0.52,
              yRatio: isMobile ? 0.56 : 0.58,
            },
          })
        );
      }
    }
  });

  React.useLayoutEffect(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const nameLower = mesh.name.toLowerCase();
        const userDataName = mesh.userData?.name ? String(mesh.userData.name).toLowerCase() : '';
        // Matches BOTH left eye ('Sphere') and right eye ('Sphere001' / 'Sphere.001')
        const isEye = nameLower.includes('sphere') || userDataName.includes('sphere');

        if (isEye) {
          // Remove any previously attached flame sprites or point lights
          while (mesh.children.length > 0) {
            mesh.remove(mesh.children[0]);
          }

          // Sleek, neat, detailed pearl-white eye with glossy clearcoat specular highlights
          mesh.material = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color('#f0f3f6'),
            emissive: new THREE.Color('#ffffff'),
            emissiveIntensity: 0.32,
            roughness: 0.12,
            metalness: 0.05,
            clearcoat: 1.0,
            clearcoatRoughness: 0.06,
            ior: 1.5,
            reflectivity: 0.9,
          });
        } else if (mesh.material) {
          const updateMat = (m: THREE.MeshStandardMaterial) => {
            if (m.color) m.color.setHex(HEX.BLACK);
            m.map = null;
            m.roughness = 0.8;
            m.metalness = 0.1;
          };
          if (Array.isArray(mesh.material)) {
            (mesh.material as THREE.MeshStandardMaterial[]).forEach(updateMat);
          } else {
            updateMat(mesh.material as THREE.MeshStandardMaterial);
          }
        }
      }
    });
  }, [scene]);

  return (
    <group ref={animGroup}>
      <group ref={group} position={[0, isMobile ? -0.3 : -0.5, 0]} rotation={[0, Math.PI / 2, 0]} scale={isMobile ? 1.25 : 3.0}>
        <Center>
          <primitive object={scene} />
        </Center>
      </group>
    </group>
  );
}

function pseudoRandom(seed: number) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

interface AuraBlockData {
  x: number;
  y: number;
  z: number;
  targetX: number;
  targetY: number;
  speed: number;
  scaleX: number;
  scaleY: number;
  scaleZ: number;
}

function createAuraBlocks(count: number): AuraBlockData[] {
  const list: AuraBlockData[] = [];
  for (let i = 0; i < count; i++) {
    const r1 = pseudoRandom(i * 5 + 1);
    const r2 = pseudoRandom(i * 5 + 2);
    const r3 = pseudoRandom(i * 5 + 3);
    const r4 = pseudoRandom(i * 5 + 4);
    const r5 = pseudoRandom(i * 5 + 5);

    const targetX = (r1 - 0.5) * 1.5; // Streamline around horse body
    const targetY = r2 * 1.3 - 0.15;  // Near horse vertical height
    const z = (r3 - 0.5) * 7.0;       // Distributed along path [-3.5, 3.5]
    const speed = r4 * 0.3 + 0.5;     // Slow, graceful forward drift (0.5 - 0.8 units/s)

    list.push({
      x: targetX,
      y: targetY,
      z,
      targetX,
      targetY,
      speed,
      scaleX: 0.02 + r5 * 0.012,      // Small micro-cube
      scaleY: 0.02 + r1 * 0.012,
      scaleZ: 0.028 + r2 * 0.015,
    });
  }
  return list;
}

/**
 * AuraBlocksField: Small monochrome cubes floating along horse path (+Z)
 * Pure monochrome palette: deep black and dark charcoal. Zero red.
 */
function AuraBlocksField({ isMobile }: { isMobile: boolean }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const count = isMobile ? 10 : 16;
  const blocksRef = useRef<AuraBlockData[]>([]);

  useEffect(() => {
    blocksRef.current = createAuraBlocks(count);
  }, [count]);

  const cameraRight = React.useMemo(() => new THREE.Vector3(), []);
  const cameraUp = React.useMemo(() => new THREE.Vector3(), []);
  const tempVec = React.useMemo(() => new THREE.Vector3(), []);
  const dummy = React.useMemo(() => new THREE.Object3D(), []);

  // 100% Monochrome: deep black and dark charcoal (NO red)
  useEffect(() => {
    if (!meshRef.current) return;
    const colBlack = new THREE.Color('#0a0a0a');
    const colCharcoal = new THREE.Color('#222222');

    for (let i = 0; i < count; i++) {
      meshRef.current.setColorAt(i, i % 2 === 0 ? colBlack : colCharcoal);
    }
    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true;
    }
  }, [count]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const blocks = blocksRef.current;
    if (blocks.length === 0) return;

    cameraRight.set(1, 0, 0).applyQuaternion(state.camera.quaternion);
    cameraUp.set(0, 1, 0).applyQuaternion(state.camera.quaternion);

    for (let i = 0; i < count; i++) {
      const b = blocks[i];

      // Move forward strictly along horse walking direction (+Z)
      b.z += b.speed * delta;
      if (b.z > 3.5) {
        b.z = -3.5;
        b.targetX = (pseudoRandom(i * 9 + 1) - 0.5) * 1.5;
        b.targetY = (pseudoRandom(i * 9 + 2) * 1.3) - 0.15;
        b.x = b.targetX;
        b.y = b.targetY;
      }

      // Check cursor collision in screen space
      tempVec.set(b.x, b.y, b.z).project(state.camera);
      const dx = tempVec.x - state.pointer.x;
      const dy = tempVec.y - state.pointer.y;
      const screenDist = Math.hypot(dx, dy);

      // Gentle evasion on cursor proximity
      if (screenDist < 0.16 && screenDist > 0.001) {
        const push = (0.16 - screenDist) * 0.25;
        const pushX = (dx / screenDist) * push * delta * 4.0;
        const pushY = (dy / screenDist) * push * delta * 4.0;

        b.x += cameraRight.x * pushX + cameraUp.x * pushY;
        b.y += cameraRight.y * pushX + cameraUp.y * pushY;
        b.z += cameraRight.z * pushX + cameraUp.z * pushY;
      }

      // Smoothly float back to streamline
      b.x = THREE.MathUtils.damp(b.x, b.targetX, 3.0, delta);
      b.y = THREE.MathUtils.damp(b.y, b.targetY, 3.0, delta);

      dummy.position.set(b.x, b.y, b.z);
      dummy.scale.set(b.scaleX, b.scaleY, b.scaleZ);
      dummy.updateMatrix();

      meshRef.current.setMatrixAt(i, dummy.matrix);
    }

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined, undefined, count]}
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        roughness={0.8}
        metalness={0.1}
        transparent
        opacity={0.85}
      />
    </instancedMesh>
  );
}

function SceneContent({ isMobile }: { isMobile: boolean }) {
  return (
    <group>
      <React.Suspense fallback={null}>
        <HorseModel isMobile={isMobile} />
        <AuraBlocksField isMobile={isMobile} />
      </React.Suspense>
    </group>
  );
}

export default function HorseHero() {
  const isMobile = useClientIsMobile(BREAKPOINTS.MOBILE_CSS);
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: '0px' }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="horse-hero-ascii"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'auto',
        userSelect: 'none',
        overflow: 'hidden'
      }}
    >
      <Canvas
        frameloop={inView ? 'always' : 'never'}
        camera={{ position: [0, 1.5, 5], fov: 50 }}
        dpr={isMobile ? 1 : [1, 2]}
        gl={{ alpha: false }}
        onCreated={({ scene }) => {
          scene.background = new THREE.Color(HEX.WHITE);
          // Fog Awal: Layar benar-benar "kosongan" putih (far: 2). Kuda di Z=-3.5 (jarak 8.5) 100% tidak terlihat.
          scene.fog = new THREE.Fog(HEX.WHITE, 0, 2); 
        }}
      >
        <CameraController isMobile={isMobile} />
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 10, 10]} intensity={5} />
        <SceneContent isMobile={isMobile} />
      </Canvas>
    </div>
  );
}

useGLTF.preload(GLB_PATH);
