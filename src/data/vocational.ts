import type { ShapeId } from "@/components/three/shapes";

export type Option = { text: string; career: ShapeId };
export type Question = { prompt: string; options: Option[] };

/** Test orientativo de afinidad: no sustituye la orientación vocacional formal. */
export const questions: Question[] = [
  {
    prompt: "Tienes un sábado libre. ¿Qué haces?",
    options: [
      { text: "Dibujo, edito un video o pruebo un videojuego nuevo", career: "IDM" },
      { text: "Resuelvo un reto de programación o automatizo algo", career: "ISC" },
      { text: "Armo, reparo o configuro una computadora o el módem", career: "ITCC" },
    ],
  },
  {
    prompt: "¿Qué materia disfrutabas más en la prepa?",
    options: [
      { text: "Arte, diseño o música", career: "IDM" },
      { text: "Matemáticas y lógica", career: "ISC" },
      { text: "Física y electrónica", career: "ITCC" },
    ],
  },
  {
    prompt: "En un proyecto en equipo, ¿qué parte te toca?",
    options: [
      { text: "Diseñar personajes, la interfaz o el video", career: "IDM" },
      { text: "Programar la lógica y la base de datos", career: "ISC" },
      { text: "Conectar sensores, servidores y la red", career: "ITCC" },
    ],
  },
  {
    prompt: "¿Qué te gustaría crear?",
    options: [
      { text: "Un videojuego o un cortometraje animado", career: "IDM" },
      { text: "Una app que use mucha gente", career: "ISC" },
      { text: "Una casa inteligente o un robot", career: "ITCC" },
    ],
  },
  {
    prompt: "¿Qué herramienta te llama más?",
    options: [
      { text: "Tableta gráfica y Blender", career: "IDM" },
      { text: "Un editor de código", career: "ISC" },
      { text: "Un Arduino y un multímetro", career: "ITCC" },
    ],
  },
  {
    prompt: "Algo no funciona. ¿Qué haces?",
    options: [
      { text: "Pruebo otra idea hasta que se vea y se sienta bien", career: "IDM" },
      { text: "Depuro paso a paso hasta encontrar el error", career: "ISC" },
      { text: "Reviso cables, conexiones y configuración", career: "ITCC" },
    ],
  },
  {
    prompt: "¿Dónde te ves trabajando?",
    options: [
      { text: "En un estudio de animación, videojuegos o una agencia", career: "IDM" },
      { text: "En una empresa de software o en mi propia startup", career: "ISC" },
      { text: "En telecomunicaciones, la industria o un centro de datos", career: "ITCC" },
    ],
  },
  {
    prompt: "¿Qué video verías completo en YouTube?",
    options: [
      { text: "Cómo se hizo una película de Pixar", career: "IDM" },
      { text: "Cómo funciona por dentro una inteligencia artificial", career: "ISC" },
      { text: "Cómo llega internet por cables submarinos", career: "ITCC" },
    ],
  },
];

export const careerInfo: Record<ShapeId, { name: string; pitch: string }> = {
  IDM: {
    name: "Ingeniería en Diseño Multimedia",
    pitch: "Combinas creatividad y tecnología: modelado y animación 3D, videojuegos, realidad virtual, audio y video.",
  },
  ISC: {
    name: "Ingeniería en Sistemas Computacionales",
    pitch: "Te gusta construir soluciones con código: software, bases de datos, inteligencia artificial y sistemas.",
  },
  ITCC: {
    name: "Ingeniería en Tecnologías de Cómputo y Comunicaciones",
    pitch: "Te atrae cómo se conecta todo: redes, telecomunicaciones, sistemas embebidos, robótica e IoT.",
  },
};
