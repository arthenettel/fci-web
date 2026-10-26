import { FLOOR_GAP, roomBox, rooms } from "./building";

export type Vec3 = [number, number, number];

export type TourStop = {
  title: string;
  text: string;
  floor: number | null;
  roomId: string | null;
  camera: Vec3;
  target: Vec3;
};

const WIDE: Pick<TourStop, "camera" | "target"> = { camera: [21, 16, 21], target: [0, 2.6, 0] };

/** Encuadre de una sala: cámara en diagonal, por encima y al frente. */
function frame(roomId: string, distance = 1): Pick<TourStop, "camera" | "target" | "floor" | "roomId"> {
  const room = rooms.find((r) => r.id === roomId)!;
  const [x, y, z] = roomBox(room).position;
  return {
    roomId,
    floor: room.floor,
    target: [x, y, z],
    camera: [x + 7 * distance, y + 6.5 * distance, z + 8 * distance],
  };
}

const floorView = (floor: number): Pick<TourStop, "camera" | "target" | "floor" | "roomId"> => ({
  floor,
  roomId: null,
  target: [0, floor * FLOOR_GAP + 0.4, 0],
  camera: [12, floor * FLOOR_GAP + 11, 14],
});

/** Recorrido guiado por el edificio, de la entrada al 4.º piso. */
export const tourStops: TourStop[] = [
  {
    title: "Bienvenido a la FCI",
    text: "Cuatro pisos donde se forman los ingenieros en Diseño Multimedia, Sistemas Computacionales y Tecnologías de Cómputo y Comunicaciones.",
    floor: null,
    roomId: null,
    ...WIDE,
  },
  {
    title: "Lobby y mural del mes",
    text: "La entrada y punto de encuentro. Cada mes un grupo distinto diseña el mural que recibe a todos.",
    ...frame("lobby"),
  },
  {
    title: "Nodo 123",
    text: "Sala de cómputo de uso libre con credencial: para hacer tareas, imprimir o avanzar proyectos entre clases.",
    ...frame("nodo123"),
  },
  {
    title: "Audiovisuales A y B",
    text: "Auditorios para conferencias, exámenes y muestras de cortometrajes. Se reservan con la Secretaría Administrativa.",
    ...frame("av-a", 1.15),
  },
  {
    title: "2.º piso: laboratorios",
    text: "Los laboratorios 215, 216 y 217: programación y bases de datos, modelado y animación 3D, y redes.",
    ...floorView(1),
  },
  {
    title: "Laboratorio 317",
    text: "Electrónica, sistemas embebidos y robótica: aquí se prueban los proyectos de IoT de ITCC.",
    ...frame("lab317"),
  },
  {
    title: "Sala de Producción",
    text: "Pantalla verde, iluminación y cabinas de cómputo y de maestro para producir video, animación y audio.",
    ...frame("produccion", 1.15),
  },
  {
    title: "Ahora explora tú",
    text: "Gira el modelo, busca una sala o pide la ruta para llegar a donde necesitas.",
    floor: null,
    roomId: null,
    ...WIDE,
  },
];
