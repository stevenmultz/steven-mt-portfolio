'use client';

import React, { useRef, useEffect, useState, Suspense } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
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

  useEffect(() => {
    // Posisi kamera dinaikkan sedikit ke tengah (Y = 1.0)
    const targetY = isMobile ? 0.5 : 1.0; 
    
    camera.position.set(0, targetY, 5);
    camera.lookAt(0, targetY, 0);

    const lookTarget = new THREE.Vector3(0, targetY, 0);

    const handleLandingComplete = () => {
      // Radius orbit akhir (kuda profil menghadap kanan)
      const targetX = isMobile ? 0 : -5;
      const targetZ = isMobile ? 4.5 : 0.5; 

      // Animasi Kabut: Membuka perlahan dari "kosongan" (putih murni) hingga mengekspos kuda
      if (scene.fog instanceof THREE.Fog) {
        gsap.to(scene.fog, {
          near: 4.0,
          far: 9.0,
          duration: 3.0,
          ease: 'power2.out',
        });
      }

      // Kamera diam 1 detik pertama untuk menatap kuda keluar dari kabut pekat (kosongan), 
      // lalu LANGSUNG berputar ke samping
      gsap.to(camera.position, {
        x: targetX,
        y: targetY,
        z: targetZ,
        duration: 2.5,
        delay: 1.0, 
        ease: 'power2.inOut',
        onUpdate: () => {
          camera.lookAt(lookTarget);
        }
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


function HorseModel({ isMobile }: { isMobile: boolean }) {
  const { scene, animations } = useGLTF(GLB_PATH);
  const group = useRef<THREE.Group>(null);
  const { actions } = useAnimations(animations, group);
  const animGroup = useRef<THREE.Group>(null);

  useEffect(() => {
    let action: THREE.AnimationAction | null | undefined;

    if (actions && Object.keys(actions).length > 0) {
      const actionName = Object.keys(actions)[0];
      action = actions[actionName];
      if (action) {
        action.play();
        action.timeScale = 1.2;
      }
    }

    // Posisi kuda: Z = -3.5 (Jarak yang pas agar kecepatan langkah kaki tersinkronisasi)
    // Kuda tidak akan terlihat karena kabut disetel sangat tebal menutupi seluruh layar (kosongan)
    if (animGroup.current) {
      animGroup.current.position.z = -3.5;
      animGroup.current.rotation.y = -Math.PI / 2;
    }

    const timer = setTimeout(() => {
      window.dispatchEvent(new Event(APP_EVENTS.LANDING_COMPLETE));
    }, 300);

    const handleLandingComplete = () => {
      // Kuda berjalan majestik menembus kabut
      if (animGroup.current) {
        gsap.to(animGroup.current.position, {
          z: 0,
          duration: 3.0,
          ease: 'none', 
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
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        if (mesh.material) {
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
