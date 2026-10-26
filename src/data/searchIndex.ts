import { floors, kindStyle, rooms } from "./building";
import { programs } from "./curricula";
import { tramites } from "./tramites";
import { clubs, events } from "./community";
import { modules } from "./modules";

export type ResultType = "Sección" | "Sala" | "Software" | "Materia" | "Trámite" | "Club" | "Evento";

export type SearchEntry = {
  type: ResultType;
  title: string;
  subtitle: string;
  href: string;
  /** Texto normalizado donde se busca. */
  haystack: string;
};

export const norm = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export const slug = (s: string) => norm(s).replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const entry = (type: ResultType, title: string, subtitle: string, href: string, extra: string[] = []): SearchEntry => ({
  type,
  title,
  subtitle,
  href,
  haystack: norm([title, subtitle, ...extra].join(" ")),
});

function build(): SearchEntry[] {
  const out: SearchEntry[] = [];

  for (const m of modules) out.push(entry("Sección", m.label, m.description, m.href, [m.short]));
  out.push(entry("Sección", "Mi avance", "Marca tus materias aprobadas y planea tu carrera", "/curricula", ["planificador", "kardex", "progreso"]));
  out.push(entry("Sección", "Recorrer la facultad", "Visita guiada en 3D por el edificio", "/infraestructura", ["tour", "visita"]));

  for (const r of rooms) {
    out.push(
      entry("Sala", r.name, `${floors[r.floor].name} · ${kindStyle[r.kind].label}`, `/infraestructura?sala=${r.id}`, [
        r.alias ?? "",
        ...(r.software ?? []),
        ...(r.equipment ?? []),
      ]),
    );
  }

  const software = new Map<string, string[]>();
  for (const r of rooms) for (const sw of r.software ?? []) software.set(sw, [...(software.get(sw) ?? []), r.id]);
  for (const [sw, ids] of software) {
    const names = ids.map((id) => rooms.find((r) => r.id === id)!.name);
    out.push(entry("Software", sw, `En ${names.join(", ")}`, `/infraestructura?sala=${ids[0]}`));
  }

  for (const p of programs) {
    for (const s of p.subjects) {
      out.push(
        entry("Materia", s.name, `${p.id} · ${s.semester}.º semestre · ${s.credits} créditos`, `/curricula?carrera=${p.id}&materia=${encodeURIComponent(s.name)}`),
      );
    }
  }

  for (const t of tramites) out.push(entry("Trámite", t.title, t.when, `/tramites?t=${t.id}`, [...t.docs, t.contact]));
  for (const c of clubs) out.push(entry("Club", `Club de ${c.name}`, c.about, `/clubes#club-${slug(c.name)}`, [c.area]));
  for (const e of events) out.push(entry("Evento", e.title, `${e.place} · ${e.kind}`, "/eventos", [e.benefit]));

  return out;
}

export const searchIndex = build();

export const typeOrder: ResultType[] = ["Sección", "Sala", "Software", "Trámite", "Materia", "Club", "Evento"];

/** Todas las palabras deben aparecer; se priorizan coincidencias al inicio del título. */
export function search(query: string, perType = 5): SearchEntry[] {
  const q = norm(query.trim());
  if (!q) return [];
  const words = q.split(/\s+/);
  const scored = searchIndex
    .filter((e) => words.every((w) => e.haystack.includes(w)))
    .map((e) => {
      const t = norm(e.title);
      return { e, score: t.startsWith(q) ? 0 : t.includes(q) ? 1 : 2 };
    })
    .sort((a, b) => a.score - b.score || a.e.title.length - b.e.title.length);

  const counts = new Map<ResultType, number>();
  const seen = new Set<string>();
  const out: SearchEntry[] = [];
  for (const { e } of scored) {
    const key = e.type + e.href + e.title;
    if (seen.has(key)) continue;
    const n = counts.get(e.type) ?? 0;
    if (n >= perType) continue;
    counts.set(e.type, n + 1);
    seen.add(key);
    out.push(e);
  }
  return out.sort((a, b) => typeOrder.indexOf(a.type) - typeOrder.indexOf(b.type));
}

export const quickLinks: SearchEntry[] = [
  searchIndex.find((e) => e.title === "Recorrer la facultad")!,
  searchIndex.find((e) => e.title === "Mi avance")!,
  searchIndex.find((e) => e.href === "/aspirantes")!,
  searchIndex.find((e) => e.type === "Trámite" && e.href.endsWith("servicio-social"))!,
  searchIndex.find((e) => e.type === "Sala" && e.href.endsWith("lab216"))!,
];
