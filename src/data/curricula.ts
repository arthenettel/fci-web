/**
 * Mallas curriculares oficiales de la FCI, transcritas de las láminas
 * "Malla curricular de seriación" (public/img/malla-*.webp):
 * ISC 2010, IDM 2013 e ITCC 2018.
 *
 * Cada materia: [nombre, nivel, créditos, HT, HP, HTI]
 *   nivel: B = Básico, P = Profesionalizante, T = Terminal,
 *          X = taller extracurricular obligatorio (sin créditos)
 * `req` lista la seriación (materia previa → materia).
 * Las horas son de lectura de la lámina; ante duda, prevalece la malla oficial.
 */

export type LevelCode = "B" | "P" | "T" | "X";
export type Level = "Básico" | "Profesionalizante" | "Terminal";

export const levelInfo: Record<LevelCode, { label: string; color: string }> = {
  B: { label: "Nivel Básico", color: "#f4c20d" },
  P: { label: "Nivel Profesionalizante", color: "#8cc63f" },
  T: { label: "Nivel Terminal", color: "#1ea5e3" },
  X: { label: "Taller extracurricular obligatorio", color: "#d5dce6" },
};

type Row = [name: string, level: LevelCode, credits: number, ht: number, hp: number, hti: number];

export type Subject = {
  name: string;
  level: LevelCode;
  credits: number;
  ht: number;
  hp: number;
  hti: number;
  semester: number;
};

export type Program = {
  id: "IDM" | "ISC" | "ITCC";
  name: string;
  plan: string;
  focus: string;
  semesters: number;
  color: string;
  ink: string;
  malla: string;
  levels: Record<Level, [number, number]>;
  subjects: Subject[];
  req: [string, string][];
};

const build = (sems: Row[][]): Subject[] =>
  sems.flatMap((rows, i) =>
    rows.map(([name, level, credits, ht, hp, hti]) => ({ name, level, credits, ht, hp, hti, semester: i + 1 })),
  );

// Atajos de las combinaciones de horas más comunes
const ingles = (n: string): Row => [n, "B", 4, 32, 32, 0];

const ITCC: Row[][] = [
  [
    ["Tecnologías y Manejo de la Información", "B", 4, 16, 48, 0],
    ["Razonamiento Lógico", "B", 4, 32, 32, 0],
    ["Probabilidad", "B", 6, 32, 32, 32],
    ["Física para Computación", "B", 6, 32, 32, 32],
    ["Química y Estructura de Materiales", "B", 6, 32, 32, 32],
    ["Lógica Computacional", "X", 0, 0, 32, 64],
  ],
  [
    ["Desarrollo Sustentable", "B", 2, 12, 20, 0],
    ["Álgebra Lineal", "B", 6, 32, 32, 32],
    ["Estadística Industrial", "B", 6, 32, 32, 32],
    ["Sistemas Eléctricos y Electrónicos", "B", 6, 32, 32, 32],
    ["Telemática", "B", 7, 32, 32, 48],
    ["Fundamentos de Programación", "B", 8, 48, 48, 32],
    ["Taller de Comunicación Oral y Escrita", "B", 4, 16, 48, 0],
  ],
  [
    ingles("Inglés I"),
    ["Cálculo Diferencial", "B", 6, 32, 32, 32],
    ["Matemáticas Discretas", "B", 6, 32, 32, 32],
    ["Circuitos Lógicos Combinacionales", "P", 6, 32, 32, 32],
    ["Fundamentos de Redes", "P", 7, 32, 32, 48],
    ["Estructuras de Datos", "B", 8, 48, 48, 32],
  ],
  [
    ingles("Inglés II"),
    ["Cálculo Integral", "B", 6, 32, 32, 32],
    ["Teoría de Señales", "B", 6, 32, 32, 32],
    ["Circuitos Lógicos Secuenciales", "P", 6, 32, 32, 32],
    ["Redes y Enrutamiento", "P", 7, 32, 32, 48],
    ["Bases de Datos", "B", 6, 32, 32, 32],
    ["Fundamentos de los Sistemas Operativos", "P", 6, 48, 16, 32],
  ],
  [
    ingles("Inglés III"),
    ["Ecuaciones Diferenciales", "B", 6, 32, 32, 32],
    ["Arquitectura de Computadoras", "B", 6, 32, 32, 32],
    ["Controladores Lógicos Programables", "T", 7, 32, 32, 48],
    ["Seguridad Informática", "T", 7, 32, 32, 48],
    ["Gestión y Seguridad de Bases de Datos", "T", 6, 32, 32, 32],
    ["Soporte Técnico de TI", "X", 0, 6, 26, 0],
  ],
  [
    ingles("Inglés IV"),
    ["Programación de Métodos Numéricos", "P", 6, 32, 32, 32],
    ["Lenguaje Ensamblador", "P", 6, 32, 32, 32],
    ["Lenguajes Formales y Autómatas", "P", 8, 48, 48, 32],
    ["Emprendedores", "B", 4, 32, 32, 0],
    ["Aplicaciones Visuales Orientadas a Objetos", "P", 6, 32, 32, 32],
  ],
  [
    ["Optativo Disciplinar I", "T", 7, 32, 32, 48],
    ["Inteligencia Artificial", "T", 6, 32, 32, 32],
    ["Laboratorio de Sistemas Embebidos", "P", 6, 32, 32, 32],
    ["Compiladores", "T", 6, 32, 32, 32],
    ["Taller Emprendedor / Taller de Formación Temprana de Investigadores", "B", 2, 12, 20, 0],
    ["Desarrollo Rápido de Aplicaciones", "P", 6, 32, 32, 32],
    ["Actividades de Formación Integral (AFI)", "B", 5, 0, 0, 80],
  ],
  [
    ["Optativo Disciplinar II", "T", 7, 32, 32, 48],
    ["Introducción a la Robótica", "T", 6, 32, 32, 32],
    ["Optativo Complementario I", "T", 6, 32, 32, 32],
    ["Investigación de Operaciones", "P", 6, 32, 32, 32],
    ["Servicio Social", "T", 10, 0, 0, 480],
  ],
  [
    ["Proyecto Terminal", "T", 4, 32, 0, 32],
    ["Administración de Proyectos", "T", 6, 32, 32, 32],
    ["Optativo Complementario II", "T", 6, 32, 32, 32],
    ["Administración de Tecnologías de Información", "T", 6, 32, 32, 32],
    ["Prácticas Profesionales", "P", 6, 0, 20, 300],
  ],
];

const ISC: Row[][] = [
  [
    ["Taller de Comunicación Oral y Escrita", "B", 4, 16, 48, 0],
    ["Razonamiento Lógico", "B", 4, 32, 32, 0],
    ["Química General", "B", 6, 32, 32, 32],
    ["La Empresa y su Entorno", "B", 5, 30, 34, 16],
    ["Tecnologías y Manejo de la Información", "B", 4, 16, 48, 0],
    ["Programación I", "B", 8, 48, 48, 32],
  ],
  [
    ["Desarrollo Sustentable", "B", 2, 12, 20, 0],
    ["Álgebra Lineal", "B", 6, 32, 48, 16],
    ["Matemáticas Discretas", "B", 7, 48, 32, 32],
    ["Física para Computación", "B", 6, 32, 32, 32],
    ["Bases de Datos I", "B", 6, 32, 32, 32],
    ["Programación II", "B", 8, 48, 48, 32],
  ],
  [
    ingles("Inglés I"),
    ["Cálculo Diferencial", "B", 7, 32, 48, 32],
    ["Contabilidad Financiera", "B", 8, 40, 40, 40],
    ["Sistemas Operativos", "B", 6, 32, 32, 32],
    ["Bases de Datos II", "P", 6, 32, 32, 32],
    ["Estructuras de Datos", "P", 6, 32, 32, 32],
  ],
  [
    ingles("Inglés II"),
    ["Cálculo Integral", "B", 7, 32, 48, 32],
    ["Probabilidad y Estadística", "P", 7, 48, 32, 32],
    ["Sistemas Eléctricos y Electrónicos", "P", 6, 32, 32, 32],
    ["Costos y Presupuestos", "B", 5, 32, 32, 16],
    ["Programación Orientada a Objetos", "P", 7, 48, 32, 32],
  ],
  [
    ingles("Inglés III"),
    ["Teoría de Señales", "P", 6, 32, 32, 32],
    ["Redes de Computadoras", "P", 6, 32, 32, 32],
    ["Sistemas Digitales", "P", 8, 48, 48, 32],
    ["Análisis y Diseño de Sistemas I", "P", 8, 48, 48, 32],
    ["Programación Visual", "P", 6, 16, 48, 32],
    ["Taller de Diseño", "X", 2, 0, 32, 0],
  ],
  [
    ingles("Inglés IV"),
    ["Emprendedores", "B", 4, 32, 32, 0],
    ["Investigación de Operaciones", "P", 6, 32, 32, 32],
    ["Arquitectura de Computadoras", "B", 6, 48, 32, 16],
    ["Análisis y Diseño de Sistemas II", "P", 8, 48, 48, 32],
    ["Lenguaje Ensamblador", "P", 6, 32, 32, 32],
    ["Optativo I", "T", 6, 32, 32, 32],
  ],
  [
    ["Actividades de Formación Integral (AFI)", "B", 8, 0, 0, 128],
    ["Taller Emprendedor / Taller de Formación Temprana de Investigadores", "B", 2, 12, 20, 0],
    ["Programación de Métodos Numéricos", "P", 6, 32, 32, 32],
    ["Ingeniería de Software", "T", 6, 32, 32, 32],
    ["Diseño de Interfaces", "P", 6, 32, 32, 32],
    ["Optativo II", "T", 6, 32, 32, 32],
    ["Prácticas Profesionales", "P", 6, 0, 0, 320],
  ],
  [
    ["Sistemas Cliente Servidor I", "T", 6, 32, 32, 32],
    ["Compiladores y Ensambladores", "T", 5, 48, 16, 16],
    ["Aplicaciones con Bases de Datos", "P", 6, 16, 48, 32],
    ["Optativo III", "T", 6, 32, 32, 32],
    ["Laboratorio de Interfaces de Usuario", "T", 6, 32, 32, 32],
  ],
  [
    ["Sistemas Cliente Servidor II", "T", 6, 32, 32, 32],
    ["Implementación y Capacitación", "T", 6, 32, 32, 32],
    ["Programación Avanzada", "T", 6, 32, 32, 32],
    ["Optativo IV", "T", 6, 32, 32, 32],
    ["Servicio Social", "T", 10, 0, 0, 480],
  ],
];

const IDM: Row[][] = [
  [
    ["Inglés A", "X", 0, 0, 0, 0],
    ["Razonamiento Lógico", "B", 4, 32, 32, 0],
    ["Química General", "B", 6, 32, 32, 32],
    ["Fundamentos de la Computación Gráfica", "B", 6, 32, 32, 32],
    ["Dibujo Digital I", "B", 6, 24, 40, 32],
    ["Programación Gráfica I", "B", 8, 48, 48, 32],
    ["Tecnologías y Manejo de la Información", "B", 4, 16, 48, 0],
  ],
  [
    ["Inglés B", "X", 0, 0, 0, 0],
    ["Desarrollo Sustentable", "B", 2, 12, 20, 0],
    ["Matemáticas para Graficación", "B", 6, 32, 48, 16],
    ["Matemática Digital", "B", 7, 32, 48, 32],
    ["Dibujo Digital II", "B", 6, 24, 40, 32],
    ["Programación Gráfica II", "B", 8, 48, 48, 32],
    ["Taller de Diseño Digital I", "B", 6, 24, 40, 32],
    ["Taller de Comunicación Oral y Escrita", "B", 4, 16, 48, 0],
  ],
  [
    ingles("Inglés I"),
    ["Cálculo Diferencial e Integral", "B", 7, 32, 48, 32],
    ["Geometría y Trigonometría Multidimensional", "B", 7, 32, 48, 32],
    ["Modelado 3D I", "B", 6, 24, 40, 32],
    ["Interacción Humano Computadora", "B", 6, 24, 40, 32],
    ["Programación Gráfica III", "B", 8, 48, 48, 32],
    ["Taller de Diseño Digital II", "B", 6, 24, 40, 32],
    ["Gestión de Proyectos y Cadenas Productivas", "B", 6, 32, 32, 32],
  ],
  [
    ingles("Inglés II"),
    ["Mecánica Vectorial", "B", 7, 32, 48, 32],
    ["Óptica y Acústica", "P", 7, 32, 48, 32],
    ["Modelado 3D II", "P", 6, 24, 40, 32],
    ["Fotografía Digital", "P", 6, 24, 40, 32],
    ["Animación 2D", "P", 6, 24, 40, 32],
    ["Desarrollo de Aplicaciones Web", "P", 7, 16, 64, 32],
    ["Bases de Datos", "B", 6, 32, 32, 32],
  ],
  [
    ingles("Inglés III"),
    ["Ecuaciones Diferenciales y Modelos Dinámicos", "P", 7, 32, 48, 32],
    ["Arquitectura de Computadoras", "B", 6, 48, 32, 16],
    ["Animación 3D I", "T", 7, 30, 50, 32],
    ["Aplicaciones para Dispositivos Móviles", "P", 7, 32, 48, 32],
    ["Sistemas Operativos", "B", 6, 32, 32, 32],
    ["Taller de Diseño Interactivo", "P", 6, 24, 40, 32],
    ["Bases de Datos Multimedia", "P", 6, 24, 40, 32],
  ],
  [
    ingles("Inglés IV"),
    ["Emprendedores", "B", 4, 32, 32, 0],
    ["Redes de Computadoras", "P", 6, 32, 32, 32],
    ["Animación 3D II", "T", 7, 30, 50, 32],
    ["Inteligencia Artificial", "T", 6, 24, 40, 32],
    ["Optativo I", "T", 6, 24, 40, 32],
    ["Optativo II", "T", 6, 24, 40, 32],
  ],
  [
    ["Actividades de Formación Integral (AFI)", "B", 8, 0, 0, 128],
    ["Taller Emprendedor / Taller de Formación Temprana de Investigadores", "B", 2, 12, 20, 0],
    ["Realidad Virtual", "T", 6, 24, 40, 32],
    ["Animación 3D III", "T", 7, 30, 50, 32],
    ["Ingeniería de Audio y Video I", "T", 6, 24, 40, 32],
    ["Proyecto Multimedia I", "T", 6, 24, 40, 32],
    ["Taller de Diseño Interactivo Avanzado", "T", 6, 24, 40, 32],
    ["Optativo III", "T", 6, 24, 40, 32],
    ["Optativo IV", "T", 6, 24, 40, 32],
    ["Prácticas Profesionales", "P", 6, 0, 20, 280],
  ],
  [
    ["Optativo V", "T", 6, 24, 40, 32],
    ["Servicios Multimedia en la Nube", "T", 6, 32, 32, 32],
    ["Realidad Aumentada", "T", 6, 24, 40, 32],
    ["Servicio Social", "T", 10, 0, 0, 480],
    ["Ingeniería de Audio y Video II", "T", 6, 24, 40, 32],
    ["Proyecto Multimedia II", "T", 6, 24, 40, 32],
  ],
];

const chain = (...names: string[]): [string, string][] => names.slice(1).map((n, i) => [names[i], n]);
const inglesChain = chain("Inglés I", "Inglés II", "Inglés III", "Inglés IV");

export const programs: Program[] = [
  {
    id: "IDM",
    name: "Ingeniería en Diseño Multimedia",
    plan: "Plan 2013",
    focus: "Animación 3D, videojuegos, realidad virtual, audio y video.",
    semesters: 8,
    color: "#f4c20d",
    ink: "#7a5c00",
    malla: "/img/malla-idm.webp",
    levels: { Básico: [1, 3], Profesionalizante: [4, 6], Terminal: [7, 8] },
    subjects: build(IDM),
    req: [
      ...inglesChain,
      ...chain("Dibujo Digital I", "Dibujo Digital II"),
      ...chain("Programación Gráfica I", "Programación Gráfica II", "Programación Gráfica III"),
      ...chain("Taller de Diseño Digital I", "Taller de Diseño Digital II"),
      ...chain("Modelado 3D I", "Modelado 3D II", "Animación 3D I", "Animación 3D II", "Animación 3D III"),
      ["Cálculo Diferencial e Integral", "Ecuaciones Diferenciales y Modelos Dinámicos"],
      ["Bases de Datos", "Bases de Datos Multimedia"],
      ["Taller de Diseño Interactivo", "Taller de Diseño Interactivo Avanzado"],
      ["Realidad Virtual", "Realidad Aumentada"],
      ["Ingeniería de Audio y Video I", "Ingeniería de Audio y Video II"],
      ["Proyecto Multimedia I", "Proyecto Multimedia II"],
    ],
  },
  {
    id: "ISC",
    name: "Ingeniería en Sistemas Computacionales",
    plan: "Plan 2010",
    focus: "Desarrollo de software, bases de datos y arquitectura de sistemas.",
    semesters: 9,
    color: "#e8423f",
    ink: "#a8221f",
    malla: "/img/malla-isc.webp",
    levels: { Básico: [1, 3], Profesionalizante: [4, 6], Terminal: [7, 9] },
    subjects: build(ISC),
    req: [
      ...inglesChain,
      ["Cálculo Diferencial", "Cálculo Integral"],
      ...chain("Programación I", "Programación II", "Estructuras de Datos"),
      ["Programación II", "Programación Orientada a Objetos"],
      ["Programación Orientada a Objetos", "Programación Visual"],
      ["Bases de Datos I", "Bases de Datos II"],
      ["Física para Computación", "Sistemas Eléctricos y Electrónicos"],
      ["Sistemas Digitales", "Arquitectura de Computadoras"],
      ["Análisis y Diseño de Sistemas I", "Análisis y Diseño de Sistemas II"],
      ["Álgebra Lineal", "Programación de Métodos Numéricos"],
      ["Diseño de Interfaces", "Laboratorio de Interfaces de Usuario"],
      ["Sistemas Cliente Servidor I", "Sistemas Cliente Servidor II"],
    ],
  },
  {
    id: "ITCC",
    name: "Ingeniería en Tecnologías de Cómputo y Comunicaciones",
    plan: "Plan 2018",
    focus: "Redes, telecomunicaciones, sistemas embebidos e IoT.",
    semesters: 9,
    color: "#1c95d8",
    ink: "#0f5f8f",
    malla: "/img/malla-itcc.webp",
    levels: { Básico: [1, 3], Profesionalizante: [4, 6], Terminal: [7, 9] },
    subjects: build(ITCC),
    req: [
      ...inglesChain,
      ["Razonamiento Lógico", "Álgebra Lineal"],
      ["Álgebra Lineal", "Cálculo Diferencial"],
      ["Álgebra Lineal", "Matemáticas Discretas"],
      ...chain("Cálculo Diferencial", "Cálculo Integral", "Ecuaciones Diferenciales"),
      ["Probabilidad", "Estadística Industrial"],
      ...chain(
        "Física para Computación",
        "Sistemas Eléctricos y Electrónicos",
        "Circuitos Lógicos Combinacionales",
        "Circuitos Lógicos Secuenciales",
        "Controladores Lógicos Programables",
      ),
      ...chain("Telemática", "Fundamentos de Redes", "Redes y Enrutamiento", "Seguridad Informática"),
      ...chain("Lógica Computacional", "Fundamentos de Programación", "Estructuras de Datos", "Bases de Datos", "Gestión y Seguridad de Bases de Datos"),
      ...chain("Arquitectura de Computadoras", "Lenguaje Ensamblador", "Laboratorio de Sistemas Embebidos"),
      ["Lenguajes Formales y Autómatas", "Compiladores"],
      ["Aplicaciones Visuales Orientadas a Objetos", "Desarrollo Rápido de Aplicaciones"],
    ],
  },
];

/** Herramientas sugeridas por tema de la materia (orientativo, no oficial). */
const toolHints: [RegExp, string[]][] = [
  [/modelado 3d|animación 3d/i, ["Autodesk Maya", "Blender"]],
  [/animación 2d/i, ["Toon Boom Harmony", "Adobe Animate"]],
  [/dibujo digital|diseño digital/i, ["Adobe Photoshop", "Adobe Illustrator", "Tableta gráfica"]],
  [/fotografía/i, ["Adobe Lightroom", "Cámara réflex o mirrorless"]],
  [/audio y video/i, ["Adobe Premiere Pro", "DaVinci Resolve", "Audacity"]],
  [/realidad virtual|realidad aumentada/i, ["Unity", "Visor VR / ARCore"]],
  [/programación gráfica/i, ["C++", "OpenGL", "Processing"]],
  [/diseño interactivo|interacción humano|interfaces/i, ["Figma", "Adobe XD"]],
  [/aplicaciones web|cliente servidor/i, ["Visual Studio Code", "Node.js", "Git"]],
  [/dispositivos móviles|desarrollo rápido/i, ["Android Studio", "Flutter"]],
  [/bases de datos/i, ["MySQL Workbench", "PostgreSQL"]],
  [/programación|estructuras de datos|orientada a objetos|visual/i, ["Visual Studio Code", "Java / C++", "Git"]],
  [/redes|telemática|enrutamiento/i, ["Cisco Packet Tracer", "GNS3", "Wireshark"]],
  [/seguridad/i, ["Kali Linux", "Wireshark", "VirtualBox"]],
  [/embebidos|controladores lógicos|robótica|circuitos/i, ["Arduino IDE", "Proteus", "Multímetro"]],
  [/sistemas operativos/i, ["Linux", "VirtualBox"]],
  [/ensamblador|compiladores|autómatas/i, ["NASM", "JFLAP"]],
  [/inteligencia artificial/i, ["Python", "Jupyter", "scikit-learn"]],
  [/cálculo|álgebra|ecuaciones|métodos numéricos|matemática|probabilidad|estadística|geometría/i, ["GeoGebra", "Python / MATLAB"]],
  [/nube/i, ["AWS / Azure", "Docker"]],
];

export function toolsFor(subject: string): string[] {
  return toolHints.find(([re]) => re.test(subject))?.[1] ?? [];
}

export function levelOf(p: Program, semester: number): Level {
  for (const [lvl, [a, b]] of Object.entries(p.levels) as [Level, [number, number]][]) {
    if (semester >= a && semester <= b) return lvl;
  }
  return "Terminal";
}

export type Project = {
  title: string;
  category: "Videojuego" | "Cortometraje 3D" | "IoT" | "App" | "Identidad visual";
  program: Program["id"];
  authors: string[];
  advisor: string;
  tech: string[];
  blurb: string;
};

/** Formato de ficha del showcase. Sustituir por proyectos reales con permiso de los autores. */
export const projects: Project[] = [
  { title: "Videojuego 2.5D", category: "Videojuego", program: "IDM", authors: ["Por publicar"], advisor: "Por confirmar", tech: ["Unity", "C#", "Blender"], blurb: "Espacio para el proyecto integrador destacado de Programación Gráfica." },
  { title: "Cortometraje animado", category: "Cortometraje 3D", program: "IDM", authors: ["Por publicar"], advisor: "Por confirmar", tech: ["Maya", "Arnold", "Premiere"], blurb: "Espacio para el corto de Animación 3D III." },
  { title: "Monitoreo IoT", category: "IoT", program: "ITCC", authors: ["Por publicar"], advisor: "Por confirmar", tech: ["ESP32", "MQTT"], blurb: "Espacio para el proyecto de Laboratorio de Sistemas Embebidos." },
  { title: "Aplicación web", category: "App", program: "ISC", authors: ["Por publicar"], advisor: "Por confirmar", tech: ["React", "PostgreSQL"], blurb: "Espacio para el proyecto de Sistemas Cliente Servidor." },
  { title: "Robot autónomo", category: "IoT", program: "ITCC", authors: ["Por publicar"], advisor: "Por confirmar", tech: ["Arduino", "Sensores"], blurb: "Espacio para el proyecto de Introducción a la Robótica." },
  { title: "Identidad visual", category: "Identidad visual", program: "IDM", authors: ["Por publicar"], advisor: "Por confirmar", tech: ["Illustrator", "Photoshop"], blurb: "Espacio para un proyecto de Taller de Diseño Digital." },
];
