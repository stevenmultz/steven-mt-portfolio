'use client';

import React, { useRef, useEffect, useState, Suspense } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { useGLTF, useAnimations, Center } from '@react-three/drei';
import * as THREE from 'three';
import { useClientIsMobile } from '@/hooks/useClientIsMobile';
import { BREAKPOINTS } from '@/constants/breakpoints';
import { APP_EVENTS } from '@/lib/events';
import { gsap } from '@/lib/gsap';

const GLB_PATH = '/source/horse.glb';

function CameraController({ isMobile }: { isMobile: boolean }) {
  const { camera } = useThree();

  useEffect(() => {
    // Initial camera position
    camera.position.set(0, 0, 5);
    camera.lookAt(0, 0, 0);

    const lookTarget = new THREE.Vector3(0, 0, 0);

    const handleLandingComplete = () => {
      const targetX = isMobile ? 0 : -5;
      const targetZ = isMobile ? 4.5 : 0.5;
      const targetY = isMobile ? 0.2 : 0.5; // lower the camera slightly on mobile

      // Animate camera to orbit to the side AFTER horse starts emerging
      gsap.to(camera.position, {
        keyframes: [
          // Phase 1: Keep centered while horse emerges from fog (0 to 3 seconds)
          { x: 0, y: targetY, z: 4.5, duration: 3, ease: 'power1.inOut' },
          // Phase 2: Orbit to the left side (or stay centered for mobile)
          { x: targetX, y: targetY, z: targetZ, duration: 4, ease: 'power2.inOut' }
        ],
        onUpdate: () => {
          camera.lookAt(lookTarget);
        }
      });

      // Smoothly tilt the camera towards the horse's head/chest
      gsap.to(lookTarget, {
        y: isMobile ? 0.6 : 1.0,
        duration: 7, 
        ease: 'power2.inOut',
      });
    };

    window.addEventListener(APP_EVENTS.LANDING_COMPLETE, handleLandingComplete);
    return () => window.removeEventListener(APP_EVENTS.LANDING_COMPLETE, handleLandingComplete);
  }, [camera, isMobile]);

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
function FogAnimator() {
  const { scene } = useThree();

  useEffect(() => {
    const fog = scene.fog as THREE.Fog;
    if (!fog || !('near' in fog)) return;

    const target = { near: fog.near, far: fog.far };

    const handleLandingComplete = () => {
      // Push the wall of fog just slightly back so the whole horse can be seen at the very end
      gsap.to(target, {
        near: 6,
        far: 12,
        duration: 7,
        ease: 'power2.inOut',
        onUpdate() {
          fog.near = target.near;
          fog.far = target.far;
        },
      });
    };

    window.addEventListener(APP_EVENTS.LANDING_COMPLETE, handleLandingComplete);
    return () => window.removeEventListener(APP_EVENTS.LANDING_COMPLETE, handleLandingComplete);
  }, [scene]);

  return null;
}


function HorseModel({ isMobile }: { isMobile: boolean }) {
  const { scene, animations } = useGLTF(GLB_PATH);
  const group = useRef<THREE.Group>(null);
  const { actions } = useAnimations(animations, group);
  const animGroup = useRef<THREE.Group>(null);

  useEffect(() => {
    let action: THREE.AnimationAction | null | undefined;

    // Play the first animation available in horse.glb
    if (actions && Object.keys(actions).length > 0) {
      const actionName = Object.keys(actions)[0];
      action = actions[actionName];
      if (action) {
        action.play();
        action.timeScale = 1.2; // Run slightly faster initially
      }
    }

    // Set initial position just behind the fog wall so it appears almost immediately
    if (animGroup.current) {
      animGroup.current.position.z = -4.5;
      animGroup.current.rotation.y = -Math.PI / 2; // Face the camera initially and stay that way
    }

    const timer = setTimeout(() => {
      window.dispatchEvent(new Event(APP_EVENTS.MODEL_LOADED));
    }, 150);

    const handleLandingComplete = () => {
      // Move horse forward from deep fog into view
      if (animGroup.current) {
        gsap.to(animGroup.current.position, {
          z: 0,
          duration: 7,
          ease: 'power2.inOut',
        });
      }
      // Animation keeps running — horse walks continuously.
    };

    window.addEventListener(APP_EVENTS.LANDING_COMPLETE, handleLandingComplete);

    return () => {
      clearTimeout(timer);
      window.removeEventListener(APP_EVENTS.LANDING_COMPLETE, handleLandingComplete);
    };
  }, [actions]);

  React.useLayoutEffect(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        if (mesh.material) {
          const updateMat = (m: THREE.MeshStandardMaterial) => {
            if (m.color) m.color.setHex(0x111111);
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
      <group ref={group} position={[0, -0.5, 0]} rotation={[0, Math.PI / 2, 0]} scale={isMobile ? 1.8 : 3.0}>
        <Center>
          <primitive object={scene} />
        </Center>
      </group>
    </group>
  );
}

function SceneContent({ isMobile }: { isMobile: boolean }) {
  return (
    <group>
      <React.Suspense fallback={null}>
        <HorseModel isMobile={isMobile} />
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
        pointerEvents: 'none',
        userSelect: 'none',
        overflow: 'hidden',
        zIndex: 0
      }}
    >
      <Canvas
        frameloop={inView ? 'always' : 'never'}
        camera={{ position: [0, 0, 5], fov: 50 }}
        dpr={isMobile ? 1 : [1, 2]}
        gl={{ alpha: false }}
        onCreated={({ scene }) => {
          // Ivory background — matches fog color so it blends seamlessly.
          scene.background = new THREE.Color('#F7F5F0');
          // Linear scene fog: creates a stark "wall" of fog (like water).
          // Anything closer than near is visible. Anything further than far is 100% invisible.
          scene.fog = new THREE.Fog('#F7F5F0', 2, 3.5); // Extremely tight 1.5-unit wall
        }}
      >
        <CameraController isMobile={isMobile} />
        <FogAnimator />
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 10, 10]} intensity={5} />
        <SceneContent isMobile={isMobile} />
      </Canvas>
    </div>
  );
}

useGLTF.preload(GLB_PATH);
