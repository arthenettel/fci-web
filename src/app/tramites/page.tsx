import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { TramiteList } from "@/components/tramites/TramiteList";
import { contacts, tips } from "@/data/tramites";

export const metadata: Metadata = { title: "Trámites" };

export default function TramitesPage() {
  return (
    <>
      <PageHeader
        title="Trámites paso a paso"
        intro="Los 8 procesos que todo estudiante de la FCI recorre: qué hacer, en qué orden, qué documentos llevar y a dónde ir."
        accent="var(--color-idm)"
      />

      <section className="mx-auto grid max-w-7xl gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[1.6fr_1fr]">
        <div>
          <Suspense>
            <TramiteList />
          </Suspense>
          <p className="mt-4 text-sm text-muted">
            Guía general. Confirma fechas en el calendario escolar y con tu coordinación.
          </p>
        </div>

        <aside className="space-y-10">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-ink">Directorio</h2>
            <ul className="mt-4 space-y-3">
              {contacts.map((c) => (
                <li key={c.email} className="rounded-2xl border border-line bg-white p-5">
                  <p className="font-display font-bold text-ink">{c.name}</p>
                  <p className="text-sm text-muted">{c.role}</p>
                  <ul className="mt-3 space-y-1.5 text-sm">
                    <li className="flex items-center gap-2">
                      <Mail size={15} className="text-itcc" aria-hidden />
                      <a href={`mailto:${c.email}`} className="text-ink underline-offset-4 hover:underline">
                        {c.email}
                      </a>
                    </li>
                    <li className="flex items-center gap-2">
                      <MapPin size={15} className="text-itcc" aria-hidden />
                      {c.place}
                    </li>
                    {c.ext && (
                      <li className="flex items-center gap-2">
                        <Phone size={15} className="text-itcc" aria-hidden />
                        (938) 381 1018, ext. {c.ext}
                      </li>
                    )}
                  </ul>
                </li>
              ))}
              <li className="rounded-2xl border-2 border-dashed border-line p-5 text-sm text-muted">
                Coordinadores de programa, servicio social, prácticas y titulación: pendientes de agregar con extensión y horario.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-2xl font-extrabold text-ink">Tips de supervivencia</h2>
            <ul className="mt-4 space-y-3">
              {tips.map((t, i) => (
                <li key={i} className={`flex ${i % 2 ? "justify-end" : ""}`}>
                  <figure
                    className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm ${
                      i % 2 ? "rounded-br-sm bg-ink text-white" : "rounded-bl-sm border border-line bg-white"
                    }`}
                  >
                    <blockquote>{t.text}</blockquote>
                    <figcaption className={`mt-1 text-xs ${i % 2 ? "text-white/70" : "text-muted"}`}>{t.from}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>
    </>
  );
}
