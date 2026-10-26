import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ClubGrid } from "@/components/clubes/ClubGrid";

export const metadata: Metadata = { title: "Clubes" };

export default function ClubesPage() {
  return (
    <>
      <PageHeader
        title="15 clubes académicos"
        intro="Todos los clubes están abiertos a estudiantes de cualquier carrera. Elige el que te interese, aprende fuera del aula y suma créditos de Formación Integral."
        accent="var(--color-itcc)"
      />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <ClubGrid />
        <p className="mt-10 text-sm text-muted">
          Pasa el cursor o toca un club para ver su ficha. Asesores, sedes, horarios y créditos AFI se publicarán al confirmarse con cada club.
        </p>
      </section>
    </>
  );
}
