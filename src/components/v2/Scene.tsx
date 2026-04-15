'use client';

import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, OrbitControls, Environment } from '@react-three/drei';
import { EffectComposer, Bloom, ChromaticAberration } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import * as THREE from 'three';
import ParticleField from './ParticleField';
import FloatingOrbs  from './FloatingOrbs';

/* ─── Slowly drifting ambient light ─── */
function AnimatedLights() {
  const light1 = useRef<THREE.PointLight>(null!);
  const light2 = useRef<THREE.PointLight>(null!);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    light1.current.position.set(
      Math.sin(t * 0.3) * 6,
      Math.cos(t * 0.2) * 3,
      2,
    );
    light2.current.position.set(
      Math.cos(t * 0.25) * 6,
      Math.sin(t * 0.35) * 3,
      -2,
    );
  });

  return (
    <>
      <pointLight ref={light1} color="#7c3aed" intensity={4} distance={14} />
      <pointLight ref={light2} color="#06b6d4" intensity={4} distance={14} />
      <ambientLight intensity={0.15} />
    </>
  );
}

/* ─── Subtle grid plane ─── */
function GridPlane() {
  return (
    <gridHelper
      args={[40, 40, '#1a0a3e', '#1a0a3e']}
      position={[0, -3, 0]}
      rotation={[0, 0, 0]}
    />
  );
}

/* ─── The full 3-D scene ─── */
export default function Scene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 55 }}
      gl={{ antialias: true, alpha: false }}
      style={{ width: '100%', height: '100%', cursor: 'none' }}
      dpr={[1, 1.5]}
    >
      {/* ── Background ── */}
      <color attach="background" args={['#03020a']} />

      {/* ── Starfield ── */}
      <Stars
        radius={80}
        depth={50}
        count={5000}
        factor={3}
        saturation={0.3}
        fade
        speed={0.4}
      />

      {/* ── Lights ── */}
      <AnimatedLights />

      {/* ── 3-D content ── */}
      <Suspense fallback={null}>
        <ParticleField />
        <FloatingOrbs />
      </Suspense>

      {/* ── Subtle grid on the floor ── */}
      <GridPlane />

      {/* ── Camera controls: auto-rotate gently, drag to override ── */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.22}
        maxPolarAngle={Math.PI / 2.1}
        minPolarAngle={Math.PI / 3}
        dampingFactor={0.12}   /* smoother drag deceleration */
        enableDamping
      />

      {/* ── Post-processing ── */}
      <EffectComposer>
        {/* Bloom: makes emissive materials glow */}
        <Bloom
          intensity={1.4}
          luminanceThreshold={0.2}
          luminanceSmoothing={0.8}
          mipmapBlur
        />
        {/* Subtle chromatic aberration for sci-fi feel */}
        <ChromaticAberration
          blendFunction={BlendFunction.NORMAL}
          offset={new THREE.Vector2(0.0008, 0.0008)}
          radialModulation={false}
          modulationOffset={0}
        />
      </EffectComposer>
    </Canvas>
  );
}
