/**
 * Guía de equipo de cómputo por carrera.
 * Orientativa: precios aproximados del mercado mexicano, sujetos a cambio.
 */

export type CareerId = "IDM" | "ISC" | "ITCC";
export type ComponentKey = "cpu" | "gpu" | "ram" | "storage" | "display" | "ports" | "battery";
export type Tier = "minimo" | "recomendado" | "ideal";

export const componentLabels: Record<ComponentKey, string> = {
  cpu: "Procesador",
  gpu: "Tarjeta gráfica",
  ram: "Memoria RAM",
  storage: "Almacenamiento",
  display: "Pantalla",
  ports: "Puertos",
  battery: "Batería y peso",
};

export const tierLabels: Record<Tier, string> = {
  minimo: "Mínimo",
  recomendado: "Recomendado",
  ideal: "Ideal",
};

export type Workload = { tool: string; use: string; subject: string; semester: number };
export type Accessory = { name: string; why: string; priority: "Indispensable" | "Recomendado" | "Opcional" };

export type HardwareGuide = {
  career: CareerId;
  name: string;
  focus: string;
  summary: string;
  /** Importancia de cada componente para la carrera, de 1 (baja) a 5 (crítica). */
  demand: Record<ComponentKey, number>;
  workloads: Workload[];
  specs: { key: ComponentKey; why: string; tiers: Record<Tier, string> }[];
  prices: Record<Tier, string>;
  os: { windows: string; mac: string; linux: string; pick: "Windows" | "Cualquiera" | "Windows o Linux" };
  accessories: Accessory[];
};

export const guides: HardwareGuide[] = [
  {
    career: "IDM",
    name: "Ingeniería en Diseño Multimedia",
    focus: "Render 3D, animación, video y videojuegos",
    summary:
      "Tu equipo va a renderizar escenas 3D, editar video y correr motores de videojuegos. La tarjeta gráfica y la pantalla son lo más importante: no compres una laptop delgada sin GPU dedicada.",
    demand: { cpu: 4, gpu: 5, ram: 5, storage: 4, display: 5, ports: 2, battery: 2 },
    workloads: [
      { tool: "Photoshop / Illustrator", use: "Ilustración e imagen digital", subject: "Dibujo Digital I", semester: 1 },
      { tool: "Processing / C++", use: "Programación de gráficos", subject: "Programación Gráfica I", semester: 1 },
      { tool: "Maya / Blender", use: "Modelado 3D y texturizado", subject: "Modelado 3D I", semester: 3 },
      { tool: "Lightroom", use: "Revelado de fotografía", subject: "Fotografía Digital", semester: 4 },
      { tool: "Maya + Arnold", use: "Animación y render de personajes", subject: "Animación 3D I", semester: 5 },
      { tool: "Unity", use: "Experiencias de realidad virtual", subject: "Realidad Virtual", semester: 7 },
      { tool: "Premiere / DaVinci Resolve", use: "Edición y posproducción de video", subject: "Ingeniería de Audio y Video I", semester: 7 },
    ],
    specs: [
      {
        key: "cpu",
        why: "La simulación, la animación y la exportación de video usan todos los núcleos.",
        tiers: { minimo: "6 núcleos (Ryzen 5 / Core i5)", recomendado: "8 núcleos (Ryzen 7 / Core i7)", ideal: "12+ núcleos (Ryzen 9 / Core i9)" },
      },
      {
        key: "gpu",
        why: "Arnold, Blender Cycles y DaVinci aceleran el render con CUDA / OptiX de NVIDIA. Sin GPU dedicada, un render de minutos tarda horas.",
        tiers: { minimo: "NVIDIA RTX 3050 (4 GB)", recomendado: "NVIDIA RTX 4060 (8 GB)", ideal: "NVIDIA RTX 4070 o superior" },
      },
      {
        key: "ram",
        why: "Escenas con texturas, composición y video 4K llenan la memoria muy rápido.",
        tiers: { minimo: "16 GB", recomendado: "32 GB", ideal: "64 GB" },
      },
      {
        key: "storage",
        why: "Los proyectos de video y las bibliotecas de texturas pesan decenas de GB.",
        tiers: { minimo: "SSD 512 GB + disco externo", recomendado: "SSD NVMe 1 TB", ideal: "SSD NVMe 2 TB" },
      },
      {
        key: "display",
        why: "Sin buena cobertura de color, tus trabajos se verán distintos en otras pantallas y al imprimir.",
        tiers: { minimo: "IPS, 100 % sRGB", recomendado: "IPS 100 % sRGB, 2K", ideal: "OLED o IPS 100 % DCI-P3" },
      },
      {
        key: "ports",
        why: "Conectarás tableta gráfica, disco externo y un monitor adicional.",
        tiers: { minimo: "2 USB-A + HDMI", recomendado: "USB-C + lector SD", ideal: "Thunderbolt / USB4" },
      },
      {
        key: "battery",
        why: "Una laptop con buena GPU pesa más; cuenta con trabajar conectado a la corriente.",
        tiers: { minimo: "Cualquiera", recomendado: "5 h reales", ideal: "Menos de 2.2 kg" },
      },
    ],
    prices: { minimo: "$18,000 – 25,000", recomendado: "$25,000 – 35,000", ideal: "$35,000 o más" },
    os: {
      windows: "La opción más completa: todos los programas de la carrera y aceleración CUDA.",
      mac: "Funciona para diseño, video y Blender, pero sin CUDA: Arnold por GPU y algunos plugins no están disponibles.",
      linux: "Blender, DaVinci y Maya corren, pero Adobe no tiene versión para Linux.",
      pick: "Windows",
    },
    accessories: [
      { name: "Tableta gráfica", why: "Indispensable para Dibujo Digital y esculpido 3D.", priority: "Indispensable" },
      { name: "Disco externo de 1–2 TB", why: "Respaldo de proyectos y archivo de video.", priority: "Indispensable" },
      { name: "Audífonos cerrados", why: "Edición y mezcla de audio en Audio y Video.", priority: "Recomendado" },
      { name: "Mouse con botón central", why: "Navegar en Maya y Blender sin trackpad.", priority: "Recomendado" },
      { name: "Monitor externo calibrado", why: "Más espacio de trabajo y color confiable.", priority: "Opcional" },
    ],
  },
  {
    career: "ISC",
    name: "Ingeniería en Sistemas Computacionales",
    focus: "Desarrollo de software, bases de datos y sistemas",
    summary:
      "Vas a programar, compilar, correr bases de datos y contenedores al mismo tiempo. Prioriza procesador multinúcleo, mucha RAM y un SSD rápido; la tarjeta gráfica no es indispensable.",
    demand: { cpu: 5, gpu: 2, ram: 5, storage: 4, display: 3, ports: 2, battery: 4 },
    workloads: [
      { tool: "VS Code / Java / C++", use: "Programar y depurar", subject: "Programación I", semester: 1 },
      { tool: "MySQL / PostgreSQL", use: "Servidores de bases de datos locales", subject: "Bases de Datos I", semester: 2 },
      { tool: "Linux en VirtualBox", use: "Administración de sistemas", subject: "Sistemas Operativos", semester: 3 },
      { tool: "Visual Studio", use: "Aplicaciones de escritorio", subject: "Programación Visual", semester: 5 },
      { tool: "Git + Docker", use: "Proyectos en equipo y contenedores", subject: "Ingeniería de Software", semester: 7 },
      { tool: "Node.js / Java EE", use: "Servidor y cliente al mismo tiempo", subject: "Sistemas Cliente Servidor I", semester: 8 },
    ],
    specs: [
      {
        key: "cpu",
        why: "Compilar, correr pruebas y contenedores en paralelo depende de los núcleos.",
        tiers: { minimo: "6 núcleos (Ryzen 5 / Core i5)", recomendado: "8 núcleos (Ryzen 7 / Core i7)", ideal: "10+ núcleos de alto rendimiento" },
      },
      {
        key: "gpu",
        why: "No es necesaria para programar. Una NVIDIA solo suma si te interesa inteligencia artificial.",
        tiers: { minimo: "Integrada", recomendado: "Integrada", ideal: "NVIDIA RTX (para IA)" },
      },
      {
        key: "ram",
        why: "IDE + navegador + base de datos + Docker superan 8 GB muy pronto.",
        tiers: { minimo: "16 GB", recomendado: "16–32 GB", ideal: "32 GB" },
      },
      {
        key: "storage",
        why: "La velocidad del disco se nota al compilar, instalar dependencias e iniciar máquinas virtuales.",
        tiers: { minimo: "SSD 512 GB", recomendado: "SSD NVMe 512 GB – 1 TB", ideal: "SSD NVMe 1 TB" },
      },
      {
        key: "display",
        why: "Pasarás horas leyendo código: prioriza resolución y comodidad visual.",
        tiers: { minimo: "Full HD IPS", recomendado: "Full HD+ o 2K IPS", ideal: "2K + monitor externo" },
      },
      {
        key: "ports",
        why: "Monitor externo y algún dispositivo para pruebas.",
        tiers: { minimo: "USB-A + HDMI", recomendado: "USB-C con video", ideal: "Thunderbolt / USB4" },
      },
      {
        key: "battery",
        why: "Programarás en clase, biblioteca y en casa: la portabilidad sí importa.",
        tiers: { minimo: "6 h reales", recomendado: "8 h reales", ideal: "10 h y menos de 1.6 kg" },
      },
    ],
    prices: { minimo: "$12,000 – 18,000", recomendado: "$18,000 – 28,000", ideal: "$28,000 o más" },
    os: {
      windows: "Funciona para todo. Activa WSL para tener una terminal Linux integrada.",
      mac: "Excelente para desarrollo. En chips Apple, algunas imágenes de Docker x86 corren más lento.",
      linux: "Ideal para servidores y aprender a fondo; Visual Studio (no Code) solo existe en Windows.",
      pick: "Cualquiera",
    },
    accessories: [
      { name: "Monitor externo", why: "Código en una pantalla y documentación en otra.", priority: "Recomendado" },
      { name: "Teclado cómodo", why: "Escribirás código muchas horas al día.", priority: "Recomendado" },
      { name: "Respaldo en la nube / GitHub", why: "Nunca pierdas un proyecto: usa Git desde el primer semestre.", priority: "Indispensable" },
      { name: "Mouse", why: "Más rápido que el trackpad para diseño de interfaces.", priority: "Opcional" },
    ],
  },
  {
    career: "ITCC",
    name: "Ingeniería en Tecnologías de Cómputo y Comunicaciones",
    focus: "Redes, virtualización, sistemas embebidos e IoT",
    summary:
      "Vas a simular redes completas, correr varias máquinas virtuales y conectarte a equipos físicos. Necesitas virtualización activada, buena RAM y puertos: Ethernet y USB-A.",
    demand: { cpu: 4, gpu: 1, ram: 5, storage: 3, display: 2, ports: 5, battery: 4 },
    workloads: [
      { tool: "Cisco Packet Tracer", use: "Diseño y simulación de redes", subject: "Fundamentos de Redes", semester: 3 },
      { tool: "VirtualBox + Linux", use: "Varias máquinas virtuales a la vez", subject: "Fundamentos de los Sistemas Operativos", semester: 4 },
      { tool: "GNS3 / Wireshark", use: "Enrutamiento real y captura de tráfico", subject: "Redes y Enrutamiento", semester: 4 },
      { tool: "Kali Linux", use: "Laboratorios de seguridad", subject: "Seguridad Informática", semester: 5 },
      { tool: "Software de PLC", use: "Programar controladores industriales", subject: "Controladores Lógicos Programables", semester: 5 },
      { tool: "Arduino IDE / ESP-IDF", use: "Programar microcontroladores por USB", subject: "Laboratorio de Sistemas Embebidos", semester: 7 },
    ],
    specs: [
      {
        key: "cpu",
        why: "Cada máquina virtual necesita núcleos propios; debe soportar virtualización VT-x / AMD-V.",
        tiers: { minimo: "6 núcleos con VT-x / AMD-V", recomendado: "8 núcleos con VT-x / AMD-V", ideal: "8+ núcleos, VT-d" },
      },
      {
        key: "gpu",
        why: "No influye en simulación de redes ni en embebidos.",
        tiers: { minimo: "Integrada", recomendado: "Integrada", ideal: "Integrada" },
      },
      {
        key: "ram",
        why: "GNS3 con varios routers y 2–3 máquinas virtuales consume 12 GB o más.",
        tiers: { minimo: "16 GB", recomendado: "16–32 GB", ideal: "32 GB" },
      },
      {
        key: "storage",
        why: "Cada imagen de sistema operativo virtual ocupa de 10 a 40 GB.",
        tiers: { minimo: "SSD 512 GB", recomendado: "SSD NVMe 512 GB – 1 TB", ideal: "SSD NVMe 1 TB" },
      },
      {
        key: "display",
        why: "Basta una pantalla cómoda; no es un factor crítico.",
        tiers: { minimo: "Full HD", recomendado: "Full HD IPS", ideal: "Full HD IPS mate" },
      },
      {
        key: "ports",
        why: "Ethernet para conectarte a switches y routers; USB-A para cable de consola y microcontroladores.",
        tiers: { minimo: "USB-A + adaptador Ethernet", recomendado: "RJ45 integrado + 2 USB-A", ideal: "RJ45 + 3 USB-A + USB-C" },
      },
      {
        key: "battery",
        why: "En el laboratorio no siempre hay enchufe cerca del rack.",
        tiers: { minimo: "6 h reales", recomendado: "8 h reales", ideal: "10 h reales" },
      },
    ],
    prices: { minimo: "$12,000 – 18,000", recomendado: "$18,000 – 26,000", ideal: "$26,000 o más" },
    os: {
      windows: "La más compatible con software de PLC y herramientas de fabricantes de red.",
      mac: "Con chip Apple, VirtualBox y GNS3 tienen soporte limitado para imágenes x86. Evítala para esta carrera.",
      linux: "Excelente para redes y seguridad; algunos programas de PLC solo existen para Windows.",
      pick: "Windows o Linux",
    },
    accessories: [
      { name: "Cable de consola USB a RJ45", why: "Configurar switches y routers Cisco.", priority: "Indispensable" },
      { name: "Adaptador USB a Ethernet", why: "Si tu laptop no trae puerto RJ45.", priority: "Indispensable" },
      { name: "Kit Arduino / ESP32", why: "Prácticas de embebidos e IoT.", priority: "Recomendado" },
      { name: "Multímetro", why: "Medir voltajes y continuidad en circuitos.", priority: "Recomendado" },
      { name: "Hub USB", why: "Conectar varios dispositivos a la vez.", priority: "Opcional" },
    ],
  },
];

export const glossary: { term: string; def: string }[] = [
  { term: "Núcleos (cores)", def: "Unidades de trabajo del procesador. Más núcleos permiten hacer más cosas a la vez, como compilar o renderizar." },
  { term: "CUDA / OptiX", def: "Tecnologías de NVIDIA que usan la tarjeta gráfica para acelerar el render 3D. AMD y Apple no las tienen." },
  { term: "VT-x / AMD-V", def: "Función del procesador para correr máquinas virtuales. Se activa en el BIOS; casi todos los equipos actuales la tienen." },
  { term: "SSD NVMe", def: "Disco de estado sólido conectado por PCIe: hasta 5 veces más rápido que un SSD SATA y decenas de veces más que un disco duro." },
  { term: "100 % sRGB", def: "La pantalla muestra todos los colores del estándar web. Debajo del 100 % los colores se ven lavados." },
  { term: "RJ45", def: "El puerto de cable de red (Ethernet). Muchas laptops delgadas ya no lo incluyen." },
  { term: "IPS", def: "Tipo de panel con buenos ángulos de visión y color. Evita paneles TN para diseño." },
];

export const faqs: { q: string; a: string; href?: string; cta?: string }[] = [
  {
    q: "¿Necesito laptop desde el primer semestre?",
    a: "No es obligatorio. El Nodo 123 es de uso libre con credencial y los laboratorios tienen el software de la carrera. Comprar después te permite saber mejor qué necesitas.",
    href: "/infraestructura?sala=nodo123",
    cta: "Ver el Nodo 123",
  },
  {
    q: "¿Laptop o computadora de escritorio?",
    a: "Si no la vas a llevar a la facultad, una de escritorio da más potencia por el mismo precio, sobre todo para render en IDM. Si la llevarás a clases, elige laptop.",
  },
  {
    q: "¿Conviene comprar usada o reacondicionada?",
    a: "Puede ser buena opción si revisas la batería, el estado del disco y que tenga garantía. Evita equipos con más de 4 años: el software de la carrera avanza rápido.",
  },
  {
    q: "¿Qué hago si mi laptop actual se queda corta?",
    a: "Muchas veces basta con ampliar la RAM o cambiar el disco a SSD. Revisa si tu modelo permite actualizar antes de comprar otra.",
  },
];
