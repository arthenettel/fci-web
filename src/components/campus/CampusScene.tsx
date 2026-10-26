"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { Edges, Html, Line, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { Line2, OrbitControls as OrbitControlsImpl } from "three-stdlib";
import {
  FLOOR_D,
  FLOOR_GAP,
  FLOOR_W,
  STAIRS,
  floors,
  kindStyle,
  roomBox,
  rooms,
  type Room,
  type Route,
} from "@/data/building";
import type { RoomStatus } from "@/data/schedule";
import type { Vec3 } from "@/data/tour";

export type CampusSceneProps = {
  activeFloor: number | null;
  selectedId: string | null;
  hoveredId: string | null;
  matches: Set<string> | null;
  /** Estado por sala cuando la vista de disponibilidad está activa. */
  availability: Map<string, RoomStatus> | null;
  route: Route | null;
  /** Encuadre de cámara de la visita guiada; mientras exista, la cámara vuela hacia él. */
  focus: { camera: Vec3; target: Vec3 } | null;
  onSelect: (id: string | null) => void;
  onHover: (id: string | null) => void;
};

const STATUS_COLOR = { libre: "#22a45d", ocupado: "#e8423f", cerrado: "#9aa8c0" } as const;

/**
 * Croquis 3D interactivo. Con un piso activo, las plantas superiores se
 * elevan y desvanecen para dejar ver el interior; las inferiores se atenúan.
 */
export default function CampusScene(props: CampusSceneProps) {
  return (
    <Canvas camera={{ position: [20, 17, 20], fov: 35 }} dpr={[1, 2]} onPointerMissed={() => props.onSelect(null)}>
      <color attach="background" args={["#eaf3fb"]} />
      <fog attach="fog" args={["#eaf3fb", 34, 64]} />
      <ambientLight intensity={0.9} />
      <directionalLight position={[10, 20, 8]} intensity={1.1} />
      <gridHelper args={[40, 40, "#bcd3ea", "#d6e6f4"]} position={[0, -0.12, 0]} />
      {floors.map((f) => (
        <FloorGroup key={f.level} level={f.level} {...props} />
      ))}
      <StairCore activeFloor={props.activeFloor} />
      {props.route && <RoutePath key={props.selectedId} route={props.route} />}
      <CameraRig activeFloor={props.activeFloor} focus={props.focus} />
    </Canvas>
  );
}

const setCursor = (c: string) => {
  document.body.style.cursor = c;
};

function CameraRig({ activeFloor, focus }: { activeFloor: number | null; focus: CampusSceneProps["focus"] }) {
  const controls = useRef<OrbitControlsImpl>(null);
  const targetY = activeFloor === null ? (floors.length * FLOOR_GAP) / 2 - 0.5 : activeFloor * FLOOR_GAP + 0.4;
  const goal = useMemo(
    () => (focus ? { cam: new THREE.Vector3(...focus.camera), target: new THREE.Vector3(...focus.target) } : null),
    [focus],
  );
  useFrame((state, dt) => {
    const c = controls.current;
    if (!c) return;
    if (goal) {
      // Vuelo suave hacia la parada de la visita.
      const k = 1 - Math.exp(-1.8 * dt);
      state.camera.position.lerp(goal.cam, k);
      c.target.lerp(goal.target, k);
    } else {
      c.target.y = THREE.MathUtils.damp(c.target.y, targetY, 4, dt);
    }
    c.update();
  });
  return (
    <OrbitControls
      ref={controls}
      makeDefault
      enabled={!focus}
      enablePan={false}
      minDistance={10}
      maxDistance={38}
      maxPolarAngle={Math.PI / 2.15}
      target={[0, 2, 0]}
    />
  );
}

/** Cubo de escaleras que atraviesa los pisos visibles. */
function StairCore({ activeFloor }: { activeFloor: number | null }) {
  const top = activeFloor === null ? floors.length : activeFloor + 1;
  const h = top * FLOOR_GAP;
  return (
    <group position={[STAIRS.x, 0, STAIRS.z]}>
      <mesh position={[0, h / 2 - 0.05, 0]}>
        <boxGeometry args={[0.9, h, 1.0]} />
        <meshStandardMaterial color="#0a1d5e" transparent opacity={0.12} depthWrite={false} />
        <Edges color="#0a1d5e" />
      </mesh>
      {Array.from({ length: top }, (_, f) => (
        <Line
          key={f}
          points={[
            [-0.4, f * FLOOR_GAP + 0.05, 0.45],
            [0.4, f * FLOOR_GAP + FLOOR_GAP - 0.1, 0.45],
          ]}
          color="#0a1d5e"
          lineWidth={1.5}
          transparent
          opacity={0.5}
        />
      ))}
    </group>
  );
}

/** Ruta animada: trazo con guiones que fluyen y un punto guía que recorre el camino. */
function RoutePath({ route }: { route: Route }) {
  const line = useRef<Line2>(null);
  const guide = useRef<THREE.Mesh>(null);
  const curve = useMemo(() => {
    const path = new THREE.CurvePath<THREE.Vector3>();
    for (let i = 1; i < route.points.length; i++) {
      path.add(new THREE.LineCurve3(new THREE.Vector3(...route.points[i - 1]), new THREE.Vector3(...route.points[i])));
    }
    return path;
  }, [route]);
  const start = route.points[0];
  const end = route.points[route.points.length - 1];

  useFrame((state, dt) => {
    if (line.current) line.current.material.dashOffset -= dt * 1.2;
    if (guide.current) {
      const t = (state.clock.elapsedTime * 0.22) % 1;
      guide.current.position.copy(curve.getPointAt(t));
    }
  });

  return (
    // Las losas y salas son semitransparentes; la ruta va en la misma fase con orden mayor para quedar encima.
    <group>
      <Line points={route.points} color="#0a1d5e" lineWidth={9} transparent opacity={0.25} depthTest={false} renderOrder={20} />
      <Line
        ref={line}
        points={route.points}
        color="#1c95d8"
        lineWidth={5}
        dashed
        dashSize={0.35}
        gapSize={0.2}
        transparent
        depthTest={false}
        renderOrder={21}
      />
      <mesh ref={guide} renderOrder={22}>
        <sphereGeometry args={[0.18, 24, 24]} />
        <meshBasicMaterial color="#f4c20d" transparent depthTest={false} />
      </mesh>
      <Html position={start} center distanceFactor={14} style={{ pointerEvents: "none" }}>
        <span className="whitespace-nowrap rounded-full bg-white px-3 py-1 text-sm font-bold text-ink shadow-lg ring-2 ring-idm">
          Estás aquí
        </span>
      </Html>
      <mesh position={end} renderOrder={22}>
        <cylinderGeometry args={[0.36, 0.36, 0.04, 32]} />
        <meshBasicMaterial color="#1c95d8" transparent opacity={0.8} depthTest={false} />
      </mesh>
    </group>
  );
}

function FloorGroup({
  level,
  activeFloor,
  selectedId,
  hoveredId,
  matches,
  availability,
  onSelect,
  onHover,
}: CampusSceneProps & { level: number }) {
  const group = useRef<THREE.Group>(null);
  const floorRooms = useMemo(() => rooms.filter((r) => r.floor === level), [level]);

  const above = activeFloor !== null && level > activeFloor;
  const dimmed = activeFloor !== null && level < activeFloor;
  const fade = above ? 0 : dimmed ? 0.25 : 1;

  // Interpolamos posición y opacidad para que el cambio de piso se entienda.
  const fadeRef = useRef(fade);
  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    g.position.y = THREE.MathUtils.damp(g.position.y, above ? 6 : 0, 5, dt);
    fadeRef.current = THREE.MathUtils.damp(fadeRef.current, fade, 6, dt);
    g.visible = fadeRef.current > 0.02;
    g.traverse((o) => {
      const m = (o as THREE.Mesh).material as THREE.Material & { userData: { base?: number } };
      if (m && "opacity" in m && m.userData.base !== undefined) m.opacity = m.userData.base * fadeRef.current;
    });
  });

  const interactive = !above && !dimmed;

  return (
    <group ref={group}>
      <mesh position={[0, level * FLOOR_GAP - 0.05, 0]}>
        <boxGeometry args={[FLOOR_W, 0.1, FLOOR_D]} />
        <meshStandardMaterial color="#ffffff" transparent opacity={0.95} userData={{ base: 0.95 }} />
        <Edges color="#b9c9de" />
      </mesh>
      {floorRooms.map((r) => {
        const status = availability?.get(r.id);
        return (
          <RoomMesh
            key={r.id}
            room={r}
            interactive={interactive}
            selected={selectedId === r.id}
            hovered={hoveredId === r.id}
            muted={(matches !== null && !matches.has(r.id)) || (availability !== null && !status)}
            statusColor={status ? STATUS_COLOR[status.state] : null}
            pulse={status?.state === "ocupado"}
            onSelect={onSelect}
            onHover={onHover}
          />
        );
      })}
    </group>
  );
}

function RoomMesh({
  room,
  interactive,
  selected,
  hovered,
  muted,
  statusColor,
  pulse,
  onSelect,
  onHover,
}: {
  room: Room;
  interactive: boolean;
  selected: boolean;
  hovered: boolean;
  muted: boolean;
  statusColor: string | null;
  pulse: boolean;
  onSelect: (id: string | null) => void;
  onHover: (id: string | null) => void;
}) {
  const { position, size } = roomBox(room);
  const color = statusColor ?? kindStyle[room.kind].color;
  const height = selected ? size[1] * 1.35 : size[1];
  const material = useRef<THREE.MeshStandardMaterial>(null);

  useEffect(() => () => setCursor("auto"), []);

  // Las salas ocupadas "respiran" para distinguirse de un vistazo.
  useFrame((state) => {
    if (!material.current) return;
    const base = selected ? 0.35 : hovered ? 0.2 : 0.04;
    material.current.emissiveIntensity = pulse ? base + 0.25 + Math.sin(state.clock.elapsedTime * 4) * 0.2 : base;
  });

  const base = muted ? 0.08 : selected ? 0.95 : hovered || statusColor ? 0.8 : 0.5;

  const over = (e: ThreeEvent<PointerEvent>) => {
    if (!interactive) return;
    e.stopPropagation();
    onHover(room.id);
    setCursor("pointer");
  };
  const out = () => {
    onHover(null);
    setCursor("auto");
  };
  const click = (e: ThreeEvent<MouseEvent>) => {
    if (!interactive) return;
    e.stopPropagation();
    onSelect(room.id);
  };

  return (
    <mesh
      position={[position[0], position[1] - size[1] / 2 + height / 2, position[2]]}
      onPointerOver={over}
      onPointerOut={out}
      onClick={click}
    >
      <boxGeometry args={[size[0], height, size[2]]} />
      <meshStandardMaterial
        ref={material}
        color={color}
        emissive={color}
        transparent
        opacity={base}
        userData={{ base }}
        depthWrite={!muted}
      />
      <Edges color={selected ? "#0a1d5e" : color} />
      {(hovered || selected) && interactive && (
        <Html position={[0, height / 2 + 0.35, 0]} center distanceFactor={14} style={{ pointerEvents: "none" }}>
          <span className="whitespace-nowrap rounded-full bg-ink px-3 py-1 text-sm text-white shadow-lg">{room.name}</span>
        </Html>
      )}
    </mesh>
  );
}
