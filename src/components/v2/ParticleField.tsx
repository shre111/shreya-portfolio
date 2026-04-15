'use client';

import { useRef, useEffect, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

/* ─── Config ─── */
const PARTICLE_SPACING = 4;      // sample every N pixels on the canvas
const CANVAS_W         = 900;
const CANVAS_H         = 220;
const WORLD_W          = 14;     // world-space width the text spans
const WORLD_H          = 3.4;    // world-space height
const MOUSE_RADIUS     = 1.8;    // force-field radius — tighter, less "sticky"
const MOUSE_STRENGTH   = 0.22;   // softer push so particles feel weightless
const SPRING_K         = 0.062;  // stiffer spring = snappier return
const DAMPING          = 0.88;   // higher = smoother glide, less oscillation
const INTRO_DURATION   = 2.4;    // slightly faster fly-in

/* ─── Sample text pixels from an offscreen canvas ─── */
function sampleTextPositions(text1: string, text2: string): Float32Array {
  const canvas = document.createElement('canvas');
  canvas.width  = CANVAS_W;
  canvas.height = CANVAS_H;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
  ctx.fillStyle = '#ffffff';

  // Line 1: large name
  ctx.font = `900 ${Math.round(CANVAS_H * 0.55)}px Arial, sans-serif`;
  ctx.textAlign    = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(text1, CANVAS_W / 2, CANVAS_H * 0.58);

  // Line 2: surname — slightly smaller + different colour (both white for sampling)
  ctx.font = `700 ${Math.round(CANVAS_H * 0.3)}px Arial, sans-serif`;
  ctx.fillText(text2, CANVAS_W / 2, CANVAS_H * 0.95);

  const data = ctx.getImageData(0, 0, CANVAS_W, CANVAS_H).data;
  const out: number[] = [];

  for (let y = 0; y < CANVAS_H; y += PARTICLE_SPACING) {
    for (let x = 0; x < CANVAS_W; x += PARTICLE_SPACING) {
      if (data[(y * CANVAS_W + x) * 4 + 3] > 80) {
        // Map canvas px → world space
        out.push(
          (x / CANVAS_W - 0.5) * WORLD_W,
          -(y / CANVAS_H - 0.5) * WORLD_H,
          (Math.random() - 0.5) * 0.3,   // slight z jitter for depth
        );
      }
    }
  }

  return new Float32Array(out);
}

/* ─── Assign a gradient colour per particle based on x position ─── */
function buildColors(targets: Float32Array): Float32Array {
  const n      = targets.length / 3;
  const colors = new Float32Array(n * 3);

  // Colour stops: violet → cyan → pink
  const stops = [
    { pos: -0.5, r: 0.486, g: 0.227, b: 0.929 }, // #7c3aed
    { pos:  0.0, r: 0.024, g: 0.714, b: 0.831 }, // #06b6d4
    { pos:  0.5, r: 0.925, g: 0.282, b: 0.600 }, // #ec4899
  ];

  for (let i = 0; i < n; i++) {
    const xNorm = targets[i * 3] / (WORLD_W / 2); // –1 to 1
    const t     = (xNorm + 1) / 2;                // 0 to 1

    // Linear interpolate between stops
    let r = 0, g = 0, b = 0;
    for (let s = 0; s < stops.length - 1; s++) {
      const a0 = (stops[s].pos + 0.5);
      const a1 = (stops[s + 1].pos + 0.5);
      if (t >= a0 && t <= a1) {
        const f = (t - a0) / (a1 - a0);
        r = stops[s].r + (stops[s + 1].r - stops[s].r) * f;
        g = stops[s].g + (stops[s + 1].g - stops[s].g) * f;
        b = stops[s].b + (stops[s + 1].b - stops[s].b) * f;
      }
    }
    colors[i * 3]     = r;
    colors[i * 3 + 1] = g;
    colors[i * 3 + 2] = b;
  }
  return colors;
}

/* ─── Main component ─── */
export default function ParticleField() {
  const pointsRef  = useRef<THREE.Points>(null!);
  const startTime  = useRef<number | null>(null);
  const mouse3D    = useRef(new THREE.Vector3(999, 999, 0)); // far off screen
  const { camera, raycaster } = useThree();

  /* Sample once on mount (client-only DOM canvas) */
  const { targets, origins, velocities, colors, count } = useMemo(() => {
    const targets    = sampleTextPositions('SHREYA', 'DANTANI');
    const count      = targets.length / 3;
    const colors     = buildColors(targets);

    /* Each particle starts at a random point in a large sphere */
    const origins    = new Float32Array(targets.length);
    const velocities = new Float32Array(targets.length); // zero
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi   = Math.acos(2 * Math.random() - 1);
      const r     = 10 + Math.random() * 8;
      origins[i * 3]     = r * Math.sin(phi) * Math.cos(theta);
      origins[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      origins[i * 3 + 2] = r * Math.cos(phi);
    }
    return { targets, origins, velocities, colors, count };
  }, []);

  /* Initialise geometry positions to origin (random sphere) */
  useEffect(() => {
    if (!pointsRef.current) return;
    const geo = pointsRef.current.geometry;
    geo.setAttribute('position', new THREE.BufferAttribute(origins.slice(), 3));
    geo.setAttribute('color',    new THREE.BufferAttribute(colors, 3));
    startTime.current = performance.now() / 1000;
  }, [origins, colors]);

  /* Track mouse in world space (plane z=0) */
  const plane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), []);

  useFrame(({ mouse }) => {
    if (!pointsRef.current) return;

    /* Project mouse ray onto z=0 plane */
    raycaster.setFromCamera(mouse, camera);
    raycaster.ray.intersectPlane(plane, mouse3D.current);

    const now      = performance.now() / 1000;
    const elapsed  = startTime.current !== null ? now - startTime.current : 0;
    const progress = Math.min(elapsed / INTRO_DURATION, 1); // 0→1 fly-in

    const geo       = pointsRef.current.geometry;
    const positions = geo.attributes.position.array as Float32Array;
    const mx = mouse3D.current.x;
    const my = mouse3D.current.y;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      /* ── Staggered intro: blend each particle from origin → target ── */
      // Each particle has a personal delay 0..0.6 s
      const delay    = (i / count) * 0.6;
      const localT   = Math.max(0, Math.min((elapsed - delay) / (INTRO_DURATION * 0.7), 1));
      // Ease out cubic
      const eased    = 1 - Math.pow(1 - localT, 3);

      const tx = origins[i3]     + (targets[i3]     - origins[i3])     * eased;
      const ty = origins[i3 + 1] + (targets[i3 + 1] - origins[i3 + 1]) * eased;
      const tz = origins[i3 + 2] + (targets[i3 + 2] - origins[i3 + 2]) * eased;

      if (progress < 1) {
        /* During intro: just lerp to interpolated position */
        positions[i3]     = tx;
        positions[i3 + 1] = ty;
        positions[i3 + 2] = tz;
      } else {
        /* After intro: spring physics + mouse repulsion */
        const dx   = positions[i3]     - mx;
        const dy   = positions[i3 + 1] - my;
        const dist = Math.sqrt(dx * dx + dy * dy);

        /* Mouse force field */
        if (dist < MOUSE_RADIUS && dist > 0.001) {
          const force = ((MOUSE_RADIUS - dist) / MOUSE_RADIUS) * MOUSE_STRENGTH;
          velocities[i3]     += (dx / dist) * force;
          velocities[i3 + 1] += (dy / dist) * force;
        }

        /* Spring back to target */
        velocities[i3]     += (targets[i3]     - positions[i3])     * SPRING_K;
        velocities[i3 + 1] += (targets[i3 + 1] - positions[i3 + 1]) * SPRING_K;
        velocities[i3 + 2] += (targets[i3 + 2] - positions[i3 + 2]) * SPRING_K;

        /* Damping */
        velocities[i3]     *= DAMPING;
        velocities[i3 + 1] *= DAMPING;
        velocities[i3 + 2] *= DAMPING;

        /* Integrate */
        positions[i3]     += velocities[i3];
        positions[i3 + 1] += velocities[i3 + 1];
        positions[i3 + 2] += velocities[i3 + 2];
      }
    }

    geo.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry />
      <pointsMaterial
        size={0.055}
        vertexColors
        sizeAttenuation
        transparent
        opacity={0.95}
        depthWrite={false}
      />
    </points>
  );
}
