'use client';

import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Sphere } from '@react-three/drei';
import * as THREE from 'three';

/* ─── Skill orbs data ─── */
const ORBS = [
  { label: 'PyTorch',    icon: '🔥', color: '#ee4c2c', x:  5.5, y:  1.4, z: -1.0, speed: 0.38 },
  { label: 'React',      icon: '⚛️',  color: '#61dafb', x: -5.8, y:  1.2, z: -0.8, speed: 0.42 },
  { label: 'Node.js',    icon: '🟢', color: '#3c873a', x:  4.8, y: -1.6, z:  0.5, speed: 0.35 },
  { label: 'TypeScript', icon: '🔷', color: '#3178c6', x: -5.0, y: -1.4, z:  0.8, speed: 0.45 },
  { label: 'CUDA',       icon: '⚡', color: '#76b900', x:  0.5, y:  2.4, z: -1.2, speed: 0.28 },
  { label: 'Python',     icon: '🐍', color: '#ffd43b', x: -0.8, y: -2.6, z: -0.6, speed: 0.33 },
  { label: 'FFmpeg',     icon: '🎬', color: '#007808', x:  3.0, y:  2.2, z:  1.0, speed: 0.50 },
  { label: 'Next.js',    icon: '▲',  color: '#ffffff', x: -3.2, y: -2.0, z:  0.4, speed: 0.40 },
];

/* ─── Single orb ─── */
function Orb({
  label, icon, color, x, y, z, speed,
}: (typeof ORBS)[0]) {
  const meshRef  = useRef<THREE.Mesh>(null!);
  const [hovered, setHovered] = useState(false);

  /* Float in a small Lissajous figure around its anchor */
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed;
    meshRef.current.position.x = x + Math.sin(t * 1.3) * 0.25;
    meshRef.current.position.y = y + Math.cos(t * 0.9) * 0.18;
    meshRef.current.position.z = z + Math.sin(t * 0.7) * 0.12;
    meshRef.current.rotation.y += 0.008;

    /* Scale toward hover target */
    const targetScale = hovered ? 1.5 : 1.0;
    meshRef.current.scale.setScalar(
      THREE.MathUtils.lerp(meshRef.current.scale.x, targetScale, 0.12),
    );
  });

  return (
    <mesh
      ref={meshRef}
      position={[x, y, z]}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      {/* Glowing sphere */}
      <sphereGeometry args={[0.18, 24, 24]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={hovered ? 3.5 : 1.8}
        roughness={0.1}
        metalness={0.6}
        transparent
        opacity={0.9}
      />

      {/* Label (always faces camera via Html) */}
      <Html
        center
        distanceFactor={6}
        style={{ pointerEvents: 'none', userSelect: 'none' }}
        occlude={false}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 3,
            opacity: hovered ? 1 : 0.7,
            transition: 'opacity 0.2s, transform 0.2s',
            transform: hovered ? 'translateY(-28px) scale(1.1)' : 'translateY(-24px)',
          }}
        >
          <span style={{ fontSize: 18 }}>{icon}</span>
          <span
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: '#fff',
              background: 'rgba(0,0,0,0.55)',
              backdropFilter: 'blur(6px)',
              padding: '2px 7px',
              borderRadius: 999,
              whiteSpace: 'nowrap',
              border: `1px solid ${color}44`,
            }}
          >
            {label}
          </span>
        </div>
      </Html>
    </mesh>
  );
}

/* ─── Connection lines between orbs (subtle) ─── */
function OrbLines() {
  const linesRef = useRef<THREE.LineSegments>(null!);

  const { geometry } = (() => {
    const pts: number[] = [];
    // Connect a subset of orb pairs
    const pairs = [[0, 4], [1, 5], [2, 6], [3, 7], [0, 2], [1, 3]];
    pairs.forEach(([a, b]) => {
      pts.push(ORBS[a].x, ORBS[a].y, ORBS[a].z);
      pts.push(ORBS[b].x, ORBS[b].y, ORBS[b].z);
    });
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    return { geometry };
  })();

  useFrame(({ clock }) => {
    if (linesRef.current) {
      (linesRef.current.material as THREE.LineBasicMaterial).opacity =
        0.06 + Math.sin(clock.elapsedTime * 0.5) * 0.03;
    }
  });

  return (
    <lineSegments ref={linesRef} geometry={geometry}>
      <lineBasicMaterial
        color="#7c3aed"
        transparent
        opacity={0.08}
        linewidth={1}
      />
    </lineSegments>
  );
}

export default function FloatingOrbs() {
  return (
    <group>
      {ORBS.map((orb) => (
        <Orb key={orb.label} {...orb} />
      ))}
      <OrbLines />
    </group>
  );
}
