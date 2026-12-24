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
// Shot List (Total: 11s = 3s + 3s + 5s)
const CAMERA_FRAMES: readonly CameraFrame[] = [
  {
    // Shot 1: The Reveal (00:00 - 00:03) — Proud 3/4 hero bust showing full upright ears, arched neck & sculpted chest
    durationSec: 3.0,
    walkSpeed: 1.0,
    desktop: {
      start: { position: [-4.15, 1.05, 6.25], lookAt: [0, 1.38, 1.45], fov: 33, roll: 0 },
      end: { position: [-3.85, 1.15, 5.75], lookAt: [0, 1.42, 1.55], fov: 32, roll: 0 },
    },
    mobile: {
      start: { position: [-3.85, 1.25, 5.8], lookAt: [0, 1.48, 1.35], fov: 36, roll: 0 },
      end: { position: [-3.55, 1.32, 5.35], lookAt: [0, 1.5, 1.45], fov: 35, roll: 0 },
    },
  },
  {
    // Shot 2: Sculpture in Motion (00:03 - 00:06) — Tight side-torso framing (body only, no head or legs)
    durationSec: 3.0,
    walkSpeed: 1.0,
    desktop: {
      start: { position: [-4.2, 0.35, 0.25], lookAt: [0, 0.14, 0.05], fov: 28, roll: 0 },
      end: { position: [-4.45, 0.42, -0.45], lookAt: [0, 0.16, -0.35], fov: 27, roll: 0 },
    },
    mobile: {
      start: { position: [-3.9, 0.55, 0.35], lookAt: [0, 0.34, 0.05], fov: 32, roll: 0 },
      end: { position: [-4.1, 0.6, -0.35], lookAt: [0, 0.36, -0.3], fov: 31, roll: 0 },
    },
  },
  {
    // Shot 3: Side Body Profile (00:06 - 00:11) — Clean 90° side-body tracking (chest-up, no legs shown)
    durationSec: 5.0,
    walkSpeed: 1.0,
    desktop: {
      start: { position: [-7.8, 1.0, 0.9], lookAt: [0, 0.88, 0.25], fov: 38, roll: 0 },
      end: { position: [-8.4, 1.08, -0.45], lookAt: [0, 0.88, 0.05], fov: 39, roll: 0 },
    },
    mobile: {
      start: { position: [-7.1, 1.08, 0.8], lookAt: [0, 0.98, 0.2], fov: 42, roll: 0 },
      end: { position: [-7.6, 1.15, -0.35], lookAt: [0, 0.98, 0.05], fov: 43, roll: 0 },
    },
  },
];

interface ShotRuntimeState {
  index: number;
  progress: number;
  dim: number;
}

function CameraController({
  isMobile,
  onFrameChange,
  shotStateRef,
}: {
  isMobile: boolean;
  onFrameChange: (index: number) => void;
  shotStateRef: React.MutableRefObject<ShotRuntimeState>;
}) {
  const { camera, scene, gl } = useThree();
  const frameIndexRef = useRef(0);
  const elapsedRef = useRef(0);
  const activeRef = useRef(false);
  const hasDispatchedReadyRef = useRef(false);
  const hasPassedFirstShotRef = useRef(false);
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
          near: 11.0,
          far: 50.0,
          duration: 3.0,
          ease: EASE.POWER2_OUT,
        });
      }
      activeRef.current = true;
    };

    window.addEventListener(APP_EVENTS.LANDING_COMPLETE, handleLandingComplete);
    return () => window.removeEventListener(APP_EVENTS.LANDING_COMPLETE, handleLandingComplete);
  }, [scene]);

  // Smooth per-frame camera motion with cinematic light-dimming / dip-to-black scene transitions
  useFrame((_, delta) => {
    if (!activeRef.current) return;

    const dt = Math.min(delta, 0.1);
    const currentFrame = CAMERA_FRAMES[frameIndexRef.current];
    elapsedRef.current += dt;

    if (elapsedRef.current >= currentFrame.durationSec) {
      if (!hasDispatchedReadyRef.current) {
        hasDispatchedReadyRef.current = true;
        window.dispatchEvent(new Event(APP_EVENTS.HORSE_SIDEVIEW_READY));
      }
      hasPassedFirstShotRef.current = true;
      frameIndexRef.current = (frameIndexRef.current + 1) % CAMERA_FRAMES.length;
      elapsedRef.current = 0;
      shotStateRef.current.index = frameIndexRef.current;
      shotStateRef.current.progress = 0;
      onFrameChange(frameIndexRef.current);

      const nextCfg = isMobile
        ? CAMERA_FRAMES[frameIndexRef.current].mobile
        : CAMERA_FRAMES[frameIndexRef.current].desktop;
      applyPose(nextCfg.start);
      return;
    }

    const activeFrame = CAMERA_FRAMES[frameIndexRef.current];
    const rawT = Math.min(elapsedRef.current / activeFrame.durationSec, 1);
    shotStateRef.current.index = frameIndexRef.current;
    shotStateRef.current.progress = rawT;

    // Light-dimming & dip-to-black envelope at scene boundaries (0.55s fade out -> black nadir -> 0.65s swell in)
    const fadeOutSec = 0.55;
    const fadeInSec = 0.65;
    const timeRemaining = Math.max(0, activeFrame.durationSec - elapsedRef.current);
    const inFactor = !hasPassedFirstShotRef.current
      ? 1
      : Math.min(1, elapsedRef.current / fadeInSec);
    const outFactor = Math.min(1, timeRemaining / fadeOutSec);
    const smoothIn = inFactor * inFactor * (3 - 2 * inFactor);
    const smoothOut = outFactor * outFactor * (3 - 2 * outFactor);
    const dim = smoothIn * smoothOut;
    shotStateRef.current.dim = dim;
    gl.toneMappingExposure = 0.015 + 0.965 * dim;

    // Smooth sine-in-out ease for orbital zoom-out, smoothstep for linear dollies
    const t = activeFrame.orbit
      ? 0.5 - 0.5 * Math.cos(Math.PI * rawT)
      : rawT * rawT * (3 - 2 * rawT);

    if (!isMobile) {
      const lerpFactor = Math.min(1, dt * 4.5);
      pointerCurrentRef.current.x +=
        (pointerTargetRef.current.x - pointerCurrentRef.current.x) * lerpFactor;
      pointerCurrentRef.current.y +=
        (pointerTargetRef.current.y - pointerCurrentRef.current.y) * lerpFactor;
    }

    const cfg = isMobile ? activeFrame.mobile : activeFrame.desktop;
    const s = cfg.start;
    const e = cfg.end;

    const lx = s.lookAt[0] + (e.lookAt[0] - s.lookAt[0]) * t;
    const ly = s.lookAt[1] + (e.lookAt[1] - s.lookAt[1]) * t;
    const lz = s.lookAt[2] + (e.lookAt[2] - s.lookAt[2]) * t;
    lookVecRef.current.set(lx, ly, lz);

    if (activeFrame.orbit) {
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
}

function HorseModel({ isMobile }: HorseModelProps) {
  const { scene, animations } = useGLTF(GLB_PATH);
  const group = useRef<THREE.Group>(null);
  const { actions } = useAnimations(animations, group);
  const animGroup = useRef<THREE.Group>(null);
  const hoveredRef = useRef(false);
  const spreadProgressRef = useRef(0); // 0 = idle, 0..1 = expanding heatmap spread from clicked hover point
  const targetHitPointRef = useRef(new THREE.Vector3(0, 0.5, 0));
  const noiseUniformsRef = useRef({
    uHover: { value: 0 },
    uTime: { value: 0 },
    uHitPoint: { value: new THREE.Vector3(0, 0.5, 0) },
    uTrailPoint: { value: new THREE.Vector3(0, 0.5, 0) },
    uSpreadOrigin: { value: new THREE.Vector3(0, 0.5, 0) },
    uSpreadProgress: { value: 0 },
  });

  useEffect(() => {
    if (actions && Object.keys(actions).length > 0) {
      const actionName = Object.keys(actions)[0];
      const action = actions[actionName];
      if (action) {
        action.play();
        action.setEffectiveTimeScale(CAMERA_FRAMES[0].walkSpeed);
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

  React.useLayoutEffect(() => {
    const createdMaterials: THREE.Material[] = [];

    const attachCoatShader = (mat: THREE.Material, idx: number, isEyeMat = false) => {
      mat.customProgramCacheKey = () => `horse-studio-3d-v47-${isEyeMat ? 'eye' : idx}`;
      mat.onBeforeCompile = (shader) => {
        shader.uniforms.uHover = noiseUniformsRef.current.uHover;
        shader.uniforms.uTime = noiseUniformsRef.current.uTime;
        shader.uniforms.uHitPoint = noiseUniformsRef.current.uHitPoint;
        shader.uniforms.uTrailPoint = noiseUniformsRef.current.uTrailPoint;
        shader.uniforms.uSpreadOrigin = noiseUniformsRef.current.uSpreadOrigin;
        shader.uniforms.uSpreadProgress = noiseUniformsRef.current.uSpreadProgress;

        shader.vertexShader = shader.vertexShader
          .replace(
            '#include <common>',
            `#include <common>
varying vec3 vHorseWorldPos;
varying vec3 vCoatLocalPos;`
          )
          .replace(
            '#include <project_vertex>',
            `#include <project_vertex>
vHorseWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
vCoatLocalPos = position;`
          );

        shader.fragmentShader = shader.fragmentShader
          .replace(
            '#include <common>',
            `#include <common>
uniform float uHover;
uniform float uTime;
uniform vec3 uHitPoint;
uniform vec3 uTrailPoint;
uniform vec3 uSpreadOrigin;
uniform float uSpreadProgress;
varying vec3 vHorseWorldPos;
varying vec3 vCoatLocalPos;

float heatHash(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.23));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float heatNoise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(heatHash(i + vec3(0.0, 0.0, 0.0)), heatHash(i + vec3(1.0, 0.0, 0.0)), f.x),
        mix(heatHash(i + vec3(0.0, 1.0, 0.0)), heatHash(i + vec3(1.0, 1.0, 0.0)), f.x), f.y),
    mix(mix(heatHash(i + vec3(0.0, 0.0, 1.0)), heatHash(i + vec3(1.0, 0.0, 1.0)), f.x),
        mix(heatHash(i + vec3(0.0, 1.0, 1.0)), heatHash(i + vec3(1.0, 1.0, 1.0)), f.x), f.y),
    f.z
  );
}

float heatFbm(vec3 p) {
  float v = 0.0;
  float a = 0.62;
  for (int i = 0; i < 2; i++) {
    v += a * heatNoise(p);
    p = p * 2.07 + vec3(13.1, 7.7, 5.3);
    a *= 0.42;
  }
  return v;
}

vec3 subduedMonoHeatmap(float t) {
  // Subtle, refined monochrome thermal tones preserving underlying 3D muscle contours
  vec3 c1 = vec3(0.012, 0.012, 0.013);
  vec3 c2 = vec3(0.04, 0.04, 0.042);
  vec3 c3 = vec3(0.092, 0.094, 0.098);
  vec3 c4 = vec3(0.17, 0.173, 0.18);
  vec3 col = mix(c1 * 0.2, c1, smoothstep(0.0, 0.22, t));
  col = mix(col, c2, smoothstep(0.22, 0.52, t));
  col = mix(col, c3, smoothstep(0.52, 0.82, t));
  col = mix(col, c4, smoothstep(0.82, 1.0, t));
  return col;
}

float gaussianHeatPool(vec3 worldPos, vec3 center, float drift, float falloffRate) {
  float d = max(0.0, distance(worldPos, center) + drift);
  return exp(-d * d * falloffRate) * smoothstep(2.2, 0.12, d);
}

float cursorHeatField(vec3 worldPos, vec3 hitPoint, vec3 trailPoint, float time) {
  // Smooth continuous organic drift across anatomy (no half-plane segT cutoff or concentric ring)
  vec3 nPos = worldPos * 1.45 + vec3(0.0, -time * 0.28, time * 0.12);
  float drift = (heatFbm(nPos) - 0.5) * 0.42;

  float core = gaussianHeatPool(worldPos, hitPoint, drift, 0.92);
  float trailSpan = distance(trailPoint, hitPoint);
  float trailAmp = smoothstep(0.04, 0.45, trailSpan);
  if (trailAmp > 0.001) {
    float midWake = gaussianHeatPool(worldPos, mix(hitPoint, trailPoint, 0.5), drift, 1.15) * trailAmp * 0.72;
    float tailWake = gaussianHeatPool(worldPos, trailPoint, drift, 1.45) * trailAmp * 0.45;
    core = max(core, max(midWake, tailWake));
  }
  return clamp(core, 0.0, 1.0);
}

float heatmapSpread(vec3 worldPos, vec3 origin, float progress, float time) {
  if (progress <= 0.001 || progress >= 0.999) return 0.0;
  float easeP = 1.0 - pow(1.0 - progress, 2.3);
  float radius = mix(0.68, 7.8, easeP);

  vec3 warpNoisePos = worldPos * 1.65 + vec3(0.0, -time * 0.55, time * 0.25);
  float f1 = heatFbm(warpNoisePos) - 0.5;
  float f2 = heatFbm(warpNoisePos * 2.1 + vec3(3.7, -time * 0.35, 2.1)) - 0.5;
  float organicWarp = f1 * 0.95 + f2 * 0.48;

  float dist = distance(worldPos, origin);
  float d = max(0.0, dist + organicWarp);

  float frontMask = smoothstep(radius + 0.65, radius - 0.35, d);
  float waveCrest = exp(-pow((d - radius) / 0.58, 2.0));
  float thermalBody = mix(0.58, 0.95, heatFbm(worldPos * 2.8 - vec3(0.0, time * 0.45, 0.0)));
  float spreadEnergy = max(frontMask * thermalBody * 0.78, waveCrest * 0.92);

  float envIn = smoothstep(0.0, 0.05, progress);
  float envOut = 1.0 - smoothstep(0.54, 1.0, progress);
  return clamp(spreadEnergy * envIn * envOut, 0.0, 1.0);
}

float evalHorseHeat(vec3 worldPos, vec3 hitPoint, vec3 trailPoint, float hoverAmt, vec3 spreadOrigin, float spreadProgress, float time) {
  float spreadVal = heatmapSpread(worldPos, spreadOrigin, spreadProgress, time);
  float hoverWeight = spreadProgress <= 0.001
    ? 1.0
    : mix(1.0 - smoothstep(0.0, 0.14, spreadProgress), 1.0, smoothstep(0.76, 1.0, spreadProgress));
  float hoverVal = hoverAmt > 0.001 ? cursorHeatField(worldPos, hitPoint, trailPoint, time) * hoverAmt * hoverWeight : 0.0;
  return max(hoverVal, spreadVal);
}`
          )
          .replace(
            '#include <color_fragment>',
            `#include <color_fragment>
float coatTone = 0.5;
float combinedHeat = 0.0;
${
  isEyeMat
    ? `diffuseColor.rgb = vec3(0.0018, 0.0018, 0.0022);`
    : `float cHideMacro = heatNoise(vCoatLocalPos * 5.2);
float cHideSilk = heatNoise(vec3(vCoatLocalPos.x * 26.0, vCoatLocalPos.y * 22.0, vCoatLocalPos.z * 8.5));
coatTone = cHideMacro * 0.65 + cHideSilk * 0.35;
diffuseColor.rgb = vec3(0.0024, 0.0024, 0.0024) * mix(0.84, 1.2, coatTone);`
}

if (uHover > 0.001 || (uSpreadProgress > 0.001 && uSpreadProgress < 0.999)) {
  combinedHeat = evalHorseHeat(vHorseWorldPos, uHitPoint, uTrailPoint, uHover, uSpreadOrigin, uSpreadProgress, uTime);
  if (combinedHeat > 0.001) {
    vec3 heatCol = subduedMonoHeatmap(combinedHeat);
    diffuseColor.rgb = mix(diffuseColor.rgb, heatCol, clamp(smoothstep(0.0, 0.3, combinedHeat) * 0.48, 0.0, 0.48));
  }
}`
          )
          .replace(
            '#include <roughnessmap_fragment>',
            isEyeMat
              ? `#include <roughnessmap_fragment>
roughnessFactor = 0.38;`
              : `#include <roughnessmap_fragment>
roughnessFactor = clamp(0.54 + (0.5 - coatTone) * 0.12 - combinedHeat * 0.07, 0.44, 0.62);`
          )
          .replace(
            '#include <emissivemap_fragment>',
            `#include <emissivemap_fragment>
${
  isEyeMat
    ? `// Tiny crisp white upper-front catchlight spark to convey life without watery droop
vec3 eyeSparkDir = normalize(vec3(0.24, 0.58, 0.78));
float eyeSpark = smoothstep(0.968, 0.996, dot(normalize(normal), eyeSparkDir));
totalEmissiveRadiance += vec3(0.75) * eyeSpark;`
    : `// Subtle cool-obsidian edge rim sculpting silhouette cleanly against the dark stage
vec3 rimViewDir = normalize(vViewPosition);
float rimNdotV = clamp(abs(dot(normalize(normal), rimViewDir)), 0.0, 1.0);
float edgeRim = pow(1.0 - rimNdotV, 3.4);
float edgeMask = smoothstep(-0.55, 0.5, normalize(normal).y + 0.35);
vec3 edgeCol = vec3(0.13, 0.13, 0.13);
totalEmissiveRadiance += edgeCol * edgeRim * edgeMask * 0.36;`
}

if (combinedHeat > 0.001) {
  vec3 eHeatCol = subduedMonoHeatmap(combinedHeat);
  totalEmissiveRadiance += eHeatCol * pow(combinedHeat, 1.4) * 0.18;
}`
          );
      };
      return mat;
    };

    // A2. Deep Black Obsidian Eye with tiny crisp upper white life spark
    const eyeMaterial = attachCoatShader(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color(0x040405),
        roughness: 0.38,
        metalness: 0.0,
        envMapIntensity: 0,
      }),
      99,
      true
    );
    createdMaterials.push(eyeMaterial);

    // Lightweight MeshStandardMaterial (no heavy PMREM IBL or physical sheen BRDF cost)
    const configureBlackCoatMaterial = (m: THREE.Material) => {
      const coatMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(0x0a0a0c),
        roughness: 0.54,
        metalness: 0.0,
        envMapIntensity: 0,
        side: m.side ?? THREE.DoubleSide,
      });
      attachCoatShader(coatMat, matIdx++, false);
      coatMat.needsUpdate = true;
      createdMaterials.push(coatMat);
      return coatMat;
    };

    let matIdx = 0;
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        const nameLower = mesh.name.toLowerCase();
        const userDataName = mesh.userData?.name ? String(mesh.userData.name).toLowerCase() : '';
        const isEye = nameLower.includes('sphere') || userDataName.includes('sphere') || nameLower.includes('eye');

        if (isEye) {
          while (mesh.children.length > 0) {
            mesh.remove(mesh.children[0]);
          }
          mesh.raycast = () => {};
          mesh.material = eyeMaterial;
        } else {
          // Average split normals across coincident seam vertices (e.g. cheek/jaw & hip loops)
          // without changing vertex count/indices so skeletal skinning stays intact.
          if (!mesh.userData.normalsSmoothed && mesh.geometry) {
            const posAttr = mesh.geometry.getAttribute('position');
            const normAttr = mesh.geometry.getAttribute('normal');
            if (posAttr && normAttr) {
              const accum = new Map<string, [number, number, number]>();
              const keys = new Array<string>(posAttr.count);
              for (let i = 0; i < posAttr.count; i++) {
                const key = `${Math.round(posAttr.getX(i) * 2000)}|${Math.round(posAttr.getY(i) * 2000)}|${Math.round(posAttr.getZ(i) * 2000)}`;
                keys[i] = key;
                const prev = accum.get(key);
                const nx = normAttr.getX(i);
                const ny = normAttr.getY(i);
                const nz = normAttr.getZ(i);
                if (prev) {
                  prev[0] += nx;
                  prev[1] += ny;
                  prev[2] += nz;
                } else {
                  accum.set(key, [nx, ny, nz]);
                }
              }
              for (let i = 0; i < posAttr.count; i++) {
                const sum = accum.get(keys[i]);
                if (sum) {
                  const len = Math.hypot(sum[0], sum[1], sum[2]);
                  if (len > 1e-6) {
                    normAttr.setXYZ(i, sum[0] / len, sum[1] / len, sum[2] / len);
                  }
                }
              }
              normAttr.needsUpdate = true;
            }
            mesh.userData.normalsSmoothed = true;
          }
          if (!mesh.userData.originalMaterial && mesh.material) {
            mesh.userData.originalMaterial = mesh.material;
          }
          const orig = mesh.userData.originalMaterial as THREE.Material | THREE.Material[] | undefined;
          if (Array.isArray(orig)) {
            mesh.material = orig.map(configureBlackCoatMaterial);
          } else if (orig) {
            mesh.material = configureBlackCoatMaterial(orig);
          }
        }
      }
    });

    return () => {
      createdMaterials.forEach((mat) => mat.dispose());
      if (typeof document !== 'undefined') {
        document.body.style.cursor = '';
      }
    };
  }, [scene]);

  useFrame((_, delta) => {
    const uniforms = noiseUniformsRef.current;
    const activeHover = hoveredRef.current || uniforms.uHover.value > 0.0005;
    const activeSpread = spreadProgressRef.current > 0;
    if (!activeHover && !activeSpread) return;

    const clampedDelta = Math.min(delta, 0.1);
    uniforms.uTime.value += clampedDelta;

    if (activeHover) {
      const targetHover = hoveredRef.current ? 1 : 0;
      const hoverRate = hoveredRef.current ? 6.5 : 3.8;
      uniforms.uHover.value += (targetHover - uniforms.uHover.value) * Math.min(1, clampedDelta * hoverRate);
      if (uniforms.uHover.value < 0.0005 && !hoveredRef.current) {
        uniforms.uHover.value = 0;
      }
      uniforms.uHitPoint.value.lerp(targetHitPointRef.current, Math.min(1, clampedDelta * 14));
      uniforms.uTrailPoint.value.lerp(uniforms.uHitPoint.value, Math.min(1, clampedDelta * 3.8));
    }

    if (activeSpread) {
      spreadProgressRef.current += clampedDelta * 0.5;
      if (spreadProgressRef.current >= 1) {
        spreadProgressRef.current = 0;
      }
      uniforms.uSpreadProgress.value = spreadProgressRef.current;
    }
  });

  return (
    <group ref={animGroup}>
      <group
        ref={group}
        position={[0, isMobile ? 0.15 : -0.55, 0]}
        rotation={[0, Math.PI / 2, 0]}
        scale={isMobile ? 2.4 : 3.2}
        onClick={(e) => {
          e.stopPropagation();
          targetHitPointRef.current.copy(e.point);
          noiseUniformsRef.current.uHitPoint.value.copy(e.point);
          noiseUniformsRef.current.uTrailPoint.value.copy(e.point);
          noiseUniformsRef.current.uSpreadOrigin.value.copy(e.point);
          spreadProgressRef.current = 0.001;
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          if (!hoveredRef.current && noiseUniformsRef.current.uHover.value < 0.02) {
            noiseUniformsRef.current.uHitPoint.value.copy(e.point);
            noiseUniformsRef.current.uTrailPoint.value.copy(e.point);
          }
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

interface HorseLightingRigProps {
  shotStateRef?: React.MutableRefObject<ShotRuntimeState>;
  /** World-space torso center of the horse (world axes match horse axes: +Z forward, -X right, +X left). */
  torsoCenter?: [number, number, number];
}

/**
 * Reusable 6-light monochrome studio rig anchored relative to the horse's local axes:
 * forward = +Z, back = -Z, right = -X (profile camera side), left = +X, up = +Y.
 */
function HorseLightingRig({
  shotStateRef,
  torsoCenter = [0, 0.35, 0.15],
}: HorseLightingRigProps) {
  const ambientRef = useRef<THREE.AmbientLight>(null);
  const rimSpotRef = useRef<THREE.SpotLight>(null);
  const keySpotRef = useRef<THREE.SpotLight>(null);
  const catchSpotRef = useRef<THREE.SpotLight>(null);
  const underSpotRef = useRef<THREE.SpotLight>(null);
  const frontFaceUpSpotRef = useRef<THREE.SpotLight>(null);
  const prevDimRef = useRef(-1);

  const torsoTarget = React.useMemo(() => new THREE.Object3D(), []);
  const eyeMuzzleTarget = React.useMemo(() => new THREE.Object3D(), []);
  const underbellyTarget = React.useMemo(() => new THREE.Object3D(), []);
  const frontFaceTarget = React.useMemo(() => new THREE.Object3D(), []);

  useEffect(() => {
    const [tx, ty, tz] = torsoCenter;
    torsoTarget.position.set(tx, ty, tz);
    torsoTarget.updateMatrixWorld();
    if (rimSpotRef.current) rimSpotRef.current.target = torsoTarget;
    if (keySpotRef.current) keySpotRef.current.target = torsoTarget;

    eyeMuzzleTarget.position.set(tx, ty + 1.13, tz + 2.05);
    eyeMuzzleTarget.updateMatrixWorld();
    if (catchSpotRef.current) catchSpotRef.current.target = eyeMuzzleTarget;

    underbellyTarget.position.set(tx, ty - 1.35, tz - 0.15);
    underbellyTarget.updateMatrixWorld();
    if (underSpotRef.current) underSpotRef.current.target = underbellyTarget;

    frontFaceTarget.position.set(tx, ty + 1.15, tz + 1.95);
    frontFaceTarget.updateMatrixWorld();
    if (frontFaceUpSpotRef.current) frontFaceUpSpotRef.current.target = frontFaceTarget;
  }, [torsoCenter, torsoTarget, eyeMuzzleTarget, underbellyTarget, frontFaceTarget]);

  useFrame(() => {
    const dim = shotStateRef ? shotStateRef.current.dim : 1;
    if (Math.abs(dim - prevDimRef.current) < 0.0005) return;
    prevDimRef.current = dim;
    if (ambientRef.current) ambientRef.current.intensity = 0.07 * dim;
    if (rimSpotRef.current) rimSpotRef.current.intensity = 52 * dim;
    if (keySpotRef.current) keySpotRef.current.intensity = 38 * dim;
    if (catchSpotRef.current) catchSpotRef.current.intensity = 5.2 * dim;
    if (underSpotRef.current) underSpotRef.current.intensity = 14 * dim;
    if (frontFaceUpSpotRef.current) frontFaceUpSpotRef.current.intensity = 30 * dim;
  });

  const [cx, cy, cz] = torsoCenter;

  return (
    <>
      <primitive object={torsoTarget} />
      <primitive object={eyeMuzzleTarget} />
      <primitive object={underbellyTarget} />
      <primitive object={frontFaceTarget} />

      {/* 1. Near-zero Ambient Fill for deep dramatic shadows across all 3 scenes */}
      <ambientLight ref={ambientRef} intensity={0.07} color="#ffffff" />

      {/* 2. Primary Rim / Back-Top Light (behind spine, offset to horse's left +X): Monochrome Dark Gray */}
      <spotLight
        ref={rimSpotRef}
        position={[cx + 1.6, cy + 5.25, cz - 4.35]}
        intensity={52}
        color="#737373"
        angle={0.44}
        penumbra={0.5}
        distance={22}
        decay={1.0}
      />

      {/* 3. Side Raking Key Light (horse's front-right -X/+Z ~45° ahead of shoulder, slightly above head): Neutral Monochrome */}
      <spotLight
        ref={keySpotRef}
        position={[cx - 4.8, cy + 2.25, cz + 4.65]}
        intensity={38}
        color="#efefef"
        angle={0.42}
        penumbra={0.6}
        distance={18}
        decay={1.0}
      />

      {/* 4. Eye & Muzzle Catchlight (horse's right -X near eye level, ahead of head): Neutral Monochrome */}
      <spotLight
        ref={catchSpotRef}
        position={[cx - 1.6, cy + 1.4, cz + 2.95]}
        intensity={5.2}
        color="#f5f5f5"
        angle={0.48}
        penumbra={0.8}
        distance={4.2}
        decay={1.5}
      />

      {/* 5. Low Under-Belly / Leg Separation Rim (horse's left +X near floor level): Monochrome Dark Gray */}
      <spotLight
        ref={underSpotRef}
        position={[cx + 3.4, cy - 2.95, cz - 0.15]}
        intensity={14}
        color="#5c5c5c"
        angle={0.72}
        penumbra={0.85}
        distance={10}
        decay={1.2}
      />

      {/* 6. Front Bottom-Up Face SpotLight (3 steps ahead +Z, low below floor level -Y, shining up onto the horse face) */}
      <spotLight
        ref={frontFaceUpSpotRef}
        position={[cx - 1.1, cy - 3.2, cz + 6.0]}
        intensity={30}
        color="#e8e8e8"
        angle={0.36}
        penumbra={0.82}
        distance={16}
        decay={1.0}
      />
    </>
  );
}

function SceneContent({
  isMobile,
  shotStateRef,
}: {
  isMobile: boolean;
  shotStateRef: React.MutableRefObject<ShotRuntimeState>;
}) {
  return (
    <group>
      <color attach="background" args={['#020202']} />
      <HorseLightingRig shotStateRef={shotStateRef} />
      <React.Suspense fallback={null}>
        <HorseModel isMobile={isMobile} />
      </React.Suspense>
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
  const [tabVisible, setTabVisible] = useState(true);
  const shotStateRef = useRef<ShotRuntimeState>({ index: 0, progress: 0, dim: 1 });
  const onFrameChangeRef = useRef(onFrameChange);
  onFrameChangeRef.current = onFrameChange;

  const handleFrameChange = React.useCallback((idx: number) => {
    onFrameChangeRef.current?.(idx);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onVisChange = () => setTabVisible(document.visibilityState === 'visible');
    onVisChange();
    document.addEventListener('visibilitychange', onVisChange);
    return () => document.removeEventListener('visibilitychange', onVisChange);
  }, []);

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
        frameloop={inView && tabVisible ? 'always' : 'never'}
        camera={{ position: [0, 1.5, 5], fov: 50 }}
        dpr={isMobile ? [1, 1.15] : [1, 1.3]}
        gl={{
          alpha: false,
          antialias: !isMobile,
          powerPreference: 'high-performance',
          stencil: false,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 0.98,
        }}
        onCreated={({ scene }) => {
          scene.fog = new THREE.Fog(0x020202, 5.5, 22.0);
        }}
      >
        <CameraController isMobile={isMobile} onFrameChange={handleFrameChange} shotStateRef={shotStateRef} />
        <SceneContent isMobile={isMobile} shotStateRef={shotStateRef} />
      </Canvas>
    </div>
  );
}

useGLTF.preload(GLB_PATH);
