'use client';

import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useThree, useFrame } from '@react-three/fiber';
import { useGLTF, useAnimations, Center } from '@react-three/drei';
import * as THREE from 'three';
import { useIsMobile } from '@/hooks/useIsMobile';
import { BREAKPOINTS } from '@/constants/breakpoints';
import { APP_EVENTS } from '@/lib/events';
import { EASE } from '@/lib/animation';
import { gsap } from '@/lib/gsap';
import { HEX } from '@/constants/colors';

const GLB_PATH = '/source/horse.glb';

function CameraController({ isMobile }: { isMobile: boolean }) {
  const { camera, scene } = useThree();
  const [sideViewReady, setSideViewReady] = useState(false);
  const hasLandingStartedRef = useRef(false);

  useEffect(() => {
    const targetY = isMobile ? 1.55 : 1.0;
    const targetX = isMobile ? -4.6 : -5;
    const targetZ = isMobile ? 2.2 : 0.5;
    const lookZ = isMobile ? 1.15 : 0;
    const lookTarget = new THREE.Vector3(0, targetY, lookZ);

    // If landing already completed before a responsive resize, keep camera in side view
    if (hasLandingStartedRef.current) {
      camera.position.set(targetX, targetY, targetZ);
      camera.lookAt(lookTarget);
      return;
    }

    camera.position.set(0, targetY, isMobile ? 4.8 : 5);
    camera.lookAt(lookTarget);

    const handleLandingComplete = () => {
      hasLandingStartedRef.current = true;

      if (scene.fog instanceof THREE.Fog) {
        gsap.to(scene.fog, {
          near: 4.5,
          far: 10.5,
          duration: 3.2,
          ease: EASE.POWER2_OUT,
        });
      }

      gsap.to(camera.position, {
        x: targetX,
        y: targetY,
        z: targetZ,
        duration: 2.5,
        delay: 1.0,
        ease: EASE.POWER2_IN_OUT,
        onUpdate: () => {
          camera.lookAt(lookTarget);
        },
        onComplete: () => {
          setSideViewReady(true);
          window.dispatchEvent(new Event(APP_EVENTS.HORSE_SIDEVIEW_READY));
        },
      });
    };

    window.addEventListener(APP_EVENTS.LANDING_COMPLETE, handleLandingComplete);
    return () => window.removeEventListener(APP_EVENTS.LANDING_COMPLETE, handleLandingComplete);
  }, [camera, isMobile, scene]);

  // Subtle dynamic camera parallax with mouse
  useFrame((state, delta) => {
    if (!sideViewReady) return;
    const targetX = isMobile ? -4.6 : -5;
    const targetY = isMobile ? 1.55 : 1.0;
    const targetZ = isMobile ? 2.2 : 0.5;
    const lookZ = isMobile ? 1.15 : 0;

    const px = THREE.MathUtils.damp(state.camera.position.x, targetX - state.pointer.x * 0.35, 2.5, delta);
    const py = THREE.MathUtils.damp(state.camera.position.y, targetY + state.pointer.y * 0.22, 2.5, delta);
    const pz = THREE.MathUtils.damp(state.camera.position.z, targetZ + state.pointer.x * 0.15, 2.5, delta);

    state.camera.position.set(px, py, pz);
    state.camera.lookAt(0, targetY, lookZ);
  });

  return null;
}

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
          ease: EASE.NONE,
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
    if (!animGroup.current || !sideViewReady) return;

    // 1. Dynamic posture & gaze: Horse subtly turns & tilts to follow cursor
    const targetRotY = -Math.PI / 2 + state.pointer.x * 0.18;
    const targetRotX = -state.pointer.y * 0.08;
    const targetRotZ = state.pointer.x * 0.04;

    animGroup.current.rotation.y = THREE.MathUtils.damp(animGroup.current.rotation.y, targetRotY, 3.0, delta);
    animGroup.current.rotation.x = THREE.MathUtils.damp(animGroup.current.rotation.x, targetRotX, 3.0, delta);
    animGroup.current.rotation.z = THREE.MathUtils.damp(animGroup.current.rotation.z, targetRotZ, 3.0, delta);

    // 2. Proximity reaction: when user hovers near horse, gait accelerates
    const distFromCenter = Math.hypot(state.pointer.x, state.pointer.y);
    const isNearHorse = distFromCenter < 0.45;

    if (actionRef.current) {
      const targetSpeed = isNearHorse ? 1.42 : 1.2;
      actionRef.current.timeScale = THREE.MathUtils.damp(actionRef.current.timeScale, targetSpeed, 2.5, delta);
    }
  });

  React.useLayoutEffect(() => {
    const createdMaterials: THREE.Material[] = [];

    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const nameLower = mesh.name.toLowerCase();
        const userDataName = mesh.userData?.name ? String(mesh.userData.name).toLowerCase() : '';
        const isEye = nameLower.includes('sphere') || userDataName.includes('sphere');

        if (isEye) {
          while (mesh.children.length > 0) {
            mesh.remove(mesh.children[0]);
          }

          const eyeMaterial = new THREE.MeshStandardMaterial({
            color: new THREE.Color(HEX.PEARL_EYE),
            emissive: new THREE.Color(HEX.WHITE),
            emissiveIntensity: 0.32,
            roughness: 0.12,
            metalness: 0.1,
          });
          createdMaterials.push(eyeMaterial);
          mesh.material = eyeMaterial;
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

    return () => {
      createdMaterials.forEach((mat) => mat.dispose());
    };
  }, [scene]);

  return (
    <group ref={animGroup}>
      <group
        ref={group}
        position={[0, isMobile ? -0.15 : -0.5, 0]}
        rotation={[0, Math.PI / 2, 0]}
        scale={isMobile ? 2.2 : 3.0}
      >
        <Center>
          <primitive object={scene} />
        </Center>
      </group>
    </group>
  );
}

interface BirdData {
  active: boolean;
  x: number;
  y: number;
  z: number;
  dir: number; // 1 for flying left-to-right (+Z), -1 for flying right-to-left (-Z)
  targetX: number;
  targetY: number;
  speed: number;
  scale: number;
  seed: number;
  bank: number;
}

function createBirdGeometry(): THREE.BufferGeometry {
  const geom = new THREE.BufferGeometry();
  // Crisp low-poly origami bird with defined wings, head, and tail
  // Beak (0, 0.04, 0.55), Crown (0, 0.12, 0.35), Chest (0, -0.08, 0.15), Tail (0, 0.08, -0.45)
  // Left Wing tip (-0.95, 0.28, -0.05), Right Wing tip (0.95, 0.28, -0.05)
  // prettier-ignore
  const vertices = new Float32Array([
    // Left Wing (Top face)
    0, 0.12, 0.35,     -0.95, 0.28, -0.05,   -0.35, 0.1, 0.15,
    -0.35, 0.1, 0.15,  -0.95, 0.28, -0.05,    0, 0.08, -0.45,

    // Right Wing (Top face)
    0, 0.12, 0.35,      0.35, 0.1, 0.15,      0.95, 0.28, -0.05,
    0.35, 0.1, 0.15,    0, 0.08, -0.45,       0.95, 0.28, -0.05,

    // Left Body / Keel
    0, 0.04, 0.55,      0, -0.08, 0.15,      -0.35, 0.1, 0.15,
    0, -0.08, 0.15,     0, 0.08, -0.45,      -0.35, 0.1, 0.15,

    // Right Body / Keel
    0, 0.04, 0.55,      0.35, 0.1, 0.15,      0, -0.08, 0.15,
    0, -0.08, 0.15,     0.35, 0.1, 0.15,      0, 0.08, -0.45,

    // Head / Beak
    0, 0.04, 0.55,      -0.35, 0.1, 0.15,     0, 0.12, 0.35,
    0, 0.04, 0.55,      0, 0.12, 0.35,        0.35, 0.1, 0.15,
  ]);
  geom.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
  geom.computeVertexNormals();
  return geom;
}

/**
 * AuraBirdsField: Pure jet-black origami birds flying across hero in random quantities and timing
 */
function AuraBirdsField({ isMobile }: { isMobile: boolean }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const poolSize = isMobile ? 12 : 18;
  const birdsRef = useRef<BirdData[]>([]);
  const nextSpawnRef = useRef<number>(0.8);
  const birdGeometry = React.useMemo(() => createBirdGeometry(), []);

  useEffect(() => {
    const list: BirdData[] = [];
    for (let i = 0; i < poolSize; i++) {
      list.push({
        active: false,
        x: 0,
        y: 0,
        z: -100,
        dir: 1,
        targetX: 0,
        targetY: 0,
        speed: 2.2,
        scale: 0,
        seed: Math.random() * 20,
        bank: (Math.random() - 0.5) * 0.3,
      });
    }

    // Spawn 2 initial birds immediately so hero is not empty on mount (flying along +Z matching horse)
    list[0] = {
      active: true,
      x: -0.4,
      y: 1.5,
      z: -2.8,
      dir: 1,
      targetX: -0.4,
      targetY: 1.7,
      speed: 2.5,
      scale: isMobile ? 0.16 : 0.22,
      seed: 1.2,
      bank: 0.08,
    };
    list[1] = {
      active: true,
      x: 0.6,
      y: 1.85,
      z: -0.6,
      dir: 1,
      targetX: 0.6,
      targetY: 1.75,
      speed: 2.2,
      scale: isMobile ? 0.14 : 0.20,
      seed: 3.7,
      bank: -0.06,
    };

    birdsRef.current = list;
  }, [poolSize, isMobile]);

  const cameraRight = React.useMemo(() => new THREE.Vector3(), []);
  const cameraUp = React.useMemo(() => new THREE.Vector3(), []);
  const tempVec = React.useMemo(() => new THREE.Vector3(), []);
  const dummy = React.useMemo(() => new THREE.Object3D(), []);

  // 100% Pure Black (#000000) for all birds
  useEffect(() => {
    if (!meshRef.current) return;
    const colBlack = new THREE.Color(0x000000);

    for (let i = 0; i < poolSize; i++) {
      meshRef.current.setColorAt(i, colBlack);
    }
    if (meshRef.current.instanceColor) {
      meshRef.current.instanceColor.needsUpdate = true;
    }
  }, [poolSize]);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    const birds = birdsRef.current;
    if (birds.length === 0) return;

    const now = state.clock.elapsedTime;

    // Random Flock Spawner: random count (1-4 birds), random timing (1.8s - 4.5s)
    // All birds fly strictly forward (+Z) matching the horse's walking direction
    if (now >= nextSpawnRef.current) {
      const flockSize = Math.floor(Math.random() * (isMobile ? 3 : 4)) + 1;
      const startZ = -5.8;
      const originX = (Math.random() - 0.5) * 2.2;
      const originY = 0.8 + Math.random() * 1.5;
      const baseSpeed = 2.0 + Math.random() * 1.2;

      let activated = 0;
      for (let i = 0; i < poolSize && activated < flockSize; i++) {
        const b = birds[i];
        if (!b.active) {
          b.active = true;
          b.dir = 1; // Strictly along horse walking direction (+Z)
          b.x = originX + (Math.random() - 0.5) * 0.8;
          b.y = originY + (Math.random() - 0.5) * 0.5;
          b.z = startZ - activated * 0.7;
          b.targetX = b.x + (Math.random() - 0.5) * 0.6;
          b.targetY = b.y + (Math.random() - 0.5) * 0.4;
          b.speed = baseSpeed + (Math.random() - 0.5) * 0.3;
          b.scale = (isMobile ? 0.15 : 0.21) + (Math.random() - 0.5) * 0.04;
          b.seed = Math.random() * 20;
          b.bank = (Math.random() - 0.5) * 0.25;
          activated++;
        }
      }

      nextSpawnRef.current = now + 1.8 + Math.random() * 3.2;
    }

    cameraRight.set(1, 0, 0).applyQuaternion(state.camera.quaternion);
    cameraUp.set(0, 1, 0).applyQuaternion(state.camera.quaternion);

    for (let i = 0; i < poolSize; i++) {
      const b = birds[i];

      if (!b.active) {
        dummy.position.set(0, 0, -100);
        dummy.scale.set(0, 0, 0);
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
        continue;
      }

      // Fly forward strictly matching horse walking direction (+Z)
      b.z += b.speed * delta;

      // Despawn once well outside camera viewport forward
      if (b.z > 6.2) {
        b.active = false;
        dummy.position.set(0, 0, -100);
        dummy.scale.set(0, 0, 0);
        dummy.updateMatrix();
        meshRef.current.setMatrixAt(i, dummy.matrix);
        continue;
      }

      // Cursor avoidance in screen space
      tempVec.set(b.x, b.y, b.z).project(state.camera);
      const dx = tempVec.x - state.pointer.x;
      const dy = tempVec.y - state.pointer.y;
      const screenDist = Math.hypot(dx, dy);

      if (screenDist < 0.22 && screenDist > 0.001) {
        const push = (0.22 - screenDist) * 0.35;
        const pushX = (dx / screenDist) * push * delta * 4.5;
        const pushY = (dy / screenDist) * push * delta * 4.5;

        b.x += cameraRight.x * pushX + cameraUp.x * pushY;
        b.y += cameraRight.y * pushX + cameraUp.y * pushY;
      }

      b.x = THREE.MathUtils.damp(b.x, b.targetX, 2.0, delta);
      b.y = THREE.MathUtils.damp(b.y, b.targetY, 2.0, delta);

      // Procedural wing flap oscillation
      const flightTime = now * 11 + b.seed;
      const wingFlap = Math.sin(flightTime);
      const flapScaleY = 1 + wingFlap * 0.38;
      const flapScaleX = 1 - Math.abs(wingFlap) * 0.16;

      const pitch = Math.sin(now * 3 + b.seed) * 0.06;
      const yaw = Math.sin(now * 1.5 + b.seed) * 0.05; // Points forward (+Z) along flight
      const roll = b.bank + Math.cos(now * 2.5 + b.seed) * 0.12;

      dummy.position.set(b.x, b.y + wingFlap * 0.03, b.z);
      dummy.rotation.set(pitch, yaw, roll);
      dummy.scale.set(b.scale * flapScaleX, b.scale * flapScaleY, b.scale);
      dummy.updateMatrix();

      meshRef.current.setMatrixAt(i, dummy.matrix);
    }

    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[birdGeometry, undefined, poolSize]}>
      <meshBasicMaterial
        color="#000000"
        side={THREE.DoubleSide}
        fog={false}
      />
    </instancedMesh>
  );
}

/**
 * Volumetric 3D intro mist layers that are visible before the horse emerges,
 * part/drift as the horse walks through them, and hide completely once sideview is ready.
 */
function IntroMist() {
  const groupRef = useRef<THREE.Group>(null);
  const materialsRef = useRef<THREE.MeshBasicMaterial[]>([]);
  const [done, setDone] = useState(false);

  const mistTexture = React.useMemo(() => {
    if (typeof document === 'undefined') return null;
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size * 0.5
    );
    grad.addColorStop(0, 'rgba(240, 242, 246, 0.72)');
    grad.addColorStop(0.22, 'rgba(226, 229, 236, 0.54)');
    grad.addColorStop(0.45, 'rgba(206, 211, 222, 0.32)');
    grad.addColorStop(0.7, 'rgba(188, 194, 208, 0.12)');
    grad.addColorStop(0.88, 'rgba(188, 194, 208, 0.03)');
    grad.addColorStop(1, 'rgba(188, 194, 208, 0)');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      mistTexture?.dispose();
    };
  }, [mistTexture]);

  useEffect(() => {
    const handleLanding = () => {
      // Gently dissolve and drift the mist veils as the horse walks through
      materialsRef.current.forEach((mat, idx) => {
        if (!mat) return;
        gsap.to(mat, {
          opacity: 0,
          duration: 3.4 + (idx % 2) * 0.5,
          delay: 0.9,
          ease: EASE.OUT,
        });
      });
      if (groupRef.current) {
        groupRef.current.children.forEach((child, idx) => {
          const dir = idx % 2 === 0 ? -1 : 1;
          gsap.to(child.position, {
            x: child.position.x + dir * (1.8 + (idx % 2) * 0.5),
            duration: 3.8,
            delay: 0.6,
            ease: EASE.OUT,
          });
        });
      }
    };

    const handleSideview = () => {
      setTimeout(() => setDone(true), 1000);
    };

    window.addEventListener(APP_EVENTS.LANDING_COMPLETE, handleLanding);
    window.addEventListener(APP_EVENTS.HORSE_SIDEVIEW_READY, handleSideview);
    return () => {
      window.removeEventListener(APP_EVENTS.LANDING_COMPLETE, handleLanding);
      window.removeEventListener(APP_EVENTS.HORSE_SIDEVIEW_READY, handleSideview);
    };
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current || done) return;
    groupRef.current.children.forEach((child, idx) => {
      const drift = (idx % 2 === 0 ? 1 : -1) * 0.12;
      child.position.x += drift * delta;
    });
  });

  if (done || !mistTexture) return null;

  const clouds = [
    { pos: [-1.5, 0.8, 2.5] as [number, number, number], scale: [14, 8.5, 1] as [number, number, number], op: 0.78 },
    { pos: [1.6, 1.1, 2.0] as [number, number, number], scale: [15, 8.5, 1] as [number, number, number], op: 0.75 },
    { pos: [0.0, 0.9, 1.2] as [number, number, number], scale: [16, 9.0, 1] as [number, number, number], op: 0.82 },
    { pos: [-1.8, 1.2, 0.3] as [number, number, number], scale: [14, 8.5, 1] as [number, number, number], op: 0.72 },
    { pos: [1.8, 0.7, -0.5] as [number, number, number], scale: [15, 8.5, 1] as [number, number, number], op: 0.72 },
    { pos: [0.0, 1.1, -1.4] as [number, number, number], scale: [16, 9.5, 1] as [number, number, number], op: 0.76 },
  ];

  return (
    <group ref={groupRef}>
      {clouds.map((c, idx) => (
        <mesh key={idx} position={c.pos} scale={c.scale} renderOrder={2}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            ref={(el) => {
              if (el) materialsRef.current[idx] = el;
            }}
            map={mistTexture}
            transparent
            opacity={c.op}
            depthWrite={false}
            fog={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function SceneContent({ isMobile }: { isMobile: boolean }) {
  return (
    <group>
      <React.Suspense fallback={null}>
        <HorseModel isMobile={isMobile} />
        <AuraBirdsField isMobile={isMobile} />
        <IntroMist />
      </React.Suspense>
    </group>
  );
}

export default function HorseHero() {
  const isMobile = useIsMobile(BREAKPOINTS.MOBILE_CSS);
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
      className="absolute inset-0 w-full h-full flex justify-center items-center pointer-events-auto select-none overflow-hidden"
    >
      <Canvas
        frameloop={inView ? 'always' : 'never'}
        camera={{ position: [0, 1.5, 5], fov: 50 }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true }}
        onCreated={({ scene }) => {
          scene.fog = new THREE.Fog(0xdcdfe6, 0.8, 5.2);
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
