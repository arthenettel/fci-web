import type { LucideIcon } from "lucide-react";
import {
  Bot,
  Box,
  Brain,
  Camera,
  CircuitBoard,
  Clapperboard,
  Code2,
  Database,
  Gamepad2,
  MonitorSmartphone,
  Network,
  Palette,
  PenTool,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

/**
 * Testimonios, clubes y eventos. Los nombres de clubes son oficiales; asesores,
 * sedes, logros y fechas deben completarse con datos de la facultad.
 */

export const testimonials = [
  { who: "Estudiante de IDM", text: "Compré una laptop delgada sin GPU dedicada. Cada render de Maya me tomaba la noche entera." },
  { who: "Docente de ISC", text: "Con 8 GB de RAM y Docker, la mitad de la clase se queda congelada. Inviertan en memoria." },
  { who: "Estudiante de ITCC", text: "Mi laptop no traía RJ45. Terminé comprando un adaptador USB-C a Ethernet de emergencia." },
  { who: "Egresada de IDM", text: "Revisen la cobertura sRGB. Mi pantalla mostraba colores lavados y no me di cuenta hasta imprimir." },
];

export type ClubArea = "Software y datos" | "Arte y medios digitales" | "Hardware y redes";

export type Club = {
  name: string;
  area: ClubArea;
  icon: LucideIcon;
  about: string;
  advisor: string;
  status: string;
  place: string;
  schedule: string;
  afi: string;
};

const club = (name: string, area: ClubArea, icon: LucideIcon, about: string): Club => ({
  name,
  area,
  icon,
  about,
  advisor: "Por confirmar",
  status: "Por confirmar",
  place: "Por confirmar",
  schedule: "Por confirmar",
  afi: "Por confirmar",
});

/**
 * Los 15 clubes oficiales de la FCI (documento de requerimientos).
 * Abiertos a estudiantes de cualquier carrera. Fichas pendientes de completar.
 */
export const clubs: Club[] = [
  club("Base de Datos", "Software y datos", Database, "Modelado, SQL y administración de bases de datos."),
  club("Inteligencia Artificial", "Software y datos", Brain, "Machine learning, visión por computadora y proyectos con IA."),
  club("Fábrica de Apps", "Software y datos", Smartphone, "Desarrollo de aplicaciones web y móviles de principio a fin."),
  club("Club de Programación", "Software y datos", Code2, "Programación competitiva y preparación para ACM-ICPC."),
  club("Ciberseguridad", "Software y datos", ShieldCheck, "Hacking ético, retos CTF y seguridad informática."),
  club("Producción de Cine y TV", "Arte y medios digitales", Clapperboard, "Guion, rodaje y posproducción en la Sala de Producción."),
  club("Modelado y Animación", "Arte y medios digitales", Box, "Modelado 3D, rigging y animación de personajes."),
  club("Dibujo e Ilustración", "Arte y medios digitales", PenTool, "Ilustración tradicional y digital, concept art."),
  club("Fotografía", "Arte y medios digitales", Camera, "Técnica fotográfica, iluminación y edición."),
  club("Diseño Gráfico", "Arte y medios digitales", Palette, "Identidad visual, tipografía y diseño editorial."),
  club("Desarrollo de Videojuegos", "Arte y medios digitales", Gamepad2, "Game design, Unity y participación en Game Jams."),
  club("TICs", "Hardware y redes", MonitorSmartphone, "Tecnologías de la información aplicadas y soporte técnico."),
  club("Redes", "Hardware y redes", Network, "Configuración de redes, enrutamiento y certificaciones Cisco."),
  club("Electrónica", "Hardware y redes", CircuitBoard, "Circuitos, microcontroladores y prototipos."),
  club("Robótica", "Hardware y redes", Bot, "Diseño, programación y competencias de robots."),
];

export type Award = {
  contest: string;
  level: "Institucional" | "Estatal" | "Nacional" | "Internacional";
  result: string;
  year: number;
  team: string;
  category: "Hackathon" | "ACM-ICPC" | "Robótica" | "Animación" | "CTF";
};

/** Formato de ficha del Muro de Honor. Sustituir por logros reales verificados. */
export const awards: Award[] = [
  { contest: "Hackathon", level: "Nacional", result: "Lugar por registrar", year: 2026, team: "Equipo por registrar", category: "Hackathon" },
  { contest: "ACM-ICPC México", level: "Nacional", result: "Lugar por registrar", year: 2026, team: "Equipo por registrar", category: "ACM-ICPC" },
  { contest: "Torneo de Robótica", level: "Estatal", result: "Lugar por registrar", year: 2026, team: "Equipo por registrar", category: "Robótica" },
  { contest: "Festival de Animación", level: "Internacional", result: "Selección por registrar", year: 2026, team: "Equipo por registrar", category: "Animación" },
  { contest: "Reto de Ciberseguridad CTF", level: "Nacional", result: "Lugar por registrar", year: 2026, team: "Equipo por registrar", category: "CTF" },
];

export type FciEvent = { title: string; date: string; place: string; kind: "Game Jam" | "Muestra" | "Feria" | "Hackathon"; benefit: string };

/** Fechas tentativas: confirmar con la Dirección antes de publicar. */
export const events: FciEvent[] = [
  { title: "Game Jam FCI", date: "2026-11-14", place: "Laboratorio 216", kind: "Game Jam", benefit: "Créditos AFI y constancia" },
  { title: "Muestra de Cortometrajes IDM", date: "2026-12-04", place: "Audiovisual A", kind: "Muestra", benefit: "Constancia de participación" },
  { title: "Feria de Proyectos Integradores", date: "2027-01-22", place: "Lobby", kind: "Feria", benefit: "Créditos AFI y constancia" },
  { title: "Hackathon FCI", date: "2027-04-17", place: "Nodo 123", kind: "Hackathon", benefit: "Créditos AFI y constancia" },
];
