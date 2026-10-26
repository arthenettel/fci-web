"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";
import { particleColors, scatter, shapePoints, type ShapeId } from "./shapes";

const COUNT = 4200;

/** Partículas que forman el símbolo de la carrera activa en el hero. */
export default function ParticleMorph({ shape }: { shape: ShapeId }) {
  const reduced = usePrefersReducedMotion();
  return (
    <Canvas camera={{ position: [0, 0, 12], fov: 42 }} dpr={[1, 1.75]} gl={{ alpha: true, antialias: true }} aria-hidden>
      <Morph shape={shape} reduced={reduced} />
    </Canvas>
  );
}

function Morph({ shape, reduced }: { shape: ShapeId; reduced: boolean }) {
  const points = useRef<THREE.Points>(null);
  const group = useRef<THREE.Group>(null);
  const targets = useMemo(
    () => ({ IDM: shapePoints("IDM", COUNT), ISC: shapePoints("ISC", COUNT), ITCC: shapePoints("ITCC", COUNT) }),
    [],
  );
  const initial = useMemo(() => scatter(COUNT), []);
  const color = useMemo(() => new THREE.Color(particleColors[shape]), [shape]);
  // Ajusta el símbolo al ancho disponible (columna angosta en tablet / laptop pequeña).
  const width = useThree((s) => s.viewport.width);
  const fit = Math.min(1, width / 8.4);

  useFrame((state, dt) => {
    const p = points.current;
    const g = group.current;
    if (!p || !g) return;

    const pos = p.geometry.attributes.position as THREE.BufferAttribute;
    const arr = pos.array as Float32Array;
    const target = targets[shape];
    const k = reduced ? 1 : 1 - Math.exp(-3.4 * dt);
    for (let i = 0; i < arr.length; i++) arr[i] += (target[i] - arr[i]) * k;
    pos.needsUpdate = true;

    (p.material as THREE.PointsMaterial).color.lerp(color, reduced ? 1 : 1 - Math.exp(-4 * dt));

    if (!reduced) {
      // Balanceo suave en vez de giro completo: el símbolo nunca queda de canto.
      const t = state.clock.elapsedTime;
      g.rotation.y = Math.sin(t * 0.5) * 0.45 + state.pointer.x * 0.25;
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -state.pointer.y * 0.2, 3, dt);
    }
  });

  return (
    <group ref={group} scale={fit}>
      <points ref={points}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[initial, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.07} color={particleColors[shape]} transparent opacity={0.95} sizeAttenuation depthWrite={false} />
      </points>
    </group>
  );
}
