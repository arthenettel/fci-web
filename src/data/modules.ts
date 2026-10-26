import type { LucideIcon } from "lucide-react";
import { Box, ClipboardList, Compass, GraduationCap, Cpu, Users, Trophy } from "lucide-react";

export type ModuleLink = {
  href: string;
  label: string;
  short: string;
  description: string;
  icon: LucideIcon;
};

export const modules: ModuleLink[] = [
  {
    href: "/aspirantes",
    label: "¿Qué ingeniería es para ti?",
    short: "Aspirantes",
    description: "Test de 8 preguntas que muestra tu afinidad con cada carrera.",
    icon: Compass,
  },
  {
    href: "/infraestructura",
    label: "Croquis 3D",
    short: "Edificio",
    description: "Recorre los 4 pisos, ve qué salas están libres y cómo llegar.",
    icon: Box,
  },
  {
    href: "/tramites",
    label: "Trámites",
    short: "Trámites",
    description: "Servicio social, prácticas, IMSS, titulación y los otros pasos clave.",
    icon: ClipboardList,
  },
  {
    href: "/curricula",
    label: "Mapa curricular",
    short: "Carreras",
    description: "Materias de IDM, ISC e ITCC por nivel, y proyectos de estudiantes.",
    icon: GraduationCap,
  },
  {
    href: "/hardware",
    label: "¿Qué computadora necesito?",
    short: "Hardware",
    description: "Qué programas usarás, qué especificaciones importan y si tu laptop te alcanza.",
    icon: Cpu,
  },
  {
    href: "/clubes",
    label: "Clubes",
    short: "Clubes",
    description: "15 clubes académicos, horarios y créditos AFI que otorgan.",
    icon: Users,
  },
  {
    href: "/eventos",
    label: "Eventos y logros",
    short: "Eventos",
    description: "Premios de la facultad y la cartelera del año.",
    icon: Trophy,
  },
];
