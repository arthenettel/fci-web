import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/layout/PageHeader";
import { CampusMap } from "@/components/campus/CampusMap";

export const metadata: Metadata = { title: "Croquis 3D" };

export default function InfraestructuraPage() {
  return (
    <>
      <PageHeader
        title="Croquis del edificio"
        intro="Dinos a dónde quieres ir y te mostramos la ruta. También puedes girar el modelo, ver qué salas están libres y consultar su software."
      />
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <Suspense>
          <CampusMap />
        </Suspense>
      </section>
    </>
  );
}
