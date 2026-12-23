'use client';

import { Float } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { BLOCK_HEX, BOARD_ROWS, GAP_COLUMNS, LAST_ROW, PIECE_KEY } from './boardLayout';
import { BoardFallback } from './BoardFallback';

/* Timeline in seconds. One loop: the piece flies in, the row clears, the row regrows. */
const CYCLE = 7.2;
const FLY_END = 1.6;
const CLEAR_START = 2.3;
const CLEAR_STEP = 0.05;
const CLEAR_LEN = 0.55;
const REGROW_START = 5.2;
const REGROW_STEP = 0.03;
const REGROW_LEN = 0.6;
const END_FADE_START = CYCLE - 0.45;
/** Frame shown with reduced motion: the piece has landed, before the clear. */
const STATIC_TIME = 1.9;
const FLY_FROM_Z = 4.2;

const N = BOARD_ROWS.length;

const cellPosition = (r: number, c: number): [number, number] => [(c - (N - 1) / 2), ((N - 1) / 2 - r)];

const ease = (t: number, a: number, b: number) => THREE.MathUtils.smoothstep(t, a, b);

/** Floating blocks around the board: fixed positions, so the composition is the same on every visit. */
const FLOATERS: ReadonlyArray<{ pos: [number, number, number]; scale: number; color: string; speed: number }> = [
  // In front of the board frame at the edges, inside the camera view (half width about 5.8 at depth 0.5).
  { pos: [-5.2, 3.0, 0.5], scale: 0.55, color: 'pink', speed: 1.2 },
  { pos: [5.2, 2.5, 0.5], scale: 0.45, color: 'yellow', speed: 1.5 },
  { pos: [-5.2, -2.6, 0.2], scale: 0.65, color: 'purple', speed: 1.1 },
  { pos: [5.2, -2.4, 0.2], scale: 0.5, color: 'cyan', speed: 1.4 },
  // Behind the frame, above it and below it, so they never cover the grid.
  { pos: [-3.4, 4.0, -1.0], scale: 0.35, color: 'green', speed: 1.7 },
  { pos: [3.4, 4.0, -1.0], scale: 0.4, color: 'orange', speed: 1.3 },
  { pos: [0.6, -5.0, 0.4], scale: 0.4, color: 'blue', speed: 1.6 },
];

/** How far each floating block drifts against the pointer. Deeper blocks move less. */
const PARALLAX_DEPTH = [1.0, 0.7, 1.3, 0.9, 0.5, 0.6, 0.8] as const;

const HEX_TO_COLOR: Record<string, string> = {
  pink: BLOCK_HEX.k!,
  yellow: BLOCK_HEX.y!,
  purple: BLOCK_HEX.p!,
  cyan: BLOCK_HEX.c!,
  green: BLOCK_HEX.g!,
  orange: BLOCK_HEX.o!,
  blue: BLOCK_HEX.b!,
};

function useSharedAssets() {
  const geometry = useMemo(() => new RoundedBoxGeometry(0.9, 0.9, 0.55, 4, 0.14), []);
  const plateGeometry = useMemo(() => new RoundedBoxGeometry(0.94, 0.94, 0.12, 3, 0.1), []);
  const frameGeometry = useMemo(() => new RoundedBoxGeometry(8.9, 8.9, 0.5, 6, 0.35), []);
  const materials = useMemo(() => {
    const map: Record<string, THREE.MeshPhysicalMaterial> = {};
    for (const [key, hex] of Object.entries(BLOCK_HEX)) {
      map[key] = new THREE.MeshPhysicalMaterial({ color: hex, roughness: 0.28, metalness: 0.02, clearcoat: 0.7, clearcoatRoughness: 0.2 });
    }
    return map;
  }, []);
  const plateMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: '#1a1750', roughness: 0.85 }), []);
  const frameMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#151240', roughness: 0.6, clearcoat: 0.4 }), []);
  const haloMaterial = useMemo(
    () => new THREE.MeshBasicMaterial({ color: '#9b5cff', transparent: true, opacity: 0.55 }),
    [],
  );

  useEffect(() => {
    return () => {
      geometry.dispose();
      plateGeometry.dispose();
      frameGeometry.dispose();
      plateMaterial.dispose();
      frameMaterial.dispose();
      haloMaterial.dispose();
      Object.values(materials).forEach(material => material.dispose());
    };
  }, [geometry, plateGeometry, frameGeometry, plateMaterial, frameMaterial, haloMaterial, materials]);

  return { geometry, plateGeometry, frameGeometry, materials, plateMaterial, frameMaterial, haloMaterial };
}

function BoardScene({ reduced }: { reduced: boolean }) {
  const { geometry, plateGeometry, frameGeometry, materials, plateMaterial, frameMaterial, haloMaterial } = useSharedAssets();
  const haloGeometry = useMemo(() => new THREE.TorusGeometry(4.5, 0.04, 12, 160), []);
  const floaterRefs = useRef<Array<THREE.Group | null>>([]);
  useEffect(() => () => haloGeometry.dispose(), [haloGeometry]);
  const group = useRef<THREE.Group>(null);
  const halo = useRef<THREE.Mesh>(null);
  const piece = useRef<THREE.Group>(null);
  const lastRowMeshes = useRef<Array<THREE.Mesh | null>>([]);

  const plates = useMemo(() => {
    const out: Array<{ key: string; x: number; y: number }> = [];
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        const [x, y] = cellPosition(r, c);
        out.push({ key: `plate-${r}-${c}`, x, y });
      }
    }
    return out;
  }, []);

  const settledCells = useMemo(() => {
    const out: Array<{ key: string; x: number; y: number; material: THREE.Material }> = [];
    BOARD_ROWS.forEach((row, r) => {
      if (r === LAST_ROW) return;
      row.split('').forEach((cell, c) => {
        if (cell === '.') return;
        const [x, y] = cellPosition(r, c);
        out.push({ key: `cell-${r}-${c}`, x, y, material: materials[cell] as THREE.Material });
      });
    });
    return out;
  }, [materials]);

  const lastRowCells = useMemo(
    () =>
      BOARD_ROWS[LAST_ROW]!.split('').map((cell, c) => {
        const isGap = GAP_COLUMNS.includes(c);
        const key = isGap ? PIECE_KEY : cell;
        const [x, y] = cellPosition(LAST_ROW, c);
        return { key: `last-${c}`, x, y, isGap, material: materials[key] as THREE.Material };
      }),
    [materials],
  );

  useFrame((state, delta) => {
    const g = group.current;
    if (g && !reduced) {
      // Pointer tilt: the board leans toward the cursor and settles when it stops.
      const tiltX = -0.2 - state.pointer.y * 0.16;
      const tiltY = state.pointer.x * 0.36;
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, tiltX, 4, delta);
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, tiltY, 4, delta);
    }
    if (halo.current && !reduced) halo.current.rotation.z += delta * 0.12;

    // Depth parallax: each floating block leans toward the pointer by its own amount.
    if (!reduced) {
      floaterRefs.current.forEach((floater, i) => {
        const base = FLOATERS[i];
        const depth = PARALLAX_DEPTH[i] ?? 1;
        if (!floater || !base) return;
        floater.position.x = THREE.MathUtils.damp(floater.position.x, base.pos[0] + state.pointer.x * 0.45 * depth, 3, delta);
        floater.position.y = THREE.MathUtils.damp(floater.position.y, base.pos[1] + state.pointer.y * 0.35 * depth, 3, delta);
      });
    }

    const t = reduced ? STATIC_TIME : state.clock.getElapsedTime() % CYCLE;

    const p = piece.current;
    if (p) {
      const k = 1 - Math.pow(1 - Math.min(t / FLY_END, 1), 3);
      p.visible = t < FLY_END;
      p.position.z = THREE.MathUtils.lerp(FLY_FROM_Z, 0, k);
      p.scale.setScalar(THREE.MathUtils.lerp(1.2, 1, k));
    }

    lastRowMeshes.current.forEach((mesh, c) => {
      if (!mesh) return;
      const isGap = GAP_COLUMNS.includes(c);
      let scale: number;
      if (t < CLEAR_START) {
        scale = isGap ? ease(t, FLY_END, FLY_END + 0.3) : 1;
      } else if (t < REGROW_START) {
        const start = CLEAR_START + c * CLEAR_STEP;
        scale = 1 - ease(t, start, start + CLEAR_LEN);
      } else {
        const start = REGROW_START + c * REGROW_STEP;
        scale = ease(t, start, start + REGROW_LEN);
      }
      // Gap cells fade out before the loop wraps, so the restart does not pop.
      if (isGap && t > END_FADE_START) scale *= 1 - ease(t, END_FADE_START, CYCLE);
      mesh.scale.setScalar(Math.max(scale, 0.0001));
    });
  });

  return (
    <group>
      <mesh ref={halo} geometry={haloGeometry} material={haloMaterial} position={[0, 0, -1.6]} rotation={[0.2, 0, 0]} />
      <group ref={group} rotation={reduced ? [-0.2, 0, 0] : [0, 0, 0]}>
        <mesh geometry={frameGeometry} material={frameMaterial} position={[0, 0, -0.55]} />
        {plates.map(plate => (
          <mesh key={plate.key} geometry={plateGeometry} material={plateMaterial} position={[plate.x, plate.y, -0.2]} />
        ))}
        {settledCells.map(cell => (
          <mesh key={cell.key} geometry={geometry} material={cell.material} position={[cell.x, cell.y, 0]} />
        ))}
        {lastRowCells.map((cell, c) => (
          <mesh
            key={cell.key}
            ref={element => {
              lastRowMeshes.current[c] = element;
            }}
            geometry={geometry}
            material={cell.material}
            position={[cell.x, cell.y, 0]}
            scale={cell.isGap ? 0 : 1}
          />
        ))}
        <group ref={piece}>
          {GAP_COLUMNS.map(c => {
            const [x, y] = cellPosition(LAST_ROW, c);
            return <mesh key={`piece-${c}`} geometry={geometry} material={materials[PIECE_KEY] as THREE.Material} position={[x, y, 0]} />;
          })}
        </group>
      </group>
      {FLOATERS.map((f, i) => (
        <group key={i} ref={element => { floaterRefs.current[i] = element; }} position={f.pos}>
          <Float speed={reduced ? 0 : f.speed} rotationIntensity={reduced ? 0 : 0.8} floatIntensity={reduced ? 0 : 1.1} floatingRange={[-0.2, 0.2]}>
            <mesh geometry={geometry} scale={f.scale}>
              <meshPhysicalMaterial color={HEX_TO_COLOR[f.color]} roughness={0.3} clearcoat={0.8} clearcoatRoughness={0.15} />
            </mesh>
          </Float>
        </group>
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

function probeWebgl(): boolean {
  const probe = document.createElement('canvas');
  return Boolean(probe.getContext('webgl2') ?? probe.getContext('webgl'));
}

/**
 * The hero board in WebGL, surrounded by floating blocks and a halo ring. It only renders
 * while on screen, follows the pointer with a slight tilt, and falls back to the static
 * board when WebGL is missing or motion is reduced.
 */
export default function BoardCanvas() {
  const container = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  // This component only mounts in the browser (see HeroBoard), so window is available here.
  const [webgl] = useState(probeWebgl);
  const [reduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const el = container.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)), {
      threshold: 0.05,
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const frameloop = reduced ? 'demand' : inView ? 'always' : 'never';

  return (
    <div ref={container} className="relative aspect-square w-full max-w-[600px]">
      {webgl === true ? (
        <Canvas
          dpr={[1, 1.75]}
          frameloop={frameloop}
          camera={{ position: [0, 0, 19], fov: 35 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          aria-label="Animated Blockpatch board: a blue piece completes the bottom row and the row clears"
          role="img"
        >
          <ambientLight intensity={0.55} />
          <directionalLight position={[5, 7, 9]} intensity={1.6} />
          {/* Key light from above, rim lights in the block colours for depth on the edges. */}
          <spotLight position={[0, 9, 7]} angle={0.5} penumbra={1} intensity={60} color="#fff4e0" />
          <pointLight position={[-6, -3, 4]} intensity={1.2} color="#3d8bff" />
          <pointLight position={[6, 4, 3]} intensity={1} color="#ff5cb4" />
          <pointLight position={[0, -6, 2]} intensity={0.6} color="#ffd23f" />
          <BoardScene reduced={reduced} />
          {reduced ? <RenderOnce /> : null}
        </Canvas>
      ) : (
        <BoardFallback className="absolute inset-0 max-w-none" />
      )}
    </div>
  );
}
