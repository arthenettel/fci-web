import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { VocationalTest } from "@/components/aspirantes/VocationalTest";

export const metadata: Metadata = {
  title: "¿Qué ingeniería es para ti?",
  description: "Test de 8 preguntas para descubrir tu afinidad con IDM, ISC o ITCC en la Facultad de Ciencias de la Información.",
};

export default function AspirantesPage() {
  return (
    <>
      <PageHeader
        title="¿Qué ingeniería es para ti?"
        intro="Responde 8 preguntas rápidas. Mientras contestas, cada nube de partículas crece según tu afinidad con IDM, ISC o ITCC."
        accent="var(--color-idm)"
      />
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <VocationalTest />
      </section>
    </>
  );
}
