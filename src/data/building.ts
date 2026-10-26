/**
 * Modelo del edificio FCI para el croquis 3D y el hero.
 *
 * Coordenadas en unidades de escena: cada planta mide 12 × 8 y tiene dos
 * crujías (norte / sur) separadas por un pasillo central.
 * `x` es el borde izquierdo de la sala y `w` su ancho.
 *
 * IMPORTANTE: solo los laboratorios 215, 216, 217 y 317, la Dirección y los
 * datos de contacto provienen del sitio oficial (unacar.mx/fac_faci).
 * Todo lo marcado con `pendiente: true` es contenido de ejemplo que debe
 * validarse con la coordinación antes de publicar.
 */

export type RoomKind = "aula" | "computo" | "admin" | "comun" | "servicio" | "produccion";

export type Room = {
  id: string;
  floor: number;
  name: string;
  alias?: string;
  kind: RoomKind;
  row: "n" | "s";
  x: number;
  w: number;
  capacity?: number;
  software?: string[];
  equipment?: string[];
  schedule?: string;
  access: { libre: boolean; contacto?: string; nota?: string };
  pendiente?: boolean;
};

export type Floor = { level: number; name: string; summary: string };

export const FLOOR_W = 12;
export const FLOOR_D = 8;
export const CORRIDOR = 1.2;
export const FLOOR_GAP = 1.6;
export const ROOM_H = 0.9;

export const floors: Floor[] = [
  { level: 0, name: "Planta baja", summary: "Lobby, Dirección, Sala de Lectura, Nodo 123 y audiovisuales" },
  { level: 1, name: "2.º piso", summary: "Aulas y laboratorios 215, 216 y 217" },
  { level: 2, name: "3.er piso", summary: "Aulas, salas de cómputo y laboratorio 317" },
  { level: 3, name: "4.º piso", summary: "Aulas y Sala de Producción con pantalla verde" },
];

export const kindStyle: Record<RoomKind, { label: string; color: string }> = {
  aula: { label: "Aula", color: "#1c95d8" },
  computo: { label: "Cómputo", color: "#0a1d5e" },
  admin: { label: "Administración", color: "#f4c20d" },
  comun: { label: "Área común", color: "#8cc63f" },
  servicio: { label: "Servicios", color: "#9aa8c0" },
  produccion: { label: "Producción", color: "#e8423f" },
};

const ADMIN = "Secretaría Administrativa · sduran@delfin.unacar.mx";

const aula = (id: string, floor: number, row: "n" | "s", x: number, w: number): Room => ({
  id,
  floor,
  name: `Aula ${id}`,
  kind: "aula",
  row,
  x,
  w,
  capacity: 35,
  equipment: ["Proyector", "Pizarrón blanco", "Aire acondicionado"],
  schedule: "Lun–Vie 7:00–21:00 según horario de clases",
  access: { libre: true },
  pendiente: true,
});

const sanitarios = (floor: number, row: "n" | "s", x: number, w: number): Room => ({
  id: `san-${floor}`,
  floor,
  name: "Sanitarios",
  kind: "servicio",
  row,
  x,
  w,
  access: { libre: true },
});

const cubiculos = (floor: number, row: "n" | "s", x: number, w: number): Room => ({
  id: `cub-${floor}`,
  floor,
  name: "Cubículos docentes",
  alias: "Cubos",
  kind: "admin",
  row,
  x,
  w,
  schedule: "Asesorías según horario publicado en cada puerta",
  access: { libre: true, nota: "Toca y espera; muchos docentes atienden con cita por correo." },
  pendiente: true,
});

export const rooms: Room[] = [
  // ── Planta baja ─────────────────────────────────────────
  {
    id: "direccion",
    floor: 0,
    name: "Dirección",
    kind: "admin",
    row: "n",
    x: -6,
    w: 3,
    schedule: "Lun–Vie 8:00–16:00",
    access: { libre: false, contacto: "Dr. José Alonso Pérez Cruz · japerez@delfin.unacar.mx", nota: "Solicita cita con la Secretaría Administrativa." },
  },
  cubiculos(0, "n", -3, 3),
  {
    id: "lectura",
    floor: 0,
    name: "Sala de Lectura",
    kind: "comun",
    row: "n",
    x: 0,
    w: 3,
    capacity: 30,
    equipment: ["Mesas de trabajo", "Contactos eléctricos", "Wi-Fi"],
    schedule: "Lun–Vie 8:00–20:00",
    access: { libre: true, nota: "Silencio. No se permiten alimentos." },
    pendiente: true,
  },
  {
    id: "nodo123",
    floor: 0,
    name: "Nodo 123",
    alias: "El Nodo",
    kind: "computo",
    row: "n",
    x: 3,
    w: 3,
    capacity: 24,
    software: ["Visual Studio Code", "Microsoft Office", "Navegadores"],
    equipment: ["Equipos de escritorio", "Impresión bajo solicitud"],
    schedule: "Lun–Vie 8:00–20:00",
    access: { libre: true, nota: "Uso libre con credencial vigente." },
    pendiente: true,
  },
  {
    id: "lobby",
    floor: 0,
    name: "Lobby",
    kind: "comun",
    row: "s",
    x: -6,
    w: 3.5,
    access: { libre: true },
  },
  {
    id: "mural",
    floor: 0,
    name: "Mural mensual",
    kind: "comun",
    row: "s",
    x: -2.5,
    w: 1.5,
    access: { libre: true, nota: "Cada mes un grupo distinto lo diseña. Pregunta en Dirección cómo participar." },
    pendiente: true,
  },
  {
    id: "av-a",
    floor: 0,
    name: "Audiovisual A",
    kind: "comun",
    row: "s",
    x: -1,
    w: 2.5,
    capacity: 60,
    equipment: ["Proyector", "Audio", "Micrófonos"],
    access: { libre: false, contacto: ADMIN, nota: "Se reserva con al menos 3 días de anticipación." },
    pendiente: true,
  },
  {
    id: "av-b",
    floor: 0,
    name: "Audiovisual B",
    kind: "comun",
    row: "s",
    x: 1.5,
    w: 2.5,
    capacity: 60,
    equipment: ["Proyector", "Audio"],
    access: { libre: false, contacto: ADMIN, nota: "Se reserva con al menos 3 días de anticipación." },
    pendiente: true,
  },
  sanitarios(0, "s", 4, 2),

  // ── 2.º piso ────────────────────────────────────────────
  aula("201", 1, "n", -6, 2.4),
  aula("202", 1, "n", -3.6, 2.4),
  aula("203", 1, "n", -1.2, 2.4),
  cubiculos(1, "n", 1.2, 2.4),
  sanitarios(1, "n", 3.6, 2.4),
  {
    id: "lab215",
    floor: 1,
    name: "Laboratorio 215",
    kind: "computo",
    row: "s",
    x: -6,
    w: 4,
    capacity: 30,
    software: ["Visual Studio", "NetBeans", "MySQL Workbench", "Python"],
    equipment: ["30 equipos de escritorio", "Proyector"],
    schedule: "Según horario de clases; tiempo libre publicado en la puerta",
    access: { libre: false, contacto: "Responsable del laboratorio", nota: "Fuera de clase, pide autorización al responsable." },
    pendiente: true,
  },
  {
    id: "lab216",
    floor: 1,
    name: "Laboratorio 216",
    kind: "computo",
    row: "s",
    x: -2,
    w: 4,
    capacity: 30,
    software: ["Unity", "Blender", "Autodesk Maya", "Adobe Creative Cloud"],
    equipment: ["Equipos con GPU dedicada", "Tabletas gráficas"],
    schedule: "Según horario de clases",
    access: { libre: false, contacto: "Responsable del laboratorio" },
    pendiente: true,
  },
  {
    id: "lab217",
    floor: 1,
    name: "Laboratorio 217",
    kind: "computo",
    row: "s",
    x: 2,
    w: 4,
    capacity: 30,
    software: ["Cisco Packet Tracer", "GNS3", "Wireshark", "VirtualBox"],
    equipment: ["Racks de práctica", "Switches y routers"],
    schedule: "Según horario de clases",
    access: { libre: false, contacto: "Responsable del laboratorio" },
    pendiente: true,
  },

  // ── 3.er piso ───────────────────────────────────────────
  aula("301", 2, "n", -6, 2.4),
  aula("302", 2, "n", -3.6, 2.4),
  aula("303", 2, "n", -1.2, 2.4),
  cubiculos(2, "n", 1.2, 2.4),
  sanitarios(2, "n", 3.6, 2.4),
  aula("304", 2, "s", -6, 4),
  {
    id: "comp316",
    floor: 2,
    name: "Sala de cómputo 316",
    kind: "computo",
    row: "s",
    x: -2,
    w: 4,
    capacity: 30,
    software: ["Microsoft Office", "Visual Studio Code", "Java JDK"],
    access: { libre: true, nota: "Uso libre cuando no hay clase." },
    pendiente: true,
  },
  {
    id: "lab317",
    floor: 2,
    name: "Laboratorio 317",
    kind: "computo",
    row: "s",
    x: 2,
    w: 4,
    capacity: 30,
    software: ["Arduino IDE", "MATLAB", "Proteus"],
    equipment: ["Kits Arduino / ESP32", "Osciloscopios"],
    schedule: "Según horario de clases",
    access: { libre: false, contacto: "Responsable del laboratorio" },
    pendiente: true,
  },

  // ── 4.º piso ────────────────────────────────────────────
  aula("401", 3, "n", -6, 2.4),
  aula("402", 3, "n", -3.6, 2.4),
  aula("403", 3, "n", -1.2, 2.4),
  sanitarios(3, "n", 1.2, 2.4),
  {
    id: "cabina-maestro",
    floor: 3,
    name: "Cabina de maestro",
    kind: "produccion",
    row: "n",
    x: 3.6,
    w: 2.4,
    equipment: ["Consola de audio", "Monitoreo de cámaras"],
    access: { libre: false, contacto: "Coordinación de IDM" },
    pendiente: true,
  },
  {
    id: "produccion",
    floor: 3,
    name: "Sala de Producción",
    alias: "Pantalla verde",
    kind: "produccion",
    row: "s",
    x: -6,
    w: 8,
    capacity: 20,
    software: ["Adobe Premiere Pro", "After Effects", "DaVinci Resolve", "OBS Studio"],
    equipment: ["Ciclorama verde", "Iluminación LED", "Cámaras", "Micrófonos de solapa"],
    schedule: "Con reservación",
    access: { libre: false, contacto: "Coordinación de IDM", nota: "Reserva con una semana de anticipación y llega con guion." },
    pendiente: true,
  },
  {
    id: "cabina-computo",
    floor: 3,
    name: "Cabina de cómputo",
    kind: "produccion",
    row: "s",
    x: 2,
    w: 4,
    capacity: 6,
    software: ["Adobe Creative Cloud", "DaVinci Resolve"],
    equipment: ["Estaciones de edición", "Monitores calibrados"],
    access: { libre: false, contacto: "Coordinación de IDM" },
    pendiente: true,
  },
];

/** Centro y tamaño de la sala en coordenadas de escena. */
export function roomBox(r: Room) {
  const depth = (FLOOR_D - CORRIDOR) / 2;
  const cz = r.row === "n" ? -(CORRIDOR / 2 + depth / 2) : CORRIDOR / 2 + depth / 2;
  return {
    position: [r.x + r.w / 2, r.floor * FLOOR_GAP + ROOM_H / 2, cz] as [number, number, number],
    size: [r.w - 0.08, ROOM_H, depth - 0.08] as [number, number, number],
  };
}

// ── Rutas ──────────────────────────────────────────────────────────

/** Núcleo de escaleras al fondo (lado este) del pasillo central. */
export const STAIRS = { x: 5.4, z: 0 };
const WALK_Y = 0.12;
/** Metros aproximados por unidad de escena (planta de ~48 m de largo). */
const METERS_PER_UNIT = 4;
const METERS_PER_FLOOR = 4;

export const LOBBY_ID = "lobby";

export type Route = {
  points: [number, number, number][];
  steps: string[];
  meters: number;
  minutes: number;
};

type Pt = [number, number, number];

/** Punto de partida o llegada: la puerta de la sala (el centro, para el lobby). */
function doorOf(room: Room): { door: Pt; hall: Pt } {
  const [x, , z] = roomBox(room).position;
  const y = room.floor * FLOOR_GAP + WALK_Y;
  if (room.id === LOBBY_ID) return { door: [x, y, z], hall: [x, y, 0] };
  const dz = room.row === "n" ? -CORRIDOR / 2 : CORRIDOR / 2;
  return { door: [x, y, dz], hall: [x, y, 0] };
}

/** Lado en que queda la sala al caminar por el pasillo. Hacia +x la derecha es +z (crujía sur). */
function sideOf(room: Room, walkingEast: boolean) {
  return (room.row === "s") === walkingEast ? "derecha" : "izquierda";
}

/** Ruta caminando entre dos salas del edificio. */
export function routeBetween(from: Room, to: Room): Route | null {
  if (from.id === to.id) return null;
  const a = doorOf(from);
  const b = doorOf(to);
  const points: Pt[] = [a.door, a.hall];
  const steps = [
    from.id === LOBBY_ID ? "Desde el lobby, camina hacia el pasillo central." : `Sal de ${from.name} al pasillo.`,
  ];

  if (from.floor === to.floor) {
    points.push(b.hall, b.door);
    const east = b.hall[0] > a.hall[0];
    steps.push(
      `Camina por el pasillo hacia ${east ? "el fondo del edificio" : "la entrada"}; ${to.name} queda a tu ${sideOf(to, east)}.`,
    );
  } else {
    const yb = b.door[1];
    points.push([STAIRS.x, a.hall[1], 0], [STAIRS.x, yb, 0], b.hall, b.door);
    steps.push("Ve a las escaleras, al fondo del pasillo.");
    steps.push(`${to.floor > from.floor ? "Sube" : "Baja"} a${to.floor === 0 ? " la" : "l"} ${floors[to.floor].name}.`);
    const east = b.hall[0] > STAIRS.x;
    steps.push(`Sal de las escaleras y camina por el pasillo; ${to.name} queda a tu ${sideOf(to, east)}.`);
  }

  let horizontal = 0;
  for (let i = 1; i < points.length; i++) {
    const [ax, ay, az] = points[i - 1];
    const [bx, by, bz] = points[i];
    if (ay === by) horizontal += Math.hypot(bx - ax, bz - az);
  }
  const floorsClimbed = Math.abs(to.floor - from.floor);
  const meters = Math.round(horizontal * METERS_PER_UNIT + floorsClimbed * METERS_PER_FLOOR);
  // ~1.2 m/s caminando, más ~15 s por piso de escaleras
  const minutes = Math.max(1, Math.round((meters / 1.2 + floorsClimbed * 15) / 60));
  return { points, steps, meters, minutes };
}
