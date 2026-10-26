import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { CurriculumMap } from "@/components/curricula/CurriculumMap";
import { programs, projects } from "@/data/curricula";

export const metadata: Metadata = { title: "Mapa curricular" };

export default function CurriculaPage() {
  return (
    <>
      <PageHeader
        title="Mapa curricular"
        intro="Las mallas de seriación oficiales de IDM, ISC e ITCC. Toca una materia para ver sus horas, créditos y qué materias requiere o desbloquea."
        accent="var(--color-prof)"
      />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <Suspense>
          <CurriculumMap />
        </Suspense>
      </section>

      <section className="border-t border-line bg-white" aria-labelledby="showcase">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <h2 id="showcase" className="font-display text-4xl font-extrabold text-ink">
            Hecho en la FCI
          </h2>
          <p className="mt-3 max-w-xl">
            Productos integradores destacados: videojuegos, cortometrajes, aplicaciones, IoT e identidad visual.
          </p>
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => {
              const prog = programs.find((x) => x.id === p.program)!;
              return (
                <li key={p.title} className="flex flex-col overflow-hidden rounded-3xl border border-line bg-bg">
                  <div className="circuit relative aspect-[16/9]" style={{ background: `color-mix(in srgb, ${prog.color} 22%, white)` }}>
                    <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-ink">
                      {p.category}
                    </span>
                    <span
                      className="absolute bottom-4 right-4 grid size-12 place-items-center rounded-xl font-display text-sm font-extrabold text-ink"
                      style={{ background: prog.color }}
                    >
                      {p.program}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="font-display text-xl font-bold text-ink">{p.title}</h3>
                    <p className="mt-1 text-sm">{p.blurb}</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5 text-xs">
                      {p.tech.map((t) => (
                        <li key={t} className="rounded-md bg-sky px-2 py-0.5 text-ink">
                          {t}
                        </li>
                      ))}
                    </ul>
                    <dl className="mt-auto grid grid-cols-2 gap-2 pt-4 text-xs">
                      <div>
                        <dt className="text-muted">Autores</dt>
                        <dd className="text-ink">{p.authors.join(", ")}</dd>
                      </div>
                      <div>
                        <dt className="text-muted">Docente asesor</dt>
                        <dd className="text-ink">{p.advisor}</dd>
                      </div>
                    </dl>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-sm text-muted">
            Espacios listos para publicar proyectos reales con autorización de sus autores.
          </p>
        </div>
      </section>
    </>
  );
}
