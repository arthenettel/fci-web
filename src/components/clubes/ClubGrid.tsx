"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { clubs, type ClubArea } from "@/data/community";
import { slug } from "@/data/searchIndex";

const areas: { id: ClubArea; color: string }[] = [
  { id: "Software y datos", color: "var(--color-isc)" },
  { id: "Arte y medios digitales", color: "var(--color-idm)" },
  { id: "Hardware y redes", color: "var(--color-itcc)" },
];

/** Tarjetas que giran al pasar el cursor o al tocarlas (teclado y móvil incluidos). */
export function ClubGrid() {
  const [flipped, setFlipped] = useState<string | null>(null);

  return (
    <div className="space-y-14">
      {areas.map((area) => (
        <section key={area.id} aria-labelledby={`area-${area.id}`}>
          <h2 id={`area-${area.id}`} className="flex items-center gap-3 font-display text-2xl font-extrabold text-ink">
            <span className="h-6 w-1.5 rounded-full" style={{ background: area.color }} aria-hidden />
            {area.id}
          </h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {clubs
              .filter((c) => c.area === area.id)
              .map((c) => {
                const isFlipped = flipped === c.name;
                return (
                  <li
                    key={c.name}
                    id={`club-${slug(c.name)}`}
                    className="h-56 scroll-mt-28 rounded-2xl [perspective:1000px] target:ring-4 target:ring-itcc target:ring-offset-4"
                  >
                    <button
                      type="button"
                      onClick={() => setFlipped(isFlipped ? null : c.name)}
                      onMouseEnter={() => setFlipped(c.name)}
                      onMouseLeave={() => setFlipped(null)}
                      aria-pressed={isFlipped}
                      aria-label={`Club de ${c.name}: ${isFlipped ? "ocultar" : "ver"} ficha`}
                      className="relative size-full text-left"
                    >
                      <motion.div
                        className="relative size-full [transform-style:preserve-3d]"
                        animate={{ rotateY: isFlipped ? 180 : 0 }}
                        transition={{ type: "spring", stiffness: 260, damping: 26 }}
                      >
                        <div className="absolute inset-0 flex flex-col rounded-2xl border border-line bg-white p-6 [backface-visibility:hidden]">
                          <span
                            className="grid size-12 place-items-center rounded-xl text-ink"
                            style={{ background: `color-mix(in srgb, ${area.color} 22%, white)` }}
                          >
                            <c.icon size={24} aria-hidden />
                          </span>
                          <span className="mt-auto block font-display text-xl font-bold leading-tight text-ink">{c.name}</span>
                          <span className="mt-1.5 block text-sm text-muted">{c.about}</span>
                        </div>
                        <div className="absolute inset-0 flex flex-col justify-between rounded-2xl bg-ink p-6 text-white [backface-visibility:hidden] [transform:rotateY(180deg)]">
                          <span className="flex items-center gap-2 font-display text-lg font-bold leading-tight">
                            <c.icon size={20} aria-hidden /> {c.name}
                          </span>
                          <dl className="space-y-1.5 text-sm">
                            {[
                              ["Asesor", c.advisor],
                              ["Estatus", c.status],
                              ["Sede", c.place],
                              ["Horario", c.schedule],
                              ["Créditos AFI", c.afi],
                            ].map(([k, v]) => (
                              <div key={k} className="flex justify-between gap-2 border-b border-white/10 pb-1">
                                <dt className="text-white/60">{k}</dt>
                                <dd className="text-right">{v}</dd>
                              </div>
                            ))}
                          </dl>
                        </div>
                      </motion.div>
                    </button>
                  </li>
                );
              })}
          </ul>
        </section>
      ))}
    </div>
  );
}
