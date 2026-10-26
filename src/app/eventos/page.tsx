import type { Metadata } from "next";
import { Award as AwardIcon } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { awards, events } from "@/data/community";

export const metadata: Metadata = { title: "Eventos y logros" };

const month = new Intl.DateTimeFormat("es-MX", { month: "long", year: "numeric", timeZone: "UTC" });
const day = new Intl.DateTimeFormat("es-MX", { day: "numeric", timeZone: "UTC" });
const weekday = new Intl.DateTimeFormat("es-MX", { weekday: "short", timeZone: "UTC" });

const levelColor = {
  Institucional: "var(--color-sky-2)",
  Estatal: "var(--color-prof)",
  Nacional: "var(--color-itcc)",
  Internacional: "var(--color-idm)",
} as const;

export default function EventosPage() {
  const byMonth = Object.entries(
    events.reduce<Record<string, typeof events>>((acc, e) => {
      const key = month.format(new Date(e.date));
      (acc[key] ??= []).push(e);
      return acc;
    }, {}),
  );

  return (
    <>
      <PageHeader
        title="Muro de honor"
        intro="Los logros de la FCI en hackathons, ACM-ICPC, robótica, animación y retos CTF, y los eventos que vienen."
        accent="var(--color-idm)"
      />

      <section aria-labelledby="hall" className="overflow-hidden border-b border-line bg-white py-14">
        <h2 id="hall" className="mx-auto max-w-7xl px-4 font-display text-2xl font-extrabold text-ink sm:px-6">
          Reconocimientos
        </h2>
        <div className="mt-8 flex w-max gap-5 motion-safe:animate-[marquee_45s_linear_infinite] hover:[animation-play-state:paused]">
          {[...awards, ...awards].map((a, i) => (
            <figure
              key={i}
              aria-hidden={i >= awards.length}
              className="w-72 shrink-0 rounded-2xl border border-line bg-bg p-6"
            >
              <div className="flex items-center justify-between">
                <span className="grid size-11 place-items-center rounded-xl bg-idm text-ink">
                  <AwardIcon size={22} aria-hidden />
                </span>
                <span className="rounded-full px-2.5 py-0.5 text-xs font-bold text-ink" style={{ background: levelColor[a.level] }}>
                  {a.level}
                </span>
              </div>
              <p className="mt-4 font-display text-xl font-bold text-ink">{a.contest}</p>
              <p className="mt-1">{a.result}</p>
              <figcaption className="mt-3 text-sm text-muted">
                {a.team} · {a.year}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mx-auto mt-6 max-w-7xl px-4 text-sm text-muted sm:px-6">
          Fichas listas para registrar concursos, nivel, lugar, integrantes y docentes asesores.
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6" aria-labelledby="cartelera">
        <h2 id="cartelera" className="font-display text-4xl font-extrabold text-ink">
          Cartelera
        </h2>
        <p className="mt-2 text-muted">Fechas tentativas.</p>
        <ol className="mt-10 space-y-10">
          {byMonth.map(([m, list]) => (
            <li key={m}>
              <h3 className="font-display font-bold capitalize text-itcc">{m}</h3>
              <ul className="mt-3 space-y-3">
                {list.map((e) => (
                  <li key={e.title} className="flex items-center gap-5 rounded-2xl border border-line bg-white p-4">
                    <time dateTime={e.date} className="grid w-16 shrink-0 place-items-center rounded-xl bg-ink py-2 text-white">
                      <span className="font-display text-2xl font-extrabold leading-none">{day.format(new Date(e.date))}</span>
                      <span className="text-xs capitalize text-white/70">{weekday.format(new Date(e.date))}</span>
                    </time>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-lg font-bold text-ink">{e.title}</span>
                      <span className="text-sm text-muted">
                        {e.place} · {e.benefit}
                      </span>
                    </span>
                    <span className="hidden rounded-full bg-sky px-3 py-1 text-xs font-bold text-ink sm:block">{e.kind}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
