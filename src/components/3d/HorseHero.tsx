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
  roll?: number;
}

interface CameraFrame {
  durationSec: number;
  walkSpeed: number; // 0 = horse stops (sculptural pause), >0 = walking speed
  orbit?: boolean;   // Smooth polar arc around lookAt instead of straight-line XYZ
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
    // Frame 1 (2.4s): Wide Centered Silhouette — subtle slow push-in
    durationSec: 2.4,
    walkSpeed: 0.75,
    desktop: {
      start: { position: [-7.0, 0.85, 0.6], lookAt: [0, 0.45, 0.2], fov: 44, roll: 0 },
      end: { position: [-6.1, 0.82, 0.3], lookAt: [0, 0.48, 0.25], fov: 41, roll: 0 },
    },
    mobile: {
      start: { position: [-6.8, 1.18, 0.7], lookAt: [0, 0.82, 0.2], fov: 48, roll: 0 },
      end: { position: [-6.0, 1.14, 0.4], lookAt: [0, 0.84, 0.25], fov: 45, roll: 0 },
    },
  },
  {
    // Frame 2 (1.5s): Tilted Diagonal Macro — shoulder, chest & mane slice
    durationSec: 1.5,
    walkSpeed: 0.7,
    desktop: {
      start: { position: [3.6, 0.85, 2.0], lookAt: [0, 0.72, 1.05], fov: 25, roll: -0.18 },
      end: { position: [3.85, 0.72, 1.1], lookAt: [0, 0.65, 0.65], fov: 27, roll: -0.14 },
    },
    mobile: {
      start: { position: [3.4, 1.15, 1.85], lookAt: [0, 1.0, 0.85], fov: 29, roll: -0.16 },
      end: { position: [3.65, 1.02, 1.0], lookAt: [0, 0.94, 0.55], fov: 31, roll: -0.12 },
    },
  },
  {
    // Frame 3 (1.8s): Abstract Off-Center Negative Space — horse pushed right/lower, black void on left
    durationSec: 1.8,
    walkSpeed: 0.75,
    desktop: {
      start: { position: [-4.6, 1.35, -1.9], lookAt: [0, 0.85, -1.3], fov: 34, roll: 0 },
      end: { position: [-5.1, 1.2, -1.1], lookAt: [0, 0.75, -0.8], fov: 32, roll: 0 },
    },
    mobile: {
      start: { position: [-4.3, 1.55, -1.7], lookAt: [0, 1.1, -1.0], fov: 38, roll: 0 },
      end: { position: [-4.7, 1.4, -0.9], lookAt: [0, 1.0, -0.6], fov: 36, roll: 0 },
    },
  },
  {
    // Frame 4 (1.6s): Tilted 3/4 Depth Stride — dynamic 3D volume & walking legs
    durationSec: 1.6,
    walkSpeed: 0.8,
    desktop: {
      start: { position: [3.4, 0.35, 4.9], lookAt: [0, 0.6, 0.4], fov: 40, roll: 0.12 },
      end: { position: [3.85, 0.65, 5.2], lookAt: [0, 0.58, 0.3], fov: 38, roll: 0.08 },
    },
    mobile: {
      start: { position: [3.1, 0.68, 4.5], lookAt: [0, 0.88, 0.35], fov: 44, roll: 0.1 },
      end: { position: [3.5, 0.92, 4.8], lookAt: [0, 0.86, 0.25], fov: 42, roll: 0.06 },
    },
  },
  {
    // Frame 5 (2.0s): Off-Center Head & Neck Frame — head positioned off-center framing wordmark
    durationSec: 2.0,
    walkSpeed: 0.65,
    desktop: {
      start: { position: [-2.4, 1.98, 4.9], lookAt: [0, 1.48, 1.45], fov: 28, roll: -0.04 },
      end: { position: [-2.0, 1.85, 4.5], lookAt: [0, 1.52, 1.55], fov: 26, roll: 0 },
    },
    mobile: {
      start: { position: [-2.2, 2.05, 4.3], lookAt: [0, 1.58, 1.2], fov: 32, roll: -0.04 },
      end: { position: [-1.85, 1.92, 3.95], lookAt: [0, 1.6, 1.3], fov: 30, roll: 0 },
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
      if (pose.roll) {
        camera.rotateZ(pose.roll);
      }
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
    // Smooth sine-in-out ease for orbital zoom-out, smoothstep for linear dollies
    const t = currentFrame.orbit
      ? 0.5 - 0.5 * Math.cos(Math.PI * rawT)
      : rawT * rawT * (3 - 2 * rawT);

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

    const lx = s.lookAt[0] + (e.lookAt[0] - s.lookAt[0]) * t;
    const ly = s.lookAt[1] + (e.lookAt[1] - s.lookAt[1]) * t;
    const lz = s.lookAt[2] + (e.lookAt[2] - s.lookAt[2]) * t;
    lookVecRef.current.set(lx, ly, lz);

    if (currentFrame.orbit) {
      const sdx = s.position[0] - s.lookAt[0];
      const sdz = s.position[2] - s.lookAt[2];
      const edx = e.position[0] - e.lookAt[0];
      const edz = e.position[2] - e.lookAt[2];
      const startR = Math.hypot(sdx, sdz);
      const endR = Math.hypot(edx, edz);
      const startAngle = Math.atan2(sdx, sdz);
      const endAngle = Math.atan2(edx, edz);
      let deltaAngle = endAngle - startAngle;
      if (deltaAngle > Math.PI) deltaAngle -= Math.PI * 2;
      if (deltaAngle < -Math.PI) deltaAngle += Math.PI * 2;

      const r = startR + (endR - startR) * t;
      const angle = startAngle + deltaAngle * t;
      const py = s.position[1] + (e.position[1] - s.position[1]) * t;

      posVecRef.current.set(
        lx + Math.sin(angle) * r + pointerCurrentRef.current.x,
        py + pointerCurrentRef.current.y,
        lz + Math.cos(angle) * r
      );
    } else {
      posVecRef.current.set(
        s.position[0] + (e.position[0] - s.position[0]) * t + pointerCurrentRef.current.x,
        s.position[1] + (e.position[1] - s.position[1]) * t + pointerCurrentRef.current.y,
        s.position[2] + (e.position[2] - s.position[2]) * t
      );
    }

    camera.position.copy(posVecRef.current);
    camera.lookAt(lookVecRef.current);
    const roll = (s.roll ?? 0) + ((e.roll ?? 0) - (s.roll ?? 0)) * t;
    if (roll !== 0) {
      camera.rotateZ(roll);
    }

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
  const horseModeRef = useRef(0); // 0: white | 1: gold | 2: electric blue | 3: infrared crimson
  const pulseProgressRef = useRef(0); // 0 = idle, 0..1 = expanding click shockwave
  const targetHitPointRef = useRef(new THREE.Vector3(0, 0.5, 0));
  const noiseUniformsRef = useRef({
    uHover: { value: 0 },
    uTime: { value: 0 },
    uHitPoint: { value: new THREE.Vector3(0, 0.5, 0) },
    uPulseOrigin: { value: new THREE.Vector3(0, 0.5, 0) },
    uPulseProgress: { value: 0 },
    uAuraBase: { value: new THREE.Color(0.68, 0.7, 0.74) },
    uAuraHot: { value: new THREE.Color(1.0, 1.0, 1.0) },
    uCursorC1: { value: new THREE.Color(0.16, 0.03, 0.0) },
    uCursorC2: { value: new THREE.Color(0.72, 0.16, 0.0) },
    uCursorC3: { value: new THREE.Color(1.0, 0.72, 0.0) },
    uCursorC4: { value: new THREE.Color(1.0, 0.97, 0.84) },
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

  // Smoothly transition horse walk speed (walking vs decelerating to a stop) per camera frame
  useEffect(() => {
    const action = activeActionRef.current;
    if (!action) return;
    const targetSpeed = CAMERA_FRAMES[frameIndex]?.walkSpeed ?? 0.75;
    gsap.to(action, {
      timeScale: targetSpeed,
      duration: targetSpeed === 0 ? 1.4 : 0.55,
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
      color: new THREE.Color(0x070606),
      roughness: 0.56,
      metalness: 0.0,
      sheen: 0.72,
      sheenRoughness: 0.48,
      sheenColor: new THREE.Color(0x5a5e66),
      envMapIntensity: 0.45,
      bumpMap: coatTexture,
      bumpScale: 0.0045,
      roughnessMap: coatTexture,
      side: THREE.DoubleSide,
    });
    coatMaterial.customProgramCacheKey = () => 'horse-aura-modes-v13';
    coatMaterial.onBeforeCompile = (shader) => {
      shader.uniforms.uHover = noiseUniformsRef.current.uHover;
      shader.uniforms.uTime = noiseUniformsRef.current.uTime;
      shader.uniforms.uHitPoint = noiseUniformsRef.current.uHitPoint;
      shader.uniforms.uPulseOrigin = noiseUniformsRef.current.uPulseOrigin;
      shader.uniforms.uPulseProgress = noiseUniformsRef.current.uPulseProgress;
      shader.uniforms.uAuraBase = noiseUniformsRef.current.uAuraBase;
      shader.uniforms.uAuraHot = noiseUniformsRef.current.uAuraHot;
      shader.uniforms.uCursorC1 = noiseUniformsRef.current.uCursorC1;
      shader.uniforms.uCursorC2 = noiseUniformsRef.current.uCursorC2;
      shader.uniforms.uCursorC3 = noiseUniformsRef.current.uCursorC3;
      shader.uniforms.uCursorC4 = noiseUniformsRef.current.uCursorC4;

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
uniform vec3 uPulseOrigin;
uniform float uPulseProgress;
uniform vec3 uAuraBase;
uniform vec3 uAuraHot;
uniform vec3 uCursorC1;
uniform vec3 uCursorC2;
uniform vec3 uCursorC3;
uniform vec3 uCursorC4;
varying vec3 vHorseWorldPos;
varying vec3 vHorseWorldNormal;

vec3 richHeatmap(float t, vec3 c1, vec3 c2, vec3 c3, vec3 c4) {
  vec3 col = mix(c1 * 0.2, c1, smoothstep(0.0, 0.22, t));
  col = mix(col, c2, smoothstep(0.22, 0.52, t));
  col = mix(col, c3, smoothstep(0.52, 0.8, t));
  col = mix(col, c4, smoothstep(0.8, 1.0, t));
  return col;
}

float cursorHeatField(vec3 worldPos, vec3 hitPoint, float time) {
  float dist = distance(worldPos, hitPoint);
  // Flowing organic heat distortion so the cursor gradient feels alive
  float swirl =
    sin(worldPos.y * 9.0 - time * 3.4 + worldPos.x * 5.0) * 0.032 +
    cos(worldPos.z * 11.0 + time * 2.6) * 0.024;
  return pow(clamp(1.0 - (dist + swirl) / 0.84, 0.0, 1.0), 1.65);
}

float clickShockwave(vec3 worldPos, vec3 origin, float progress, float time) {
  if (progress <= 0.001 || progress >= 0.999) return 0.0;
  float easeP = 1.0 - pow(1.0 - progress, 2.1);
  // Horse spans ~5.5-6.0 world units from rear hoof to muzzle; 6.8 guarantees full-body reach
  float waveRadius = easeP * 6.8;
  float dist = distance(worldPos, origin);
  float organic =
    sin(worldPos.y * 7.5 - time * 7.0 + worldPos.z * 3.5) * 0.08 +
    cos(worldPos.x * 9.0 + time * 5.0) * 0.04;
  float d = dist + organic;

  // Sharp leading shockwave + trailing echo ring + luminous energy wake
  float ring1 = exp(-pow((d - waveRadius) / 0.28, 2.0));
  float ring2 = exp(-pow((d - (waveRadius - 0.65)) / 0.36, 2.0)) * 0.55;
  float trail = smoothstep(waveRadius + 0.12, max(0.0, waveRadius - 1.35), d) * 0.38;
  float fade = 1.0 - smoothstep(0.76, 1.0, progress);
  return clamp((ring1 + ring2 + trail) * fade, 0.0, 1.0);
}

float superSaiyanAura(vec3 worldPos, float fresnel, float time) {
  // Rising vertical flame-like energy along silhouette
  float rise1 = sin(worldPos.y * 6.5 - time * 5.2 + worldPos.z * 3.0) * 0.5 + 0.5;
  float rise2 = sin(worldPos.y * 13.0 - time * 8.4 + worldPos.x * 4.5) * 0.5 + 0.5;
  float pulse = 0.85 + 0.15 * sin(time * 6.0);
  float flame = pow(rise1 * 0.65 + rise2 * 0.35, 1.35);
  return pow(fresnel, 1.25) * (0.45 + 1.05 * flame) * pulse;
}`
        )
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
vec3 viewDirColor = normalize(cameraPosition - vHorseWorldPos);
float fresnelColor = pow(1.0 - abs(dot(viewDirColor, normalize(vHorseWorldNormal))), 3.2);
float auraTint = superSaiyanAura(vHorseWorldPos, fresnelColor, uTime);
diffuseColor.rgb += uAuraBase * 0.34 * auraTint;

float clickWave = clickShockwave(vHorseWorldPos, uPulseOrigin, uPulseProgress, uTime);
if (clickWave > 0.001) {
  vec3 waveCol = mix(uAuraBase, uAuraHot, clickWave);
  diffuseColor.rgb = mix(diffuseColor.rgb, waveCol, clamp(clickWave * 0.9, 0.0, 0.9));
}

if (uHover > 0.001) {
  float grad = cursorHeatField(vHorseWorldPos, uHitPoint, uTime);
  if (grad > 0.001) {
    vec3 heatCol = richHeatmap(grad, uCursorC1, uCursorC2, uCursorC3, uCursorC4);
    diffuseColor.rgb = mix(diffuseColor.rgb, heatCol, clamp(uHover * smoothstep(0.0, 0.25, grad) * 0.96, 0.0, 0.96));
  }
}`
        )
        .replace(
          '#include <emissivemap_fragment>',
          `#include <emissivemap_fragment>
// Rising Super Saiyan-style energy aura & rim (cycles White -> Gold -> Blue -> Crimson)
vec3 viewDirHorse = normalize(cameraPosition - vHorseWorldPos);
float fresnelRim = pow(1.0 - abs(dot(viewDirHorse, normalize(vHorseWorldNormal))), 3.1);
float aura = superSaiyanAura(vHorseWorldPos, fresnelRim, uTime);
vec3 auraCol = mix(uAuraBase, uAuraHot, clamp(aura * 0.85, 0.0, 1.0));
totalEmissiveRadiance += auraCol * aura * 1.25;

float eClickWave = clickShockwave(vHorseWorldPos, uPulseOrigin, uPulseProgress, uTime);
if (eClickWave > 0.001) {
  vec3 eWaveCol = mix(uAuraBase, uAuraHot, pow(eClickWave, 0.75));
  totalEmissiveRadiance += eWaveCol * eClickWave * 1.65;
}

if (uHover > 0.001) {
  float eGrad = cursorHeatField(vHorseWorldPos, uHitPoint, uTime);
  if (eGrad > 0.001) {
    vec3 eHeatCol = richHeatmap(eGrad, uCursorC1, uCursorC2, uCursorC3, uCursorC4);
    totalEmissiveRadiance += eHeatCol * uHover * pow(eGrad, 1.25) * 1.1;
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

    if (pulseProgressRef.current > 0) {
      pulseProgressRef.current += clampedDelta * 0.9;
      if (pulseProgressRef.current >= 1) {
        pulseProgressRef.current = 0;
      }
    }
    uniforms.uPulseProgress.value = pulseProgressRef.current;

    const auraLerp = Math.min(1, clampedDelta * 7);
    const mode = horseModeRef.current;
    const baseTargets: [number, number, number][] = [
      [0.68, 0.7, 0.74],   // 0: White
      [0.95, 0.58, 0.04],  // 1: Gold
      [0.0, 0.278, 1.0],   // 2: Electric Blue (#0047FF)
      [0.95, 0.08, 0.18],  // 3: Infrared Crimson
    ];
    const hotTargets: [number, number, number][] = [
      [1.0, 1.0, 1.0],
      [1.0, 0.92, 0.55],
      [0.55, 0.78, 1.0],
      [1.0, 0.62, 0.68],
    ];
    // Rich 4-stop thermal palette for the next color under cursor
    const cursorStops: [[number, number, number], [number, number, number], [number, number, number], [number, number, number]][] = [
      // Next = Gold (deep ember -> crimson-amber -> gold -> white-gold)
      [[0.16, 0.03, 0.0], [0.72, 0.16, 0.0], [1.0, 0.72, 0.0], [1.0, 0.97, 0.84]],
      // Next = Electric Blue (midnight indigo -> violet-cobalt -> #0047FF -> ice cyan)
      [[0.02, 0.03, 0.15], [0.16, 0.08, 0.72], [0.0, 0.278, 1.0], [0.84, 0.93, 1.0]],
      // Next = Infrared Crimson (obsidian wine -> magenta -> infrared red -> peach-white)
      [[0.12, 0.01, 0.07], [0.61, 0.04, 0.36], [1.0, 0.08, 0.2], [1.0, 0.86, 0.89]],
      // Next = White (deep charcoal -> cool slate -> silver -> pure white)
      [[0.04, 0.045, 0.06], [0.23, 0.27, 0.35], [0.72, 0.76, 0.82], [1.0, 1.0, 1.0]],
    ];
    const [br, bg, bb] = baseTargets[mode];
    const [hr, hg, hb] = hotTargets[mode];
    const [c1, c2, c3, c4] = cursorStops[mode];
    uniforms.uAuraBase.value.r += (br - uniforms.uAuraBase.value.r) * auraLerp;
    uniforms.uAuraBase.value.g += (bg - uniforms.uAuraBase.value.g) * auraLerp;
    uniforms.uAuraBase.value.b += (bb - uniforms.uAuraBase.value.b) * auraLerp;
    uniforms.uAuraHot.value.r += (hr - uniforms.uAuraHot.value.r) * auraLerp;
    uniforms.uAuraHot.value.g += (hg - uniforms.uAuraHot.value.g) * auraLerp;
    uniforms.uAuraHot.value.b += (hb - uniforms.uAuraHot.value.b) * auraLerp;
    uniforms.uCursorC1.value.setRGB(
      uniforms.uCursorC1.value.r + (c1[0] - uniforms.uCursorC1.value.r) * auraLerp,
      uniforms.uCursorC1.value.g + (c1[1] - uniforms.uCursorC1.value.g) * auraLerp,
      uniforms.uCursorC1.value.b + (c1[2] - uniforms.uCursorC1.value.b) * auraLerp
    );
    uniforms.uCursorC2.value.setRGB(
      uniforms.uCursorC2.value.r + (c2[0] - uniforms.uCursorC2.value.r) * auraLerp,
      uniforms.uCursorC2.value.g + (c2[1] - uniforms.uCursorC2.value.g) * auraLerp,
      uniforms.uCursorC2.value.b + (c2[2] - uniforms.uCursorC2.value.b) * auraLerp
    );
    uniforms.uCursorC3.value.setRGB(
      uniforms.uCursorC3.value.r + (c3[0] - uniforms.uCursorC3.value.r) * auraLerp,
      uniforms.uCursorC3.value.g + (c3[1] - uniforms.uCursorC3.value.g) * auraLerp,
      uniforms.uCursorC3.value.b + (c3[2] - uniforms.uCursorC3.value.b) * auraLerp
    );
    uniforms.uCursorC4.value.setRGB(
      uniforms.uCursorC4.value.r + (c4[0] - uniforms.uCursorC4.value.r) * auraLerp,
      uniforms.uCursorC4.value.g + (c4[1] - uniforms.uCursorC4.value.g) * auraLerp,
      uniforms.uCursorC4.value.b + (c4[2] - uniforms.uCursorC4.value.b) * auraLerp
    );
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
        onClick={(e) => {
          e.stopPropagation();
          horseModeRef.current = (horseModeRef.current + 1) % 4;
          targetHitPointRef.current.copy(e.point);
          noiseUniformsRef.current.uPulseOrigin.value.copy(e.point);
          pulseProgressRef.current = 0.001;
        }}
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
