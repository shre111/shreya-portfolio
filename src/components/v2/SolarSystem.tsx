'use client';

import { useRef, useState, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Html, Stars, Trail } from '@react-three/drei';
import * as THREE from 'three';

/* ─── Planet data ─── */
export interface PlanetData {
  name:        string;
  skill:       number;   // 0–100
  color:       string;
  glowColor:   string;
  orbitRadius: number;
  speed:       number;   // radians/s
  size:        number;
  phase:       number;   // initial angle offset
  inclination: number;   // orbit tilt (radians)
  category:    string;
  description: string;
  hasRing?:    boolean;
}

export const PLANETS: PlanetData[] = [
  {
    name: 'React',       skill: 92, color: '#61dafb', glowColor: '#61dafb',
    orbitRadius: 2.8,  speed: 0.75, size: 0.30, phase: 0.5,  inclination: 0.08,
    category: 'Frontend',  description: 'Component architecture, hooks, context, performance optimisation',
  },
  {
    name: 'Python',      skill: 88, color: '#ffd43b', glowColor: '#f59e0b',
    orbitRadius: 3.9,  speed: 0.52, size: 0.26, phase: 2.1,  inclination: 0.12,
    category: 'AI / Backend', description: 'ML scripts, FastAPI, data processing, model training',
  },
  {
    name: 'PyTorch',     skill: 90, color: '#ee4c2c', glowColor: '#ef4444',
    orbitRadius: 5.0,  speed: 0.40, size: 0.32, phase: 0.9,  inclination: 0.06,
    category: 'AI / ML',  description: 'Diffusion models, voice cloning, custom CUDA kernels, fp16', hasRing: true,
  },
  {
    name: 'TypeScript',  skill: 88, color: '#3178c6', glowColor: '#60a5fa',
    orbitRadius: 6.1,  speed: 0.31, size: 0.24, phase: 4.2,  inclination: 0.18,
    category: 'Frontend', description: 'Strict mode, generics, mapped types, large-scale codebases',
  },
  {
    name: 'Node.js',     skill: 90, color: '#68a063', glowColor: '#4ade80',
    orbitRadius: 7.2,  speed: 0.25, size: 0.28, phase: 1.7,  inclination: 0.09,
    category: 'Backend',  description: 'Express, REST APIs, job queues, file streaming with multer',
  },
  {
    name: 'Next.js',     skill: 87, color: '#e2e8f0', glowColor: '#e2e8f0',
    orbitRadius: 8.3,  speed: 0.19, size: 0.26, phase: 3.5,  inclination: 0.14,
    category: 'Frontend', description: 'App Router, Server Components, SSG/ISR, Vercel deployment',
  },
  {
    name: 'CUDA',        skill: 78, color: '#76b900', glowColor: '#a3e635',
    orbitRadius: 9.4,  speed: 0.15, size: 0.21, phase: 5.8,  inclination: 0.22,
    category: 'GPU / Infra', description: 'GPU memory optimisation, mixed precision, parallel inference',
  },
  {
    name: 'FFmpeg',      skill: 82, color: '#007808', glowColor: '#4ade80',
    orbitRadius: 10.5, speed: 0.11, size: 0.19, phase: 2.7,  inclination: 0.05,
    category: 'Media',    description: 'Video normalisation, libx264/aac, filter graphs, pipe streams',
  },
];

/* ─── The Sun ─── */
function Sun() {
  const outerRef = useRef<THREE.Mesh>(null!);
  useFrame(({ clock }) => {
    outerRef.current.rotation.y  = clock.elapsedTime * 0.12;
    outerRef.current.rotation.z  = Math.sin(clock.elapsedTime * 0.3) * 0.05;
  });

  return (
    <group>
      {/* Core */}
      <mesh>
        <sphereGeometry args={[0.9, 48, 48]} />
        <meshStandardMaterial
          color="#fff7ed"
          emissive="#f97316"
          emissiveIntensity={2.5}
          roughness={0.2}
          metalness={0}
        />
      </mesh>

      {/* Corona pulse */}
      <mesh ref={outerRef}>
        <sphereGeometry args={[1.15, 24, 24]} />
        <meshStandardMaterial
          color="#fbbf24"
          emissive="#f97316"
          emissiveIntensity={0.8}
          transparent
          opacity={0.22}
          roughness={1}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Light source */}
      <pointLight color="#fde68a" intensity={8} distance={28} castShadow={false} />
    </group>
  );
}

/* ─── Orbit ring ─── */
function OrbitRing({
  radius, inclination, active,
}: {
  radius: number; inclination: number; active: boolean;
}) {
  const lineObj = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 128; i++) {
      const angle = (i / 128) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius));
    }
    const geom = new THREE.BufferGeometry().setFromPoints(pts);
    const mat  = new THREE.LineBasicMaterial({ transparent: true });
    return new THREE.Line(geom, mat);
  }, [radius]);

  /* Update colour reactively */
  useMemo(() => {
    const mat = lineObj.material as THREE.LineBasicMaterial;
    mat.color.set(active ? '#a78bfa' : '#334155');
    mat.opacity = active ? 0.55 : 0.18;
  }, [lineObj, active]);

  return (
    <primitive
      object={lineObj}
      rotation={[inclination, 0, 0]}
    />
  );
}

/* ─── Single Planet ─── */
function Planet({
  data,
  onSelect,
  selected,
}: {
  data: PlanetData;
  onSelect: (d: PlanetData | null) => void;
  selected: boolean;
}) {
  const groupRef  = useRef<THREE.Group>(null!);
  const meshRef   = useRef<THREE.Mesh>(null!);
  const [hovered, setHovered] = useState(false);

  /* Orbit motion */
  useFrame(({ clock }) => {
    const t    = clock.elapsedTime;
    const slow = selected || hovered ? 0.12 : 1;
    const angle = t * data.speed * slow + data.phase;
    groupRef.current.position.x = Math.cos(angle) * data.orbitRadius;
    groupRef.current.position.z = Math.sin(angle) * data.orbitRadius;
    groupRef.current.position.y =
      Math.sin(angle * 0.6) * data.orbitRadius * Math.sin(data.inclination) * 0.4;
    meshRef.current.rotation.y += 0.012;

    /* Scale: hover → bigger, selected → biggest.
       0.09 lerp factor = smooth elastic feel without stickiness */
    const targetScale = selected ? 1.75 : hovered ? 1.3 : 1;
    const s = meshRef.current.scale.x;
    meshRef.current.scale.setScalar(THREE.MathUtils.lerp(s, targetScale, 0.09));
  });

  const isActive = hovered || selected;

  return (
    <group rotation={[data.inclination, 0, 0]}>
      <group ref={groupRef}>
        {/* Planet mesh */}
        <mesh
          ref={meshRef}
          onPointerEnter={(e) => { e.stopPropagation(); setHovered(true); }}
          onPointerLeave={() => setHovered(false)}
          onClick={(e) => { e.stopPropagation(); onSelect(selected ? null : data); }}
        >
          <sphereGeometry args={[data.size, 32, 32]} />
          <meshStandardMaterial
            color={data.color}
            emissive={data.glowColor}
            emissiveIntensity={isActive ? 3 : 1.2}
            roughness={0.35}
            metalness={0.4}
          />
        </mesh>

        {/* Atmosphere glow */}
        <mesh scale={1.35}>
          <sphereGeometry args={[data.size, 16, 16]} />
          <meshStandardMaterial
            color={data.glowColor}
            emissive={data.glowColor}
            emissiveIntensity={0.4}
            transparent
            opacity={isActive ? 0.18 : 0.07}
            side={THREE.BackSide}
            depthWrite={false}
          />
        </mesh>

        {/* Optional ring (e.g. PyTorch) */}
        {data.hasRing && (
          <mesh rotation={[Math.PI / 2.5, 0, 0]}>
            <torusGeometry args={[data.size * 1.7, data.size * 0.08, 4, 48]} />
            <meshStandardMaterial
              color={data.color}
              emissive={data.glowColor}
              emissiveIntensity={0.8}
              transparent
              opacity={0.55}
            />
          </mesh>
        )}

        {/* Hover label */}
        {(hovered || selected) && (
          <Html center distanceFactor={8} style={{ pointerEvents: 'none' }} zIndexRange={[10, 20]}>
            <div
              style={{
                background: 'rgba(3,2,10,0.88)',
                backdropFilter: 'blur(12px)',
                border: `1px solid ${data.color}55`,
                borderRadius: 10,
                padding: '8px 14px',
                whiteSpace: 'nowrap',
                transform: 'translateY(-44px)',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 800, color: data.color }}>{data.name}</div>
              <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 2 }}>{data.category}</div>
              {/* Skill bar */}
              <div style={{ marginTop: 5, background: '#1e293b', borderRadius: 999, height: 4, width: 80 }}>
                <div style={{
                  width: `${data.skill}%`, height: '100%', borderRadius: 999,
                  background: `linear-gradient(90deg, ${data.color}88, ${data.color})`,
                  transition: 'width 0.6s ease',
                }} />
              </div>
              <div style={{ fontSize: 10, color: '#64748b', marginTop: 3 }}>{data.skill}% proficiency</div>
            </div>
          </Html>
        )}
      </group>
    </group>
  );
}

/* ─── Asteroid belt (decorative) ─── */
function AsteroidBelt() {
  const meshRef = useRef<THREE.InstancedMesh>(null!);
  const COUNT   = 280;
  const dummy   = useMemo(() => new THREE.Object3D(), []);

  useMemo(() => {
    if (!meshRef.current) return;
    for (let i = 0; i < COUNT; i++) {
      const angle = (i / COUNT) * Math.PI * 2 + Math.random() * 0.12;
      const r     = 11.5 + (Math.random() - 0.5) * 1.4;
      const y     = (Math.random() - 0.5) * 0.35;
      dummy.position.set(Math.cos(angle) * r, y, Math.sin(angle) * r);
      dummy.scale.setScalar(0.015 + Math.random() * 0.04);
      dummy.rotation.set(Math.random(), Math.random(), Math.random());
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = clock.elapsedTime * 0.018;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, COUNT]}>
      <dodecahedronGeometry args={[1, 0]} />
      <meshStandardMaterial color="#334155" roughness={0.9} metalness={0.2} />
    </instancedMesh>
  );
}

/* ─── Full solar system scene ─── */
export default function SolarSystem({
  onPlanetSelect,
  selectedPlanet,
}: {
  onPlanetSelect: (d: PlanetData | null) => void;
  selectedPlanet: PlanetData | null;
}) {
  return (
    <group>
      {/* Stars background */}
      <Stars radius={120} depth={60} count={4000} factor={3} saturation={0.2} fade speed={0.3} />

      {/* Ambient */}
      <ambientLight intensity={0.1} />

      {/* Sun */}
      <Sun />

      {/* Orbit paths */}
      {PLANETS.map((p) => (
        <OrbitRing
          key={p.name + '-ring'}
          radius={p.orbitRadius}
          inclination={p.inclination}
          active={selectedPlanet?.name === p.name}
        />
      ))}

      {/* Planets */}
      {PLANETS.map((p) => (
        <Planet
          key={p.name}
          data={p}
          onSelect={onPlanetSelect}
          selected={selectedPlanet?.name === p.name}
        />
      ))}

      {/* Asteroid belt */}
      <AsteroidBelt />
    </group>
  );
}
