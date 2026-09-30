'use client';

import { useRef, useEffect } from 'react';
import { gsap } from '@/lib/gsap';
import { APP_EVENTS } from '@/lib/events';

/*
 * Portal breakthrough effect:
 *
 *  ┌───────────────────────────────────┐
 *  │ Heavy frosted glass (full screen) │  ← initial state
 *  │                                   │
 *  │      ╔═══════════════╗            │
 *  │      ║  horse clears ║            │  ← portal grows from center
 *  │      ║  glass here   ║            │     as horse moves forward
 *  │      ╚═══════════════╝            │
 *  │                                   │
 *  │  crack lines radiate outward ──►  │  ← glass fracture from impact
 *  └───────────────────────────────────┘
 *
 *  The horse body parts that extend BEYOND the portal ellipse remain
 *  blurred by the frost — creating the "piercing through glass" illusion.
 */

// ─── Glass fracture crack lines ─────────────────────────────────────────────
// Coordinates in SVG viewBox 0 0 100 100.
// x1/y1 = start at portal rim; x2/y2 = tip into frosted glass area.
// Portal rim (when fully open, ~rx≈24, ry≈36 SVG units from center 50,50):
//   top=(50,14), btm=(50,86), left=(26,50), right=(74,50)
const CRACKS: { x1: number; y1: number; x2: number; y2: number; w: number }[] = [
  // top
  { x1: 50,  y1: 14,  x2: 49,  y2:  1,  w: 0.50 },
  // top-right
  { x1: 65,  y1: 21,  x2: 79,  y2:  3,  w: 0.40 },
  { x1: 68,  y1: 27,  x2: 86,  y2: 12,  w: 0.28 },
  // right
  { x1: 74,  y1: 44,  x2: 98,  y2: 38,  w: 0.48 },
  { x1: 73,  y1: 57,  x2: 97,  y2: 64,  w: 0.38 },
  // bottom-right
  { x1: 63,  y1: 79,  x2: 72,  y2: 97,  w: 0.44 },
  { x1: 57,  y1: 82,  x2: 60,  y2: 99,  w: 0.26 },
  // bottom
  { x1: 50,  y1: 86,  x2: 50,  y2: 99,  w: 0.50 },
  // bottom-left
  { x1: 37,  y1: 80,  x2: 28,  y2: 98,  w: 0.44 },
  { x1: 43,  y1: 82,  x2: 40,  y2: 99,  w: 0.26 },
  // left
  { x1: 26,  y1: 57,  x2:  2,  y2: 64,  w: 0.48 },
  { x1: 27,  y1: 44,  x2:  2,  y2: 37,  w: 0.38 },
  // top-left
  { x1: 35,  y1: 21,  x2: 21,  y2:  3,  w: 0.40 },
  { x1: 32,  y1: 27,  x2: 14,  y2: 12,  w: 0.28 },
];

export default function GlassmorphicOverlay() {
  // Plain JS object for GSAP — avoids CSS-var unit-tween quirks
  const tweenObj   = useRef({ p: 0 });
  const frostRef   = useRef<HTMLDivElement>(null);
  const rimRef     = useRef<HTMLDivElement>(null);
  const cracksRef  = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const frost   = frostRef.current;
    const rim     = rimRef.current;
    const cracksEl = cracksRef.current;
    if (!frost || !rim || !cracksEl) return;

    // ── Initial state: portal fully closed, cracks invisible ──
    frost.style.setProperty('--px', '0px');
    frost.style.setProperty('--py', '0px');
    rim.style.setProperty('--px', '0px');
    rim.style.setProperty('--py', '0px');
    gsap.set(cracksEl, { opacity: 0 });

    const handleLandingComplete = () => {
      // ── Portal "breach" — ellipse grows as horse pushes through ──────────
      // Timed to match the horse's forward animation (3s, power3.out).
      // The portal is slightly smaller than the horse's apparent size,
      // so extremities (head, legs) remain in the frost = "piercing" effect.
      gsap.to(tweenObj.current, {
        p: 1,
        duration: 3.4,
        delay: 0.7,               // fire just as horse starts moving
        ease: 'power3.inOut',
        onUpdate() {
          const p  = tweenObj.current.p;
          // rx: horizontal radius (vmax). Horse is wide, so wider portal.
          const rx = `${p * 26}vmax`;
          // ry: vertical radius. Slightly smaller = head/hooves pierce glass.
          const ry = `${p * 22}vmax`;
          frost.style.setProperty('--px', rx);
          frost.style.setProperty('--py', ry);
          rim.style.setProperty('--px', rx);
          rim.style.setProperty('--py', ry);
        },
      });

      // ── Crack lines: emerge from the impact point ─────────────────────────
      gsap.to(cracksEl, {
        opacity: 1,
        duration: 0.6,
        delay: 1.0,             // cracks appear as portal begins to form
        ease: 'power3.out',
      });
    };

    window.addEventListener(APP_EVENTS.LANDING_COMPLETE, handleLandingComplete);
    return () => {
      window.removeEventListener(APP_EVENTS.LANDING_COMPLETE, handleLandingComplete);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full"
      style={{ zIndex: 4 }}
    >
      {/*
       * ─── LAYER 1: PRIMARY FROST + PORTAL MASK ───────────────────────────
       *
       * backdrop-filter blurs the 3D canvas behind this div.
       * The mask-image punches a growing elliptical "portal" hole in the
       * center — where the horse is visible clearly.
       *
       * mask semantics: transparent = hide this div = see-through (clear glass)
       *                  black      = show this div = frosted glass
       *
       * --px / --py CSS vars are driven by GSAP onUpdate above.
       *
       * The mask gradient:
       *   0 → 50% of ellipse radius : fully transparent (clear portal center)
       *   50→ 68%                   : soft transition (glass "dissolving")
       *   68→ 85%                   : heavy frost
       *   85→100%                   : full opaque glass
       *
       * Because the portal ellipse is smaller than the horse silhouette,
       * the horse's head/neck/back/legs extend into the frosted zone and
       * appear blurred — the "body parts piercing through" illusion.
       */}
      <div
        ref={frostRef}
        className="absolute inset-0 w-full h-full"
        style={{
          backdropFilter:       'blur(24px) saturate(135%) brightness(1.06)',
          WebkitBackdropFilter: 'blur(24px) saturate(135%) brightness(1.06)',
          background: 'rgba(247, 245, 240, 0.50)',
          maskImage: `radial-gradient(
            ellipse var(--px, 0px) var(--py, 0px) at 50% 50%,
            transparent  0%,
            transparent 50%,
            rgba(0,0,0,0.28) 68%,
            rgba(0,0,0,0.88) 82%,
            black        93%
          )`,
          WebkitMaskImage: `radial-gradient(
            ellipse var(--px, 0px) var(--py, 0px) at 50% 50%,
            transparent  0%,
            transparent 50%,
            rgba(0,0,0,0.28) 68%,
            rgba(0,0,0,0.88) 82%,
            black        93%
          )`,
        }}
      />

      {/*
       * ─── LAYER 2: PORTAL RIM GLOW ────────────────────────────────────────
       *
       * A bright luminous ring exactly at the portal boundary —
       * simulates the light-bending/refraction where the horse pierces the glass.
       * Uses the same --px / --py vars as the frost mask for perfect alignment.
       */}
      <div
        ref={rimRef}
        className="absolute inset-0 w-full h-full"
        style={{
          background: `radial-gradient(
            ellipse var(--px, 0px) var(--py, 0px) at 50% 50%,
            transparent   0%,
            transparent  50%,
            rgba(255,255,255,0.80) 58%,
            rgba(255,255,255,0.30) 66%,
            rgba(200,220,255,0.08) 74%,
            transparent  82%
          )`,
        }}
      />

      {/*
       * ─── LAYER 3: PERMANENT EDGE FROST ───────────────────────────────────
       *
       * Independent of the portal — always frosted at corners and edges.
       * Creates a "glass frame" feeling even after the horse is fully revealed.
       */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          background: `
            radial-gradient(ellipse 38% 32% at   0%   0%, rgba(247,245,240,0.88) 0%, transparent 100%),
            radial-gradient(ellipse 38% 32% at 100%   0%, rgba(247,245,240,0.88) 0%, transparent 100%),
            radial-gradient(ellipse 38% 32% at   0% 100%, rgba(247,245,240,0.88) 0%, transparent 100%),
            radial-gradient(ellipse 38% 32% at 100% 100%, rgba(247,245,240,0.88) 0%, transparent 100%),
            radial-gradient(ellipse 62%  6% at  50%   0%, rgba(247,245,240,0.55) 0%, transparent 100%),
            radial-gradient(ellipse 62%  6% at  50% 100%, rgba(247,245,240,0.55) 0%, transparent 100%),
            radial-gradient(ellipse  6% 62% at   0%  50%, rgba(247,245,240,0.55) 0%, transparent 100%),
            radial-gradient(ellipse  6% 62% at 100%  50%, rgba(247,245,240,0.55) 0%, transparent 100%)
          `,
        }}
      />

      {/*
       * ─── LAYER 4: GLASS FRACTURE CRACKS ──────────────────────────────────
       *
       * SVG crack lines radiating from the portal edge outward into the frost.
       * They appear with a short delay after the portal starts opening —
       * like the glass shattering from the impact of the horse's body.
       *
       * Each crack has a gradient: bright at the portal rim, fading to transparent
       * at the tip.
       */}
      <svg
        ref={cracksRef}
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ opacity: 0 }}
      >
        <defs>
          <filter id="crack-glow">
            <feGaussianBlur stdDeviation="0.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {CRACKS.map((c, i) => (
            <linearGradient
              key={i}
              id={`cg-${i}`}
              gradientUnits="userSpaceOnUse"
              x1={c.x1} y1={c.y1}
              x2={c.x2} y2={c.y2}
            >
              <stop offset="0%"   stopColor="white" stopOpacity="0.80" />
              <stop offset="45%"  stopColor="white" stopOpacity="0.30" />
              <stop offset="100%" stopColor="white" stopOpacity="0"    />
            </linearGradient>
          ))}
        </defs>

        {CRACKS.map((c, i) => (
          <line
            key={i}
            x1={c.x1} y1={c.y1}
            x2={c.x2} y2={c.y2}
            stroke={`url(#cg-${i})`}
            strokeWidth={c.w}
            strokeLinecap="round"
            filter="url(#crack-glow)"
          />
        ))}
      </svg>

      {/*
       * ─── LAYER 5: SCREEN-EDGE GLASS RIM HIGHLIGHT ────────────────────────
       *
       * A soft bright ring at the very perimeter of the screen —
       * simulates light catching the glass thickness at the bezel edge.
       * Always visible; gives the "we're looking through a thick glass panel" feel.
       */}
      <svg
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="screen-rim" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="white" stopOpacity="0"    />
            <stop offset="77%"  stopColor="white" stopOpacity="0"    />
            <stop offset="86%"  stopColor="white" stopOpacity="0.48" />
            <stop offset="92%"  stopColor="white" stopOpacity="0.18" />
            <stop offset="97%"  stopColor="white" stopOpacity="0.05" />
            <stop offset="100%" stopColor="white" stopOpacity="0"    />
          </radialGradient>
          <filter id="rim-softener">
            <feGaussianBlur stdDeviation="5" />
          </filter>
        </defs>
        <ellipse
          cx="50%" cy="50%"
          rx="49.5%" ry="49.5%"
          fill="none"
          stroke="url(#screen-rim)"
          strokeWidth="100"
          filter="url(#rim-softener)"
        />
      </svg>
    </div>
  );
}
