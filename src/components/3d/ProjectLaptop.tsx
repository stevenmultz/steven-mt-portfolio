'use client';

import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, useTexture, Center } from '@react-three/drei';
import * as THREE from 'three';

const LAPTOP_MODEL_PATH = '/laptop.glb';

interface LaptopModelProps {
  thumbnail: string;
  isMobile?: boolean;
}

function LaptopModel({ thumbnail, isMobile }: LaptopModelProps) {
  const { scene } = useGLTF(LAPTOP_MODEL_PATH);
  const rawTexture = useTexture(thumbnail);
  const laptopGroupRef = useRef<THREE.Group>(null);

  // Configure thumbnail texture with full crispness & correct color space
  const texture = React.useMemo(() => {
    const t = rawTexture.clone();
    t.flipY = true;
    t.colorSpace = THREE.SRGBColorSpace;
    t.generateMipmaps = true;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    t.magFilter = THREE.LinearFilter;
    t.needsUpdate = true;
    return t;
  }, [rawTexture]);

  React.useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  // Clone scene and assign sleek refined Space Gray metallic material
  const clonedScene = React.useMemo(() => {
    const c = scene.clone(true);
    c.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        // Chassis frame & screen bezel: Refined Space Gray metallic with crisp specular response
        mesh.material = new THREE.MeshStandardMaterial({
          color: '#262629',
          metalness: 0.82,
          roughness: 0.28,
        });
      }
    });
    return c;
  }, [scene]);

  // Attach properly sized, seamless display plane matching exact inner bezel opening
  React.useLayoutEffect(() => {
    const screenMesh = clonedScene.getObjectByName('Screen_ComputerScreen_0');
    if (!screenMesh || !texture) return;

    const existing = screenMesh.getObjectByName('LaptopDisplayPlane');
    if (existing) {
      screenMesh.remove(existing);
      if ((existing as THREE.Mesh).geometry) (existing as THREE.Mesh).geometry.dispose();
      if ((existing as THREE.Mesh).material) {
        const m = (existing as THREE.Mesh).material;
        if (Array.isArray(m)) m.forEach((x) => x.dispose());
        else m.dispose();
      }
    }

    // Exact inner bezel opening: width = 0.295, height = 0.195
    const planeGeom = new THREE.PlaneGeometry(0.295, 0.195);
    const planeMat = new THREE.MeshBasicMaterial({
      map: texture,
      toneMapped: false,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      polygonOffsetUnits: -4,
    });
    const displayPlane = new THREE.Mesh(planeGeom, planeMat);
    displayPlane.name = 'LaptopDisplayPlane';
    // Positioned right on the display face (z = 0.0030) centered at y = 0.099
    displayPlane.position.set(0, 0.099, 0.0030);
    // Rotating around Y aligns normal to +Z world (towards viewer) and right vector to +X world
    displayPlane.rotation.y = Math.PI;
    screenMesh.add(displayPlane);

    return () => {
      screenMesh.remove(displayPlane);
      planeGeom.dispose();
      planeMat.dispose();
    };
  }, [clonedScene, texture]);

  // Subtle interactive floating & mouse tilt
  useFrame((state, delta) => {
    if (!laptopGroupRef.current) return;
    const targetRotY = -0.3 + state.pointer.x * 0.22;
    const targetRotX = 0.12 - state.pointer.y * 0.15;

    laptopGroupRef.current.rotation.y = THREE.MathUtils.damp(
      laptopGroupRef.current.rotation.y,
      targetRotY,
      3.0,
      delta
    );
    laptopGroupRef.current.rotation.x = THREE.MathUtils.damp(
      laptopGroupRef.current.rotation.x,
      targetRotX,
      3.0,
      delta
    );

    // Subtle breathing float
    laptopGroupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.04;
  });

  return (
    <group ref={laptopGroupRef} rotation={[0.12, -0.3, 0]}>
      <Center>
        <primitive object={clonedScene} scale={isMobile ? 0.063 : 0.078} />
      </Center>
    </group>
  );
}

interface ProjectLaptopProps {
  thumbnail: string;
  link: string;
  title: string;
  isMobile?: boolean;
}

export default function ProjectLaptop({ thumbnail, link, title, isMobile }: ProjectLaptopProps) {
  const [isHovered, setIsHovered] = React.useState(false);
  const [inView, setInView] = React.useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Lazy render loop: pauses WebGL rendering completely when offscreen to preserve battery & GPU power
  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { rootMargin: '120px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[110px] sm:h-[135px] md:h-[155px] flex items-center justify-center cursor-pointer group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Atmospheric Studio Backlight / Radial Glow behind dark laptop */}
      <div
        className="absolute inset-0 pointer-events-none flex items-center justify-center -z-0"
        aria-hidden="true"
      >
        {/* Broad soft aura */}
        <div className="w-[190px] sm:w-[230px] md:w-[270px] h-[95px] sm:h-[115px] md:h-[135px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.22)_0%,rgba(255,255,255,0.07)_50%,transparent_75%)] blur-2xl transition-all duration-500 group-hover:scale-115 group-hover:opacity-100 opacity-80" />
        {/* Core bright glow */}
        <div className="w-[110px] sm:w-[140px] md:w-[170px] h-[55px] sm:h-[70px] md:h-[85px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.38)_0%,rgba(255,255,255,0.12)_55%,transparent_80%)] blur-xl" />
      </div>

      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full h-full block relative z-10"
        aria-label={`Open ${title} website`}
      >
        <Canvas
          camera={{ position: [0, 0.15, 3.8], fov: 36 }}
          dpr={isMobile ? 1 : [1, 1.5]}
          frameloop={inView ? 'always' : 'never'}
          gl={{ alpha: true, antialias: true }}
          className="w-full h-full"
        >
          <ambientLight intensity={2.2} />
          {/* Rim light from behind to make laptop edges pop against dark background */}
          <directionalLight position={[0, 2.5, -4.5]} intensity={4.5} color="#ffffff" />
          {/* Bottom bounce light */}
          <pointLight position={[0, -0.6, 0.8]} intensity={2.2} distance={4} color="#ffffff" />
          {/* Top key light */}
          <directionalLight position={[4, 6, 4]} intensity={2.8} />
          {/* Side fill light */}
          <directionalLight position={[-4, 2, 3]} intensity={1.5} />
          <Suspense fallback={null}>
            <LaptopModel thumbnail={thumbnail} isMobile={isMobile} />
          </Suspense>
        </Canvas>

        {/* Hover overlay badge */}
        <div
          className={`hover-banner absolute -bottom-1 left-1/2 -translate-x-1/2 flex items-center justify-center pointer-events-none transition-all duration-300 z-20 ${
            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          <span className="text-center text-[var(--color-white)] text-[9px] sm:text-[10px] uppercase tracking-widest font-switzer bg-[var(--color-black)]/90 px-3 py-0.5 backdrop-blur-md rounded-full border border-[var(--color-white)]/20 shadow-lg whitespace-nowrap">
            Show Website
          </span>
        </div>
      </a>
    </div>
  );
}

useGLTF.preload(LAPTOP_MODEL_PATH);

