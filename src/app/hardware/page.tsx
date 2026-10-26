import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { HardwareGuide } from "@/components/hardware/HardwareGuide";
import { testimonials } from "@/data/community";

export const metadata: Metadata = {
  title: "Qué computadora necesito",
  description: "Guía de equipo de cómputo para IDM, ISC e ITCC: especificaciones por nivel, presupuesto y revisión de tu laptop.",
};

export default function HardwarePage() {
  return (
    <>
      <PageHeader
        title="¿Qué computadora necesito?"
        intro="Elige tu carrera y descubre qué programas vas a usar, qué componentes importan de verdad y si tu laptop actual te alcanza."
        accent="var(--color-isc)"
      />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <Suspense>
          <HardwareGuide />
        </Suspense>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink">Lo que ojalá hubiera sabido antes de comprar</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {testimonials.map((t) => (
            <li key={t.text}>
              <figure className="h-full rounded-2xl border-l-4 border-idm bg-white p-6">
                <blockquote className="text-lg leading-relaxed text-ink">“{t.text}”</blockquote>
                <figcaption className="mt-3 text-sm text-muted">{t.who}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-muted">
          Guía orientativa. Precios aproximados del mercado mexicano; varían por tienda y temporada.
        </p>
      </section>
    </>
  );
}
