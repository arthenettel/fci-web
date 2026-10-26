import { seeded } from "@/lib/random";

export type ShapeId = "IDM" | "ISC" | "ITCC";
export type Scores = Record<ShapeId, number>;

/** Proporción de afinidad por carrera (1/3 cada una mientras no hay respuestas). */
export function share(scores: Scores): Scores {
  const ids: ShapeId[] = ["IDM", "ISC", "ITCC"];
  const total = ids.reduce((a, k) => a + scores[k], 0);
  return { IDM: total ? scores.IDM / total : 1 / 3, ISC: total ? scores.ISC / total : 1 / 3, ITCC: total ? scores.ITCC / total : 1 / 3 };
}

/** Tonos de partícula: variantes más profundas de los colores de carrera para leerse sobre fondo claro. */
export const particleColors: Record<ShapeId, string> = {
  IDM: "#e3a600",
  ISC: "#e03a37",
  ITCC: "#1584c9",
};

// Trazos SVG de 24×24 (estilo Lucide)
const GAMEPAD = [
  "M6 11h4",
  "M8 9v4",
  "M15 12h.01",
  "M18 10h.01",
  "M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",
];

const CODE = ["m18 16 4-4-4-4", "m6 8-4 4 4 4", "m14.5 4-5 16"];

/**
 * Posiciones del símbolo de cada carrera: control de videojuego (IDM),
 * código </> (ISC) y globo conectado en red (ITCC). Solo en cliente (usa canvas).
 */
export function shapePoints(id: ShapeId, count: number): Float32Array {
  if (id === "IDM") return iconPoints(GAMEPAD, 2, 7.2, count);
  if (id === "ISC") return iconPoints(CODE, 3, 6.8, count);
  return globe(count);
}

export function scatter(count: number, spread = 26) {
  const r = seeded(1);
  const a = new Float32Array(count * 3);
  for (let i = 0; i < a.length; i++) a[i] = (r() - 0.5) * spread;
  return a;
}

/** Rasteriza el trazo y reparte partículas sobre él, con grosor en Z para que se vea volumétrico. */
function iconPoints(paths: string[], seed: number, scale: number, count: number) {
  const S = 240;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = S;
  const ctx = canvas.getContext("2d")!;
  ctx.scale(S / 24, S / 24);
  ctx.lineWidth = 2.2;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const d of paths) ctx.stroke(new Path2D(d));

  const data = ctx.getImageData(0, 0, S, S).data;
  const filled: number[] = [];
  for (let i = 0; i < S * S; i++) if (data[i * 4 + 3] > 110) filled.push(i);

  const r = seeded(seed);
  const a = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const idx = filled[Math.floor(r() * filled.length)] ?? 0;
    const px = (idx % S) + r();
    const py = Math.floor(idx / S) + r();
    a[i * 3] = (px / S - 0.5) * scale;
    a[i * 3 + 1] = -(py / S - 0.5) * scale;
    a[i * 3 + 2] = (r() - 0.5) * 0.9;
  }
  return a;
}

/** Globo con meridianos, paralelos, órbita y nodos de red. */
function globe(count: number) {
  const r = seeded(4);
  const a = new Float32Array(count * 3);
  const R = 2.5;
  const nodes = Array.from({ length: 9 }, (_, n) => {
    const nr = seeded(100 + n);
    return [Math.acos(2 * nr() - 1), nr() * Math.PI * 2] as const;
  });
  const sph = (phi: number, theta: number, rad = R) =>
    [rad * Math.sin(phi) * Math.cos(theta), rad * Math.cos(phi), rad * Math.sin(phi) * Math.sin(theta)] as const;

  for (let i = 0; i < count; i++) {
    const m = r();
    let p: readonly [number, number, number];
    if (m < 0.28) {
      const k = Math.floor(r() * 6);
      p = sph(r() * Math.PI, (k / 6) * Math.PI);
    } else if (m < 0.5) {
      const k = Math.floor(r() * 5);
      p = sph(((k + 1) / 6) * Math.PI, r() * Math.PI * 2);
    } else if (m < 0.68) {
      const t = r() * Math.PI * 2;
      p = [R * Math.cos(t), R * Math.sin(t), 0];
    } else if (m < 0.85) {
      const t = r() * Math.PI * 2;
      const rr = R * 1.32;
      p = [rr * Math.cos(t), rr * Math.sin(t) * 0.35, rr * Math.sin(t) * 0.94];
    } else {
      const [phi, theta] = nodes[Math.floor(r() * nodes.length)];
      const q = sph(phi, theta, R * 1.02);
      p = [q[0] + (r() - 0.5) * 0.28, q[1] + (r() - 0.5) * 0.28, q[2] + (r() - 0.5) * 0.28];
    }
    a.set(p, i * 3);
  }
  return a;
}
