"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { particleColors, type ShapeId } from "@/components/three/shapes";
import { Ribbons } from "@/components/decor/Ribbons";

const ParticleMorph = dynamic(() => import("@/components/three/ParticleMorph"), { ssr: false });

const careers: { id: ShapeId; verb: string; name: string; detail: string }[] = [
  {
    id: "IDM",
    verb: "Diseña.",
    name: "Ingeniería en Diseño Multimedia",
    detail: "Videojuegos, animación 3D, realidad virtual, audio y video.",
  },
  {
    id: "ISC",
    verb: "Programa.",
    name: "Ingeniería en Sistemas Computacionales",
    detail: "Desarrollo de software, bases de datos y arquitectura de sistemas.",
  },
  {
    id: "ITCC",
    verb: "Conecta.",
    name: "Ingeniería en Tecnologías de Cómputo y Comunicaciones",
    detail: "Redes, telecomunicaciones, sistemas embebidos e IoT.",
  },
];

export function Hero() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || reduce) return;
    const id = setInterval(() => setActive((i) => (i + 1) % careers.length), 4500);
    return () => clearInterval(id);
  }, [paused, reduce]);

  const current = careers[active];
  const pick = (i: number) => {
    setActive(i);
    setPaused(true);
  };

  return (
    <section className="relative -mt-[68px] overflow-hidden bg-[linear-gradient(180deg,var(--color-sky)_0%,var(--color-bg)_100%)] pt-[68px]">
      <div className="circuit pointer-events-none absolute inset-0 opacity-70" />
      <Ribbons className="absolute -left-48 bottom-[-35%] h-[80%] w-[70%] opacity-35" />

      <div className="relative mx-auto grid min-h-[calc(100svh-68px)] max-w-7xl items-center gap-6 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_1fr]">
        <div className="relative z-10">
          <p className="font-display text-lg font-bold text-ink sm:text-xl">Crea e innova en la FCI</p>
          <p className="text-muted">Facultad de Ciencias de la Información · Universidad Autónoma del Carmen</p>

          <h1
            className="mt-6 font-display text-[clamp(3.2rem,8.5vw,7rem)] font-extrabold leading-[0.92] tracking-[-0.035em]"
            onMouseLeave={() => setPaused(false)}
          >
            {careers.map((c, i) => (
              <span key={c.id} className="block overflow-hidden pb-[0.05em]">
                <motion.span
                  className="block w-fit cursor-default"
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.1 + i * 0.12, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  onMouseEnter={() => pick(i)}
                >
                  <span
                    className="transition-colors duration-500"
                    style={{ color: i === active ? particleColors[c.id] : "rgb(10 29 94 / 0.14)" }}
                  >
                    {c.verb}
                  </span>
                </motion.span>
              </span>
            ))}
          </h1>

          <div className="mt-7 min-h-[4.5rem] max-w-lg" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.p
                key={current.id}
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="text-lg leading-relaxed"
              >
                <span className="font-bold text-ink">{current.name}.</span> {current.detail}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="mt-4 flex gap-2" role="tablist" aria-label="Carreras">
            {careers.map((c, i) => (
              <button key={c.id} role="tab" aria-selected={i === active} aria-label={c.name} onClick={() => pick(i)} className="py-2">
                <span
                  className="block h-1.5 rounded-full transition-all duration-500"
                  style={{ width: i === active ? 48 : 20, background: i === active ? particleColors[c.id] : "rgb(10 29 94 / 0.15)" }}
                />
              </button>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={`/curricula?carrera=${current.id}`}
              className="rounded-full bg-ink px-6 py-3 font-bold text-white transition-transform hover:-translate-y-0.5"
            >
              Conoce {current.id}
            </Link>
            <Link
              href="/tramites"
              className="rounded-full border-2 border-ink/15 bg-white px-6 py-3 font-bold text-ink transition-colors hover:border-ink"
            >
              Ya soy estudiante
            </Link>
          </div>
          <p className="mt-5 text-muted">
            ¿No sabes cuál elegir?{" "}
            <Link href="/aspirantes" className="font-bold text-itcc underline underline-offset-4 hover:text-ink">
              Haz el test vocacional
            </Link>
          </p>
        </div>

        <div className="relative -order-1 h-[38vh] min-h-[300px] lg:order-none lg:h-[70vh]">
          <div className="absolute inset-[6%] rounded-full bg-white/80 blur-2xl" aria-hidden />
          <div className="absolute inset-[14%] rounded-full border border-dashed border-sky-2" aria-hidden />
          <ParticleMorph shape={current.id} />
        </div>
      </div>
    </section>
  );
}
