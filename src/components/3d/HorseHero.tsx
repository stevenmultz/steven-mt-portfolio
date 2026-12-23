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

interface ShotPose {
  position: [number, number, number];
  lookAt: [number, number, number];
  fov: number;
}

interface CameraFrame {
  durationSec: number;
  walkSpeed: number; // 0 = horse stops (sculptural pause), >0 = walking speed
  desktop: {
    start: ShotPose;
    end: ShotPose;
  };
  mobile: {
    start: ShotPose;
    end: ShotPose;
  };
}

// In world space, the horse faces +Z (head/face at +Z, rear/tail at -Z)
const CAMERA_FRAMES: readonly CameraFrame[] = [
  {
    // Frame 1 (5s): Horse WALKS — Side profile from far away slowly closing up
    durationSec: 5.0,
    walkSpeed: 0.75,
    desktop: {
      start: { position: [-6.8, 0.75, 0.6], lookAt: [0, 0.35, 0.2], fov: 46 },
      end: { position: [-4.5, 0.65, 0.3], lookAt: [0, 0.45, 0.3], fov: 36 },
    },
    mobile: {
      start: { position: [-6.5, 1.15, 0.8], lookAt: [0, 0.75, 0.2], fov: 50 },
      end: { position: [-4.4, 1.0, 0.5], lookAt: [0, 0.85, 0.3], fov: 40 },
    },
  },
  {
    // Frame 2 (2s): Horse WALKS — Side detail of horse face/head (+Z) with moving camera
    durationSec: 2.0,
    walkSpeed: 0.65,
    desktop: {
      start: { position: [-1.85, 1.95, 4.4], lookAt: [0, 1.55, 2.35], fov: 32 },
      end: { position: [-1.25, 1.78, 3.95], lookAt: [0, 1.58, 2.42], fov: 27 },
    },
    mobile: {
      start: { position: [-1.75, 2.0, 3.7], lookAt: [0, 1.65, 1.75], fov: 35 },
      end: { position: [-1.25, 1.88, 3.3], lookAt: [0, 1.68, 1.8], fov: 30 },
    },
  },
  {
    // Frame 3 (2s): Horse WALKS — Side detail of body & shoulder with moving camera
    durationSec: 2.0,
    walkSpeed: 0.65,
    desktop: {
      start: { position: [3.1, 0.55, 1.8], lookAt: [0, 0.25, 0.8], fov: 34 },
      end: { position: [3.3, 0.4, -0.6], lookAt: [0, 0.15, -0.3], fov: 32 },
    },
    mobile: {
      start: { position: [2.9, 0.9, 1.5], lookAt: [0, 0.65, 0.6], fov: 38 },
      end: { position: [3.1, 0.75, -0.6], lookAt: [0, 0.6, -0.2], fov: 36 },
    },
  },
  {
    // Frame 4 (2s): Horse WALKS — Full side profile with smooth camera glide
    durationSec: 2.0,
    walkSpeed: 0.75,
    desktop: {
      start: { position: [-5.6, 0.9, 1.2], lookAt: [0, 0.4, 0.3], fov: 42 },
      end: { position: [-5.2, 0.95, -0.6], lookAt: [0, 0.4, 0.2], fov: 40 },
    },
    mobile: {
      start: { position: [-5.2, 1.3, 1.0], lookAt: [0, 0.8, 0.2], fov: 46 },
      end: { position: [-4.8, 1.35, -0.6], lookAt: [0, 0.8, 0.1], fov: 44 },
    },
  },
  {
    // Frame 5 (2s): Horse WALKS — Front-right 3/4 (+Z) dynamic rising shot
    durationSec: 2.0,
    walkSpeed: 0.75,
    desktop: {
      start: { position: [2.6, 0.15, 4.6], lookAt: [0, 0.75, 1.2], fov: 40 },
      end: { position: [3.3, 1.15, 4.9], lookAt: [0, 0.65, 1.0], fov: 44 },
    },
    mobile: {
      start: { position: [2.5, 0.6, 4.0], lookAt: [0, 1.05, 0.9], fov: 44 },
      end: { position: [3.1, 1.4, 4.3], lookAt: [0, 0.95, 0.8], fov: 48 },
    },
  },
];

function CameraController({
  isMobile,
  onFrameChange,
}: {
  isMobile: boolean;
  onFrameChange: (index: number) => void;
}) {
  const { camera, scene } = useThree();
  const frameIndexRef = useRef(0);
  const elapsedRef = useRef(0);
  const activeRef = useRef(false);
  const hasDispatchedReadyRef = useRef(false);
  const posVecRef = useRef(new THREE.Vector3());
  const lookVecRef = useRef(new THREE.Vector3());
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const pointerCurrentRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (isMobile) return;
    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerTargetRef.current.x = nx * 0.18;
      pointerTargetRef.current.y = -ny * 0.1;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [isMobile]);

  const applyPose = React.useCallback(
    (pose: ShotPose) => {
      camera.position.set(pose.position[0], pose.position[1], pose.position[2]);
      camera.lookAt(pose.lookAt[0], pose.lookAt[1], pose.lookAt[2]);
      if (camera instanceof THREE.PerspectiveCamera && camera.fov !== pose.fov) {
        camera.fov = pose.fov;
        camera.updateProjectionMatrix();
      }
    },
    [camera]
  );

  // Set initial Frame 1 start pose & respond to breakpoint changes
  useEffect(() => {
    const frame = CAMERA_FRAMES[frameIndexRef.current];
    const cfg = isMobile ? frame.mobile : frame.desktop;
    applyPose(cfg.start);
  }, [isMobile, applyPose]);

  // Start sequence and clear fog on LANDING_COMPLETE
  useEffect(() => {
    const handleLandingComplete = () => {
      if (scene.fog instanceof THREE.Fog) {
        gsap.to(scene.fog, {
          near: 7.5,
          far: 18.0,
          duration: 3.0,
          ease: EASE.POWER2_OUT,
        });
      }
      activeRef.current = true;
    };

    window.addEventListener(APP_EVENTS.LANDING_COMPLETE, handleLandingComplete);
    return () => window.removeEventListener(APP_EVENTS.LANDING_COMPLETE, handleLandingComplete);
  }, [scene]);

  // Smooth per-frame camera motion + hard cut between the 5 shots (3s, 2s, 2s, 2s, 2s)
  useFrame((_, delta) => {
    if (!activeRef.current) return;

    const currentFrame = CAMERA_FRAMES[frameIndexRef.current];
    elapsedRef.current += Math.min(delta, 0.1);

    if (elapsedRef.current >= currentFrame.durationSec) {
      if (!hasDispatchedReadyRef.current) {
        hasDispatchedReadyRef.current = true;
        window.dispatchEvent(new Event(APP_EVENTS.HORSE_SIDEVIEW_READY));
      }
      frameIndexRef.current = (frameIndexRef.current + 1) % CAMERA_FRAMES.length;
      elapsedRef.current = 0;
      onFrameChange(frameIndexRef.current);

      const nextCfg = isMobile
        ? CAMERA_FRAMES[frameIndexRef.current].mobile
        : CAMERA_FRAMES[frameIndexRef.current].desktop;
      applyPose(nextCfg.start);
      return;
    }

    const rawT = Math.min(elapsedRef.current / currentFrame.durationSec, 1);
    // Subtle smoothstep-like ease so every dolly/orbit starts and ends gracefully
    const t = rawT * rawT * (3 - 2 * rawT);

    if (!isMobile) {
      const lerpFactor = Math.min(1, delta * 4.5);
      pointerCurrentRef.current.x +=
        (pointerTargetRef.current.x - pointerCurrentRef.current.x) * lerpFactor;
      pointerCurrentRef.current.y +=
        (pointerTargetRef.current.y - pointerCurrentRef.current.y) * lerpFactor;
    }

    const cfg = isMobile ? currentFrame.mobile : currentFrame.desktop;
    const s = cfg.start;
    const e = cfg.end;

    posVecRef.current.set(
      s.position[0] + (e.position[0] - s.position[0]) * t + pointerCurrentRef.current.x,
      s.position[1] + (e.position[1] - s.position[1]) * t + pointerCurrentRef.current.y,
      s.position[2] + (e.position[2] - s.position[2]) * t
    );
    lookVecRef.current.set(
      s.lookAt[0] + (e.lookAt[0] - s.lookAt[0]) * t,
      s.lookAt[1] + (e.lookAt[1] - s.lookAt[1]) * t,
      s.lookAt[2] + (e.lookAt[2] - s.lookAt[2]) * t
    );

    camera.position.copy(posVecRef.current);
    camera.lookAt(lookVecRef.current);

    if (camera instanceof THREE.PerspectiveCamera) {
      const nextFov = s.fov + (e.fov - s.fov) * t;
      if (Math.abs(camera.fov - nextFov) > 0.01) {
        camera.fov = nextFov;
        camera.updateProjectionMatrix();
      }
    }
  });

  return null;
}

interface HorseModelProps {
  isMobile: boolean;
  frameIndex: number;
}

function HorseModel({ isMobile, frameIndex }: HorseModelProps) {
  const { scene, animations } = useGLTF(GLB_PATH);
  const group = useRef<THREE.Group>(null);
  const { actions } = useAnimations(animations, group);
  const animGroup = useRef<THREE.Group>(null);
  const activeActionRef = useRef<THREE.AnimationAction | null>(null);
  const hoveredRef = useRef(false);
  const targetHitPointRef = useRef(new THREE.Vector3(0, 0.5, 0));
  const noiseUniformsRef = useRef({
    uHover: { value: 0 },
    uTime: { value: 0 },
    uHitPoint: { value: new THREE.Vector3(0, 0.5, 0) },
  });

  useEffect(() => {
    if (actions && Object.keys(actions).length > 0) {
      const actionName = Object.keys(actions)[0];
      const action = actions[actionName];
      if (action) {
        action.play();
        action.setEffectiveTimeScale(CAMERA_FRAMES[0].walkSpeed);
        activeActionRef.current = action;
      }
    }

    if (animGroup.current) {
      animGroup.current.position.z = 0;
      animGroup.current.rotation.y = -Math.PI / 2;
    }

    const timer = setTimeout(() => {
      window.dispatchEvent(new Event(APP_EVENTS.LANDING_COMPLETE));
    }, 300);

    return () => {
      clearTimeout(timer);
    };
  }, [actions]);

  // Smoothly transition horse walk speed (walking vs stopped) per camera frame
  useEffect(() => {
    const action = activeActionRef.current;
    if (!action) return;
    const targetSpeed = CAMERA_FRAMES[frameIndex]?.walkSpeed ?? 0.75;
    gsap.to(action, {
      timeScale: targetSpeed,
      duration: 0.45,
      ease: EASE.POWER2_OUT,
      overwrite: 'auto',
    });
  }, [frameIndex]);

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
      color: new THREE.Color(0x0e0e0e),
      roughness: 0.62,
      metalness: 0.0,
      sheen: 0.65,
      sheenRoughness: 0.55,
      sheenColor: new THREE.Color(0x4a4a4a),
      envMapIntensity: 0.45,
      bumpMap: coatTexture,
      bumpScale: 0.002,
      roughnessMap: coatTexture,
      side: THREE.DoubleSide,
    });
    coatMaterial.customProgramCacheKey = () => 'horse-hover-dotgrid-v3';
    coatMaterial.onBeforeCompile = (shader) => {
      shader.uniforms.uHover = noiseUniformsRef.current.uHover;
      shader.uniforms.uTime = noiseUniformsRef.current.uTime;
      shader.uniforms.uHitPoint = noiseUniformsRef.current.uHitPoint;

      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
varying vec3 vHorseWorldPos;
varying vec3 vHorseWorldNormal;`
        )
        .replace(
          '#include <project_vertex>',
          `#include <project_vertex>
vHorseWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
vHorseWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`
        );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
uniform float uHover;
uniform float uTime;
uniform vec3 uHitPoint;
varying vec3 vHorseWorldPos;
varying vec3 vHorseWorldNormal;

float planeDot(vec2 uv, float radius) {
  vec2 cell = fract(uv) - 0.5;
  float dist = length(cell);
  float aa = max(length(fwidth(uv)) * 0.75, 0.025);
  return 1.0 - smoothstep(radius - aa, radius + aa, dist);
}

float triplanarDotGrid(vec3 worldPos, vec3 worldNormal, float scale, float radius) {
  vec3 coord = worldPos * scale;
  vec3 n = abs(normalize(worldNormal));
  n = pow(n, vec3(4.0));
  n /= (n.x + n.y + n.z + 0.0001);

  float dotYZ = planeDot(coord.yz, radius);
  float dotXZ = planeDot(coord.xz, radius);
  float dotXY = planeDot(coord.xy, radius);

  return clamp(n.x * dotYZ + n.y * dotXZ + n.z * dotXY, 0.0, 1.0);
}

float horseDetailedDotGrid(vec3 worldPos, vec3 worldNormal) {
  float primaryDots = triplanarDotGrid(worldPos, worldNormal, 24.0, 0.16);
  float microDots = triplanarDotGrid(worldPos, worldNormal, 48.0, 0.11);
  return clamp(primaryDots * 0.95 + microDots * 0.45, 0.0, 1.0);
}`
        )
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
if (uHover > 0.001) {
  float dist = distance(vHorseWorldPos, uHitPoint);
  float grad = pow(clamp(1.0 - dist / 0.56, 0.0, 1.0), 1.65);
  if (grad > 0.001) {
    float dotMask = horseDetailedDotGrid(vHorseWorldPos, vHorseWorldNormal);
    vec3 edgeCol = vec3(0.42, 0.43, 0.45);
    vec3 coreCol = vec3(1.0, 1.0, 0.98);
    vec3 gradCol = mix(edgeCol, coreCol, grad);
    float strength = uHover * grad * dotMask;
    diffuseColor.rgb = mix(diffuseColor.rgb, gradCol, clamp(strength, 0.0, 0.98));
  }
}`
        )
        .replace(
          '#include <emissivemap_fragment>',
          `#include <emissivemap_fragment>
// Subtle Fresnel grazing contour for contemporary sculptural edge on pure black
vec3 viewDirHorse = normalize(cameraPosition - vHorseWorldPos);
float fresnelRim = pow(1.0 - abs(dot(viewDirHorse, normalize(vHorseWorldNormal))), 3.8);
totalEmissiveRadiance += vec3(0.22, 0.22, 0.23) * fresnelRim;

if (uHover > 0.001) {
  float eDist = distance(vHorseWorldPos, uHitPoint);
  float eGrad = pow(clamp(1.0 - eDist / 0.56, 0.0, 1.0), 1.65);
  if (eGrad > 0.001) {
    float eDot = horseDetailedDotGrid(vHorseWorldPos, vHorseWorldNormal);
    vec3 eCol = mix(vec3(0.32, 0.33, 0.35), vec3(0.96, 0.96, 0.94), eGrad);
    totalEmissiveRadiance += eCol * uHover * eGrad * eDot * 1.1;
  }
}`
        );
    };
    createdMaterials.push(coatMaterial);

    const eyeMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0x080707),
      roughness: 0.06,
      metalness: 0.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.5,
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
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });

    return () => {
      createdMaterials.forEach((mat) => mat.dispose());
      createdTextures.forEach((tex) => tex.dispose());
    };
  }, [scene]);

  useFrame((_, delta) => {
    const clampedDelta = Math.min(delta, 0.1);
    const uniforms = noiseUniformsRef.current;
    uniforms.uTime.value += clampedDelta;
    const targetHover = hoveredRef.current ? 1 : 0;
    uniforms.uHover.value += (targetHover - uniforms.uHover.value) * Math.min(1, clampedDelta * 8);
    uniforms.uHitPoint.value.lerp(targetHitPointRef.current, Math.min(1, clampedDelta * 12));
  });

  useEffect(() => {
    return () => {
      if (typeof document !== 'undefined') {
        document.body.style.cursor = '';
      }
    };
  }, []);

  return (
    <group ref={animGroup}>
      <group
        ref={group}
        position={[0, isMobile ? 0.15 : -0.55, 0]}
        rotation={[0, Math.PI / 2, 0]}
        scale={isMobile ? 2.4 : 3.2}
        onPointerOver={(e) => {
          e.stopPropagation();
          hoveredRef.current = true;
          targetHitPointRef.current.copy(e.point);
          if (typeof document !== 'undefined') {
            document.body.style.cursor = 'pointer';
          }
        }}
        onPointerMove={(e) => {
          e.stopPropagation();
          hoveredRef.current = true;
          targetHitPointRef.current.copy(e.point);
        }}
        onPointerOut={() => {
          hoveredRef.current = false;
          if (typeof document !== 'undefined') {
            document.body.style.cursor = '';
          }
        }}
      >
        <Center>
          <primitive object={scene} />
        </Center>
      </group>
    </group>
  );
}

/**
 * Soft camera-facing sprite mist layers (no flat plane edges or clipping on mobile).
 */
function IntroMist() {
  const groupRef = useRef<THREE.Group>(null);
  const materialsRef = useRef<THREE.SpriteMaterial[]>([]);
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
    grad.addColorStop(0, 'rgba(0, 0, 0, 0.82)');
    grad.addColorStop(0.3, 'rgba(0, 0, 0, 0.52)');
    grad.addColorStop(0.65, 'rgba(0, 0, 0, 0.16)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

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
    let cleanupTimer: ReturnType<typeof setTimeout> | null = null;

    const handleLanding = () => {
      materialsRef.current.forEach((mat, idx) => {
        if (!mat) return;
        gsap.to(mat, {
          opacity: 0,
          duration: 2.6 + (idx % 2) * 0.4,
          delay: 0.4,
          ease: EASE.OUT,
        });
      });
      if (groupRef.current) {
        groupRef.current.children.forEach((child, idx) => {
          const dir = idx % 2 === 0 ? -1 : 1;
          gsap.to(child.position, {
            x: child.position.x + dir * 1.4,
            duration: 2.8,
            delay: 0.4,
            ease: EASE.OUT,
          });
        });
      }
    };

    const handleSideview = () => {
      cleanupTimer = setTimeout(() => setDone(true), 500);
    };

    window.addEventListener(APP_EVENTS.LANDING_COMPLETE, handleLanding);
    window.addEventListener(APP_EVENTS.HORSE_SIDEVIEW_READY, handleSideview);
    return () => {
      if (cleanupTimer) clearTimeout(cleanupTimer);
      window.removeEventListener(APP_EVENTS.LANDING_COMPLETE, handleLanding);
      window.removeEventListener(APP_EVENTS.HORSE_SIDEVIEW_READY, handleSideview);
    };
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current || done) return;
    groupRef.current.children.forEach((child, idx) => {
      const drift = (idx % 2 === 0 ? 1 : -1) * 0.08;
      child.position.x += drift * delta;
    });
  });

  if (done || !mistTexture) return null;

  const clouds = [
    { pos: [-1.1, 1.0, 1.4] as [number, number, number], scale: [9.5, 6.5, 1] as [number, number, number], op: 0.55 },
    { pos: [1.2, 1.1, 1.0] as [number, number, number], scale: [9.5, 6.5, 1] as [number, number, number], op: 0.52 },
    { pos: [0.0, 0.9, 0.2] as [number, number, number], scale: [10.5, 7.0, 1] as [number, number, number], op: 0.58 },
    { pos: [0.0, 1.0, -1.0] as [number, number, number], scale: [10.5, 7.0, 1] as [number, number, number], op: 0.48 },
  ];

  return (
    <group ref={groupRef}>
      {clouds.map((c, idx) => (
        <sprite key={idx} position={c.pos} scale={c.scale} renderOrder={2}>
          <spriteMaterial
            ref={(el) => {
              if (el) materialsRef.current[idx] = el;
            }}
            map={mistTexture}
            transparent
            opacity={c.op}
            depthWrite={false}
            fog={false}
          />
        </sprite>
      ))}
    </group>
  );
}

function StudioEnvironment() {
  const { gl, scene } = useThree();

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();

    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x040404);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    // Smooth diffused softbox texture (avoids harsh rectangular CGI reflections)
    let scrimTex: THREE.CanvasTexture | null = null;
    if (typeof document !== 'undefined') {
      const c = document.createElement('canvas');
      c.width = 128;
      c.height = 128;
      const ctx = c.getContext('2d');
      if (ctx) {
        const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 64);
        g.addColorStop(0, 'rgba(255,255,255,1)');
        g.addColorStop(0.55, 'rgba(255,255,255,0.45)');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 128, 128);
        scrimTex = new THREE.CanvasTexture(c);
        textures.push(scrimTex);
      }
    }

    const addSoftbox = (
      pos: [number, number, number],
      look: [number, number, number],
      size: [number, number],
      color: number,
      intensity: number
    ) => {
      const geo = new THREE.PlaneGeometry(size[0], size[1]);
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(color).multiplyScalar(intensity),
        map: scrimTex,
        transparent: true,
        side: THREE.DoubleSide,
      });
      const panel = new THREE.Mesh(geo, mat);
      panel.position.set(pos[0], pos[1], pos[2]);
      panel.lookAt(look[0], look[1], look[2]);
      envScene.add(panel);
      geometries.push(geo);
      materials.push(mat);
    };

    // Diffused overhead scrim
    addSoftbox([0, 10, 1], [0, 0, 0], [12, 8], 0xfff4e6, 1.8);
    // Soft front-left key scrim
    addSoftbox([-9, 4, 6], [0, 0, 0], [7, 10], 0xfff6eb, 1.5);
    // Crisp cool rim scrim
    addSoftbox([7, 5, -8], [0, 0, 0], [6, 9], 0xcfd8e8, 2.2);

    const rt = pmrem.fromScene(envScene, 0.06);
    const prevEnv = scene.environment;
    const prevEnvIntensity = scene.environmentIntensity;
    scene.environment = rt.texture;
    scene.environmentIntensity = 0.55;

    return () => {
      scene.environment = prevEnv;
      scene.environmentIntensity = prevEnvIntensity;
      rt.dispose();
      pmrem.dispose();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    };
  }, [gl, scene]);

  return null;
}

function SceneContent({ isMobile, frameIndex }: { isMobile: boolean; frameIndex: number }) {
  return (
    <group>
      <StudioEnvironment />
      <React.Suspense fallback={null}>
        <HorseModel isMobile={isMobile} frameIndex={frameIndex} />
        {!isMobile && <IntroMist />}
      </React.Suspense>
      {/* Soft studio ground shadow catcher (preserves dark solar gradient behind horse) */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, isMobile ? -2.14 : -3.6, 0]}
        receiveShadow
      >
        <planeGeometry args={[24, 24]} />
        <shadowMaterial transparent opacity={0.55} color="#000000" />
      </mesh>
    </group>
  );
}

export default function HorseHero({
  onFrameChange,
}: {
  onFrameChange?: (index: number) => void;
} = {}) {
  const isMobile = useIsMobile(BREAKPOINTS.MOBILE_CSS);
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [frameIndex, setFrameIndex] = useState(0);

  const handleFrameChange = React.useCallback(
    (idx: number) => {
      setFrameIndex(idx);
      onFrameChange?.(idx);
    },
    [onFrameChange]
  );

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
        shadows
        frameloop={inView ? 'always' : 'never'}
        camera={{ position: [0, 1.5, 5], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 0.98,
        }}
        onCreated={({ scene }) => {
          scene.fog = new THREE.Fog(0x000000, 3.5, 13.5);
        }}
      >
        <CameraController isMobile={isMobile} onFrameChange={handleFrameChange} />
        <ambientLight intensity={0.08} />
        <hemisphereLight args={['#262930', '#0a0a0b', 0.25]} />
        {/* Chiaroscuro key light with soft studio shadow */}
        <directionalLight
          castShadow
          position={[-5, 9, 5]}
          intensity={2.8}
          color="#fff4e6"
          shadow-mapSize={[1024, 1024]}
          shadow-radius={4}
          shadow-bias={-0.0004}
          shadow-normalBias={0.02}
          shadow-camera-near={1}
          shadow-camera-far={24}
          shadow-camera-left={-5}
          shadow-camera-right={5}
          shadow-camera-top={5}
          shadow-camera-bottom={-5}
        />
        {/* Crisp cool rim light along back, neck & ears */}
        <directionalLight position={[4, 6, -8]} intensity={3.4} color="#cfd8e8" />
        {/* Subtle shadow-side bounce fill */}
        <directionalLight position={[6, 1, 4]} intensity={0.65} color="#9aa2b2" />
        <SceneContent isMobile={isMobile} frameIndex={frameIndex} />
      </Canvas>
    </div>
  );
}

useGLTF.preload(GLB_PATH);
