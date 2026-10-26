"use client";

import { useSyncExternalStore } from "react";

/**
 * Materias aprobadas por carrera, guardadas solo en el navegador del estudiante.
 * Clave de materia: "semestre:nombre".
 */
const KEY = "fci-avance-v1";
const EMPTY: string[] = [];
const EMPTY_ALL: Record<string, string[]> = {};

let cache: Record<string, string[]> | null = null;
const listeners = new Set<() => void>();

function read() {
  if (cache) return cache;
  try {
    cache = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Record<string, string[]>;
  } catch {
    cache = {};
  }
  return cache;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function useProgress(programId: string): string[] {
  const all = useSyncExternalStore(subscribe, read, () => EMPTY_ALL);
  return all[programId] ?? EMPTY;
}

export function setProgress(programId: string, keys: string[]) {
  cache = { ...read(), [programId]: keys };
  try {
    localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {
    // Sin almacenamiento (modo privado): el avance vive solo en esta sesión.
  }
  listeners.forEach((l) => l());
}

export const subjectKey = (s: { semester: number; name: string }) => `${s.semester}:${s.name}`;
