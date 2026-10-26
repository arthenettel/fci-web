# FCI · UNACAR — plataforma web

Next.js 16 (App Router) · React 19 · Tailwind CSS 4 · Framer Motion · Three.js / React Three Fiber / drei.

Identidad: azul marino del logotipo, cielo claro de las láminas oficiales y un color por
carrera (IDM amarillo, ITCC azul, ISC rojo). Tipografías Exo 2 + Atkinson Hyperlegible.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Estructura

```
src/
├─ app/
│  ├─ layout.tsx            Fuentes, Navbar sticky (glass), Footer
│  ├─ globals.css           Tokens de color (@theme) y fondo "blueprint"
│  ├─ page.tsx              Landing: hero de partículas, módulos, carreras, bienvenida
│  ├─ aspirantes/           Test vocacional con nubes de afinidad en 3D
│  ├─ infraestructura/      Croquis 3D: rutas, visita guiada y disponibilidad
│  ├─ tramites/             8 trámites (acordeón + línea de pasos), directorio, tips
│  ├─ curricula/            Mapa curricular IDM/ISC/ITCC, planificador "Mi avance" + showcase
│  ├─ hardware/             Especificaciones por carrera + testimonios
│  ├─ clubes/               15 clubes (tarjetas que giran)
│  └─ eventos/              Muro de honor (carrusel infinito) + cartelera
├─ components/
│  ├─ layout/               Navbar, Footer, PageHeader
│  ├─ home/Hero.tsx         Hero: Diseña / Programa / Conecta (una por carrera)
│  ├─ three/ParticleMorph   Partículas: control (IDM), </> (ISC), globo en red (ITCC)
│  ├─ decor/Ribbons         Listones en colores de carrera
│  ├─ campus/               CampusMap (UI), CampusScene (R3F), RoomCard
│  ├─ aspirantes/           VocationalTest
│  ├─ three/AffinityScene   Nubes de partículas por carrera (test)
│  ├─ three/shapes.ts       Figuras de partículas compartidas
│  ├─ search/CommandPalette Buscador global (Ctrl + K o "/")
│  ├─ tramites/ curricula/ clubes/
├─ data/                    Todo el contenido editable
│  ├─ building.ts           Pisos y salas (posición, software, acceso)
│  ├─ curricula.ts          Planes de estudio y proyectos
│  ├─ tramites.ts           Trámites, directorio, tips
│  ├─ community.ts          Hardware, clubes, premios, eventos
│  ├─ schedule.ts           Horarios de salas (ejemplo) y estado libre/ocupado
│  ├─ vocational.ts         Preguntas del test vocacional
│  ├─ tour.ts               Paradas de la visita guiada
│  ├─ searchIndex.ts        Índice del buscador global
│  └─ modules.ts            Navegación
└─ hooks/useReducedMotion.ts
```

## Editar contenido

Todo vive en `src/data/`. Para agregar una sala al croquis, añade un objeto a
`rooms` en `building.ts` con su `floor`, crujía (`row: "n" | "s"`), `x` y ancho `w`;
el modelo 3D, la lista y el buscador se actualizan solos.

## Fuentes de datos

- **Oficiales:** logotipo FCI (`public/brand/`), ilustraciones y mallas de seriación
  (`public/img/`, originales en `imagenescontext/`), mallas transcritas en
  `src/data/curricula.ts` (ISC 2010, IDM 2013, ITCC 2018), los 15 clubes del documento
  de requerimientos, Director, Secretaria Administrativa, teléfono y laboratorios 215/216/217/317.
- **Por completar:** software y horarios de cada sala (`schedule.ts` es un horario de ejemplo), asesores/sedes/horarios de clubes,
  logros del Muro de Honor, proyectos del showcase, coordinadores del directorio y fechas
  de eventos. La UI los marca como "Por confirmar" / "Por registrar".
- **Orientativo:** herramientas sugeridas por materia y rangos de precio de hardware.
