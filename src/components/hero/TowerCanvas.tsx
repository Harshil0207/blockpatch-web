'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { BLOCK_HEX } from './boardLayout';

/** Blocks land one after another, hold, then lift and drop again so the scene stays alive. */
const STEP = 0.32;
const DROP = 0.85;
const CYCLE = 6.5;

const BLOCKS: ReadonlyArray<{ x: number; y: number; color: string }> = [
  { x: 0, y: 0, color: BLOCK_HEX.p! },
  { x: 1, y: 0, color: BLOCK_HEX.y! },
  { x: 0.5, y: 1, color: BLOCK_HEX.c! },
  { x: -0.5, y: 1, color: BLOCK_HEX.k! },
  { x: 0, y: 2, color: BLOCK_HEX.g! },
  { x: 1, y: 2, color: BLOCK_HEX.o! },
];

function Tower({ reduced }: { reduced: boolean }) {
  const geometry = useMemo(() => new RoundedBoxGeometry(0.96, 0.96, 0.96, 4, 0.16), []);
  const materials = useMemo(
    () => BLOCKS.map(b => new THREE.MeshPhysicalMaterial({ color: b.color, roughness: 0.26, clearcoat: 0.8, clearcoatRoughness: 0.15 })),
    [],
  );
  const refs = useRef<Array<THREE.Mesh | null>>([]);
  const group = useRef<THREE.Group>(null);

  useEffect(() => {
    return () => {
      geometry.dispose();
      materials.forEach(m => m.dispose());
    };
  }, [geometry, materials]);

  useFrame((state, delta) => {
    if (group.current && !reduced) {
      group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, state.pointer.x * 0.5, 4, delta);
      group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -state.pointer.y * 0.25, 4, delta);
    }
    const t = reduced ? 3.2 : state.clock.getElapsedTime() % CYCLE;
    BLOCKS.forEach((block, index) => {
      const mesh = refs.current[index];
      if (!mesh) return;
      const start = index * STEP;
      const k = THREE.MathUtils.clamp((t - start) / DROP, 0, 1);
      const eased = 1 - Math.pow(1 - k, 3);
      const fall = (1 - eased) * 5;
      mesh.position.set(block.x - 0.5, block.y - 0.6 + fall, 0);
      mesh.visible = t >= start;
    });
  });

  return (
    <group ref={group} position={[0, -0.4, 0]}>
      {BLOCKS.map((block, index) => (
        <mesh
          key={index}
          ref={el => {
            refs.current[index] = el;
          }}
          geometry={geometry}
          material={materials[index]}
          position={[block.x - 0.5, block.y - 0.6, 0]}
        />
      ))}
    </group>
  );
}

/** With reduced motion the canvas renders on demand, so draw one frame after mount. */
function RenderOnce() {
  const invalidate = useThree(state => state.invalidate);
  useEffect(() => {
    invalidate();
  }, [invalidate]);
  return null;
}

/** Stacked blocks that drop into place as the closing section comes into view. Static fallback without WebGL. */
export default function TowerCanvas() {
  const container = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [webgl] = useState(() => {
    const probe = document.createElement('canvas');
    return Boolean(probe.getContext('webgl2') ?? probe.getContext('webgl'));
  });
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const el = container.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)), { threshold: 0.1 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!webgl) return null;

  return (
    <div ref={container} className="absolute inset-0" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        frameloop={reduced ? 'demand' : inView ? 'always' : 'never'}
        camera={{ position: [0, 0.6, 7.5], fov: 36 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[4, 6, 7]} intensity={1.6} />
        <pointLight position={[-4, -2, 4]} intensity={1} color="#ff5cb4" />
        <Tower reduced={reduced} />
        {reduced ? <RenderOnce /> : null}
      </Canvas>
    </div>
  );
}
