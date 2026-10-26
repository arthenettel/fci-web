"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { seeded } from "@/lib/random";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";
import { particleColors, scatter, shapePoints, share, type Scores, type ShapeId } from "./shapes";

const COUNT = 3600;
const IDS: ShapeId[] = ["IDM", "ISC", "ITCC"];
const CENTERS: Record<ShapeId, [number, number]> = { IDM: [-2.7, -1.2], ISC: [2.7, -1.2], ITCC: [0, 2.1] };


/**
 * Tres nubes de partículas (una por carrera) que crecen con cada respuesta.
 * Con `result`, todas convergen en el símbolo de la carrera recomendada.
 */
export default function AffinityScene({ scores, result }: { scores: Scores; result: ShapeId | null }) {
  const reduced = usePrefersReducedMotion();
  return (
    <Canvas camera={{ position: [0, 0, 12], fov: 45 }} dpr={[1, 1.75]} gl={{ alpha: true, antialias: true }}>
      <Clouds scores={scores} result={result} reduced={reduced} />
    </Canvas>
  );
}


function Clouds({ scores, result, reduced }: { scores: Scores; result: ShapeId | null; reduced: boolean }) {
  const points = useRef<THREE.Points>(null);
  const group = useRef<THREE.Group>(null);
  const width = useThree((s) => s.viewport.width);
  const fit = Math.min(1, width / 9.5);

  // Dirección y profundidad fijas por partícula: la nube se "infla" sin perder su forma.
  const seeds = useMemo(() => {
    const r = seeded(9);
    const dir = new Float32Array(COUNT * 3);
    const depth = new Float32Array(COUNT);
    for (let i = 0; i < COUNT; i++) {
      const u = r() * 2 - 1;
      const th = r() * Math.PI * 2;
      const s = Math.sqrt(1 - u * u);
      dir.set([s * Math.cos(th), u, s * Math.sin(th)], i * 3);
      depth[i] = Math.cbrt(r());
    }
    return { dir, depth };
  }, []);
  const shapes = useMemo(
    () => ({ IDM: shapePoints("IDM", COUNT), ISC: shapePoints("ISC", COUNT), ITCC: shapePoints("ITCC", COUNT) }),
    [],
  );
  const initial = useMemo(() => scatter(COUNT, 20), []);
  const colors = useMemo(() => {
    const c = new Float32Array(COUNT * 3);
    const tmp = new THREE.Color();
    for (let i = 0; i < COUNT; i++) {
      tmp.set(particleColors[IDS[i % 3]]);
      c.set([tmp.r, tmp.g, tmp.b], i * 3);
    }
    return c;
  }, []);
  const palette = useMemo(() => Object.fromEntries(IDS.map((k) => [k, new THREE.Color(particleColors[k])])) as Record<ShapeId, THREE.Color>, []);
  const shares = share(scores);

  useFrame((state, dt) => {
    const p = points.current;
    const g = group.current;
    if (!p || !g) return;
    const pos = p.geometry.attributes.position as THREE.BufferAttribute;
    const col = p.geometry.attributes.color as THREE.BufferAttribute;
    const arr = pos.array as Float32Array;
    const carr = col.array as Float32Array;
    const t = state.clock.elapsedTime;
    const k = reduced ? 1 : 1 - Math.exp(-3 * dt);
    const shape = result ? shapes[result] : null;
    const win = result ? palette[result] : null;

    for (let i = 0; i < COUNT; i++) {
      const id = IDS[i % 3];
      let tx: number, ty: number, tz: number;
      if (shape) {
        tx = shape[i * 3];
        ty = shape[i * 3 + 1];
        tz = shape[i * 3 + 2];
      } else {
        const [cx, cy] = CENTERS[id];
        const rad = (0.45 + 2.3 * shares[id]) * seeds.depth[i];
        const a = reduced ? 0 : t * (0.25 + (i % 3) * 0.08);
        const dx = seeds.dir[i * 3];
        const dz = seeds.dir[i * 3 + 2];
        tx = cx + (dx * Math.cos(a) - dz * Math.sin(a)) * rad;
        ty = cy + seeds.dir[i * 3 + 1] * rad;
        tz = (dx * Math.sin(a) + dz * Math.cos(a)) * rad;
      }
      arr[i * 3] += (tx - arr[i * 3]) * k;
      arr[i * 3 + 1] += (ty - arr[i * 3 + 1]) * k;
      arr[i * 3 + 2] += (tz - arr[i * 3 + 2]) * k;

      const c = win ?? palette[id];
      carr[i * 3] += (c.r - carr[i * 3]) * k;
      carr[i * 3 + 1] += (c.g - carr[i * 3 + 1]) * k;
      carr[i * 3 + 2] += (c.b - carr[i * 3 + 2]) * k;
    }
    pos.needsUpdate = true;
    col.needsUpdate = true;

    if (!reduced) {
      g.rotation.y = result ? Math.sin(t * 0.5) * 0.4 : THREE.MathUtils.damp(g.rotation.y, state.pointer.x * 0.25, 3, dt);
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -state.pointer.y * 0.15, 3, dt);
    }
  });

  return (
    <group ref={group} scale={fit}>
      <points ref={points}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[initial, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.07} vertexColors transparent opacity={0.95} sizeAttenuation depthWrite={false} />
      </points>
    </group>
  );
}
