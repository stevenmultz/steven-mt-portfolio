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

const GLB_PATH = '/source/horse.glb';

function CameraController({ isMobile }: { isMobile: boolean }) {
  const { camera, scene } = useThree();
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

    const topStartPos = new THREE.Vector3(0.2, isMobile ? 5.6 : 5.8, isMobile ? 2.8 : 2.6);
    camera.position.copy(topStartPos);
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

      const curve = new THREE.CatmullRomCurve3(
        [
          topStartPos.clone(), // 1. Awal dari atas (Top view)
          new THREE.Vector3(isMobile ? -3.4 : -3.8, isMobile ? 3.5 : 3.2, isMobile ? 3.2 : 2.6), // 2. Swing halus ke kiri (radius konstan, tanpa zoom in/out)
          new THREE.Vector3(targetX, targetY, targetZ), // 3. Settle ke tampak samping
        ],
        false,
        'centripetal'
      );
      const camState = { t: 0 };
      const pos = new THREE.Vector3();

      gsap.to(camState, {
        t: 1,
        duration: 2.6,
        delay: 0.6,
        ease: EASE.POWER2_IN_OUT,
        onUpdate: () => {
          // getPointAt uses arc-length parameterization for constant, silky velocity
          curve.getPointAt(camState.t, pos);
          camera.position.copy(pos);
          camera.lookAt(lookTarget);
        },
        onComplete: () => {
          camera.position.set(targetX, targetY, targetZ);
          camera.lookAt(lookTarget);
          window.dispatchEvent(new Event(APP_EVENTS.HORSE_SIDEVIEW_READY));
        },
      });
    };

    window.addEventListener(APP_EVENTS.LANDING_COMPLETE, handleLandingComplete);
    return () => window.removeEventListener(APP_EVENTS.LANDING_COMPLETE, handleLandingComplete);
  }, [camera, isMobile, scene]);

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

  useEffect(() => {
    if (actions && Object.keys(actions).length > 0) {
      const actionName = Object.keys(actions)[0];
      const action = actions[actionName];
      if (action) {
        action.play();
        action.setEffectiveTimeScale(1.2);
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

    window.addEventListener(APP_EVENTS.LANDING_COMPLETE, handleLandingComplete);

    return () => {
      clearTimeout(timer);
      window.removeEventListener(APP_EVENTS.LANDING_COMPLETE, handleLandingComplete);
    };
  }, [actions]);

  React.useLayoutEffect(() => {
    const createdMaterials: THREE.Material[] = [];
    const createdTextures: THREE.Texture[] = [];

    // Subtle directional micro-coat texture so black horse skin/hair looks organic rather than smooth plastic
    let coatTexture: THREE.CanvasTexture | null = null;
    if (typeof document !== 'undefined') {
      const size = 256;
      const canvas = document.createElement('canvas');
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        const img = ctx.createImageData(size, size);
        for (let y = 0; y < size; y++) {
          for (let x = 0; x < size; x++) {
            const idx = (y * size + x) * 4;
            // Subtle directional hair grain
            const n =
              185 +
              Math.sin(x * 0.45 + y * 0.15) * 12 +
              (Math.random() - 0.5) * 42;
            const v = Math.max(120, Math.min(255, n));
            img.data[idx] = v;
            img.data[idx + 1] = v;
            img.data[idx + 2] = v;
            img.data[idx + 3] = 255;
          }
        }
        ctx.putImageData(img, 0, 0);
        coatTexture = new THREE.CanvasTexture(canvas);
        coatTexture.wrapS = THREE.RepeatWrapping;
        coatTexture.wrapT = THREE.RepeatWrapping;
        coatTexture.repeat.set(8, 8);
        coatTexture.needsUpdate = true;
        createdTextures.push(coatTexture);
      }
    }

    const coatMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x161414),
      roughness: 0.74,
      metalness: 0.0,
      sheen: 0.85,
      sheenRoughness: 0.48,
      sheenColor: new THREE.Color(0x4a433d),
      bumpMap: coatTexture,
      bumpScale: 0.008,
      roughnessMap: coatTexture,
      side: THREE.DoubleSide,
    });
    createdMaterials.push(coatMaterial);

    const eyeMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x0b0a0a),
      roughness: 0.08,
      metalness: 0.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    });
    createdMaterials.push(eyeMaterial);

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
          mesh.material = eyeMaterial;
        } else if (mesh.material) {
          mesh.material = coatMaterial;
        }
      }
    });

    return () => {
      createdMaterials.forEach((mat) => mat.dispose());
      createdTextures.forEach((tex) => tex.dispose());
    };
  }, [scene]);

  return (
    <group ref={animGroup}>
      <group
        ref={group}
        position={[0, isMobile ? 0 : -0.85, 0]}
        rotation={[0, Math.PI / 2, 0]}
        scale={isMobile ? 3.0 : 4.0}
      >
        <Center>
          <primitive object={scene} />
        </Center>
      </group>
    </group>
  );
}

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
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
    grad.addColorStop(0.22, 'rgba(255, 255, 255, 0.65)');
    grad.addColorStop(0.45, 'rgba(255, 255, 255, 0.38)');
    grad.addColorStop(0.7, 'rgba(255, 255, 255, 0.14)');
    grad.addColorStop(0.88, 'rgba(255, 255, 255, 0.04)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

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
          scene.fog = new THREE.Fog(0xffffff, 0.8, 5.2);
        }}
      >
        <CameraController isMobile={isMobile} />
        <ambientLight intensity={0.55} />
        <directionalLight position={[6, 8, 6]} intensity={3.2} color="#fffaf2" />
        <directionalLight position={[-6, 4, -5]} intensity={2.8} color="#e6ebf5" />
        <pointLight position={[0, -2, 3]} intensity={1.2} color="#f0ece6" />
        <SceneContent isMobile={isMobile} />
      </Canvas>
    </div>
  );
}

useGLTF.preload(GLB_PATH);
