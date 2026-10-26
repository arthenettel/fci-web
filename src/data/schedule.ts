/**
 * Horarios de ocupación de salas con reservación o clases.
 * HORARIO DE EJEMPLO: sustituir por el horario oficial del periodo vigente.
 *
 * Días: 1 = lunes … 6 = sábado. Horas en formato decimal (13.5 = 13:30).
 */

export type Slot = { day: number; start: number; end: number; label: string };

export const BUILDING_HOURS: Record<number, [number, number] | null> = {
  0: null,
  1: [7, 21],
  2: [7, 21],
  3: [7, 21],
  4: [7, 21],
  5: [7, 21],
  6: [8, 14],
};

export const dayNames = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

type Block = [start: number, end: number, label: string];

/** Repite bloques en varios días. */
const on = (days: number[], blocks: Block[]): Slot[] =>
  days.flatMap((day) => blocks.map(([start, end, label]) => ({ day, start, end, label })));

export const schedules: Record<string, Slot[]> = {
  lab215: [
    ...on([1, 3], [[7, 9, "Programación I · ISC"], [11, 13, "Bases de Datos I · ISC"], [15, 17, "Estructuras de Datos · ISC"]]),
    ...on([2, 4], [[9, 11, "Programación II · ISC"], [13, 15, "Ingeniería de Software · ISC"]]),
    ...on([5], [[9, 12, "Programación Avanzada · ISC"]]),
  ],
  lab216: [
    ...on([1, 3], [[9, 11, "Modelado 3D I · IDM"], [13, 15, "Animación 3D I · IDM"]]),
    ...on([2, 4], [[7, 9, "Programación Gráfica II · IDM"], [11, 13, "Realidad Virtual · IDM"], [16, 18, "Animación 3D II · IDM"]]),
    ...on([5], [[11, 14, "Proyecto Multimedia I · IDM"]]),
  ],
  lab217: [
    ...on([1, 3], [[11, 13, "Fundamentos de Redes · ITCC"], [17, 19, "Redes y Enrutamiento · ITCC"]]),
    ...on([2, 4], [[7, 9, "Telemática · ITCC"], [13, 15, "Seguridad Informática · ITCC"]]),
    ...on([5], [[8, 10, "Redes de Computadoras · ISC"]]),
  ],
  lab317: [
    ...on([1, 3], [[7, 9, "Circuitos Lógicos Combinacionales · ITCC"], [15, 17, "Laboratorio de Sistemas Embebidos · ITCC"]]),
    ...on([2, 4], [[11, 13, "Controladores Lógicos Programables · ITCC"]]),
    ...on([5], [[13, 15, "Introducción a la Robótica · ITCC"]]),
  ],
  comp316: [
    ...on([1, 2, 3, 4], [[9, 11, "Taller de Diseño · ISC"]]),
    ...on([2, 4], [[15, 17, "Desarrollo de Aplicaciones Web · IDM"]]),
  ],
  nodo123: [...on([1, 3, 5], [[13, 14, "Mantenimiento de equipos"]])],
  produccion: [
    ...on([2, 4], [[9, 12, "Ingeniería de Audio y Video I · IDM"]]),
    ...on([3], [[14, 17, "Producción reservada"]]),
  ],
  "av-a": [...on([1], [[10, 12, "Conferencia programada"]]), ...on([4], [[16, 18, "Muestra de cortometrajes"]])],
  "av-b": [...on([3], [[12, 14, "Examen departamental"]])],
};

export type RoomStatus =
  | { state: "libre"; until: number | null }
  | { state: "ocupado"; slot: Slot }
  | { state: "cerrado" };

/** Estado de una sala en un día y hora; `null` si la sala no tiene horario registrado. */
export function statusAt(roomId: string, day: number, hour: number): RoomStatus | null {
  const slots = schedules[roomId];
  if (!slots) return null;
  const open = BUILDING_HOURS[day];
  if (!open || hour < open[0] || hour >= open[1]) return { state: "cerrado" };
  const busy = slots.find((s) => s.day === day && hour >= s.start && hour < s.end);
  if (busy) return { state: "ocupado", slot: busy };
  const next = slots.filter((s) => s.day === day && s.start > hour).sort((a, b) => a.start - b.start)[0];
  return { state: "libre", until: next ? next.start : null };
}

export const fmtHour = (h: number) => `${Math.floor(h)}:${String(Math.round((h % 1) * 60)).padStart(2, "0")}`;
