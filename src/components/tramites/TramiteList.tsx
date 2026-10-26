"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, FileText, UserRound } from "lucide-react";
import { tramites } from "@/data/tramites";

export function TramiteList() {
  const params = useSearchParams();
  const linked = params.get("t");
  const [open, setOpen] = useState<string | null>(linked ?? tramites[0].id);

  // Enlace directo desde el buscador: /tramites?t=servicio-social
  const [lastLinked, setLastLinked] = useState(linked);
  if (linked !== lastLinked) {
    setLastLinked(linked);
    if (linked) setOpen(linked);
  }

  return (
    <ul className="space-y-3">
      {tramites.map((t, n) => {
        const isOpen = open === t.id;
        return (
          <li
            key={t.id}
            id={`tramite-${t.id}`}
            className={`scroll-mt-24 overflow-hidden rounded-2xl border bg-white transition-shadow ${
              isOpen ? "border-ink/20 shadow-[0_14px_40px_-24px_rgb(10_29_94/0.5)]" : "border-line"
            }`}
          >
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : t.id)}
                aria-expanded={isOpen}
                aria-controls={`panel-${t.id}`}
                className="flex w-full items-center gap-4 px-5 py-4 text-left sm:px-6"
              >
                <span
                  className={`grid size-10 shrink-0 place-items-center rounded-xl font-display font-bold transition-colors ${
                    isOpen ? "bg-ink text-white" : "bg-sky text-ink"
                  }`}
                >
                  {n + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-lg font-bold text-ink sm:text-xl">{t.title}</span>
                  <span className="text-sm text-muted">{t.when}</span>
                </span>
                <ChevronDown
                  className={`shrink-0 text-ink transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                  aria-hidden
                />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`panel-${t.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="grid gap-8 border-t border-line px-5 py-6 sm:px-6 md:grid-cols-[1.6fr_1fr]">
                    <ol className="relative space-y-5 border-l-2 border-sky-2 pl-7">
                      {t.steps.map((step, i) => (
                        <li key={i} className="relative">
                          <span className="absolute -left-[2.35rem] grid size-6 place-items-center rounded-full border-2 border-white bg-itcc text-xs font-bold text-white">
                            {i + 1}
                          </span>
                          <p>{step}</p>
                        </li>
                      ))}
                    </ol>
                    <div className="space-y-5 rounded-2xl bg-bg p-4 text-sm">
                      <div>
                        <p className="mb-2 flex items-center gap-2 font-bold text-ink">
                          <FileText size={16} aria-hidden /> Documentos
                        </p>
                        <ul className="flex flex-wrap gap-2">
                          {t.docs.map((d) => (
                            <li key={d} className="rounded-md border border-line bg-white px-2.5 py-1">
                              {d}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="mb-1 flex items-center gap-2 font-bold text-ink">
                          <UserRound size={16} aria-hidden /> Dónde acudir
                        </p>
                        <p>{t.contact}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
