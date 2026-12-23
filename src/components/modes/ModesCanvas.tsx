'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { BLOCK_HEX } from '@/components/hero/boardLayout';

interface ModesCanvasProps {
  /** Continuous mode position from 0 to 3, written by the scroll code. Read every frame, never rendered. */
  progress: MutableRefObject<number>;
  /** Gives the scroll code a function that draws one frame. Called with null on unmount. */
  onRedrawReady: (redraw: (() => void) | null) => void;
}

const weightFor = (progress: number, index: number) => THREE.MathUtils.clamp(1 - Math.abs(progress - index), 0, 1);

/** Four objects, one per mode. Each one grows in as its mode comes forward and shrinks away as it leaves. */
function ModeObjects({ progress }: Pick<ModesCanvasProps, 'progress'>) {
  const groups = useRef<Array<THREE.Group | null>>([]);
  const geometries = useMemo(
    () => ({
      block: new RoundedBoxGeometry(1, 1, 1, 4, 0.18),
      sphere: new THREE.SphereGeometry(0.95, 48, 32),
      ring: new THREE.TorusGeometry(1.25, 0.18, 24, 96),
      hand: new RoundedBoxGeometry(0.22, 1.1, 0.22, 3, 0.08),
    }),
    [],
  );
  const materials = useMemo(
    () => ({
      yellow: new THREE.MeshPhysicalMaterial({ color: BLOCK_HEX.y, roughness: 0.25, clearcoat: 0.8, clearcoatRoughness: 0.15 }),
      pink: new THREE.MeshPhysicalMaterial({ color: BLOCK_HEX.k, roughness: 0.25, clearcoat: 0.8, clearcoatRoughness: 0.15 }),
      ink: new THREE.MeshPhysicalMaterial({ color: '#07061a', roughness: 0.35, clearcoat: 0.6 }),
      purple: new THREE.MeshPhysicalMaterial({ color: BLOCK_HEX.p, roughness: 0.22, clearcoat: 0.9, clearcoatRoughness: 0.1 }),
      white: new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.3, clearcoat: 0.8 }),
      red: new THREE.MeshPhysicalMaterial({ color: BLOCK_HEX.r, roughness: 0.25, clearcoat: 0.8 }),
      cyan: new THREE.MeshPhysicalMaterial({ color: BLOCK_HEX.c, roughness: 0.25, clearcoat: 0.8 }),
    }),
    [],
  );

  useEffect(() => {
    const geos = Object.values(geometries);
    const mats = Object.values(materials);
    return () => {
      geos.forEach(g => g.dispose());
      mats.forEach(m => m.dispose());
    };
  }, [geometries, materials]);

  // Drawn only when the scroll position changes (see Redraw), so an idle section costs nothing.
  useFrame(() => {
    const p = progress.current;
    groups.current.forEach((group, index) => {
      if (!group) return;
      const w = weightFor(p, index);
      const eased = THREE.MathUtils.smoothstep(w, 0, 1);
      group.visible = eased > 0.002;
      group.scale.setScalar(Math.max(eased, 0.0001));
      group.rotation.y = (p - index) * 0.5;
    });
  });

  return (
    <>
      {/* 0: Classic. A tower of stacked blocks, one piece short of a clear. */}
      <group ref={el => { groups.current[0] = el; }} position={[0, -0.2, 0]}>
        <mesh geometry={geometries.block} material={materials.pink} position={[-0.55, -1.1, 0]} scale={[1.05, 1.05, 1.05]} />
        <mesh geometry={geometries.block} material={materials.yellow} position={[0.55, -1.1, 0]} scale={[1.05, 1.05, 1.05]} />
        <mesh geometry={geometries.block} material={materials.ink} position={[0, -0.05, 0]} scale={[1.05, 1.05, 1.05]} />
        <mesh geometry={geometries.block} material={materials.pink} position={[1.1, 0.95, 0]} scale={[1.05, 1.05, 1.05]} />
        <mesh geometry={geometries.block} material={materials.yellow} position={[-0.5, 0.95, 0]} scale={[1.05, 1.05, 1.05]} />
      </group>

      {/* 1: Daily. A glossy sun with an orbit ring. */}
      <group ref={el => { groups.current[1] = el; }}>
        <mesh geometry={geometries.sphere} material={materials.white} />
        <mesh geometry={geometries.ring} material={materials.purple} rotation={[1.1, 0.2, 0.3]} />
      </group>

      {/* 2: Timed. A clock face: a ring with a sweeping hand. */}
      <group ref={el => { groups.current[2] = el; }}>
        <mesh geometry={geometries.ring} material={materials.purple} />
        <mesh geometry={geometries.hand} material={materials.red} position={[0, 0.55, 0.1]} />
        <mesh geometry={geometries.hand} material={materials.ink} position={[0.32, -0.12, 0.1]} rotation={[0, 0, -1.2]} scale={[1, 0.7, 1]} />
      </group>

      {/* 3: Custom. A lattice of cubes with some cells left open. */}
      <group ref={el => { groups.current[3] = el; }}>
        {[-1, 0, 1].flatMap(x =>
          [-1, 0, 1].map(y => {
            const open = (x === 0 && y === 0) || (x === 1 && y === -1);
            if (open) return null;
            const mat = (x + y) % 2 === 0 ? materials.pink : materials.cyan;
            return (
              <mesh key={`${x}-${y}`} geometry={geometries.block} material={mat} position={[x * 1.1, y * 1.1, (x * y) * 0.2]} scale={0.46} />
            );
          }),
        )}
      </group>
    </>
  );
}

/** Hands R3F's invalidate to the scroll code, and draws the first frame. */
function Redraw({ onReady }: { onReady: ModesCanvasProps['onRedrawReady'] }) {
  const invalidate = useThree(state => state.invalidate);
  useEffect(() => {
    onReady(() => invalidate());
    invalidate();
    return () => onReady(null);
  }, [invalidate, onReady]);
  return null;
}

/**
 * One shared canvas for all four modes. It renders only while the modes section is on screen
 * and reads the scroll position from a ref, so scrolling never causes React re-renders.
 */
export default function ModesCanvas({ progress, onRedrawReady }: ModesCanvasProps) {
  // Loaded in the browser only; without WebGL the panels still read as full colour sections.
  const [webgl] = useState(() => {
    const probe = document.createElement('canvas');
    return Boolean(probe.getContext('webgl2') ?? probe.getContext('webgl'));
  });

  if (!webgl) return null;

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        frameloop="demand"
        camera={{ position: [0, 0, 8.5], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[4, 6, 7]} intensity={1.6} />
        <pointLight position={[-5, -3, 4]} intensity={1} color="#ffffff" />
        <Redraw onReady={onRedrawReady} />
        <ModeObjects progress={progress} />
      </Canvas>
    </div>
  );
}
