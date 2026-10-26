import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { modules } from "@/data/modules";
import { programs } from "@/data/curricula";

export default function Home() {
  return (
    <>
      <Hero />

      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6" aria-labelledby="carreras">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 id="carreras" className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
              Creatividad, ciencia y tecnología
            </h2>
            <p className="mt-4 max-w-lg text-lg">
              La FCI forma ingenieros que crean contenido digital, construyen software y diseñan las redes que lo conectan todo.
            </p>
            <ul className="mt-8 space-y-3">
              {programs.map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/curricula?carrera=${p.id}`}
                    className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-4 transition-shadow hover:shadow-[0_12px_30px_-18px_rgb(10_29_94/0.45)]"
                  >
                    <span
                      className="grid size-14 shrink-0 place-items-center rounded-xl font-display text-lg font-extrabold text-ink"
                      style={{ background: p.color }}
                    >
                      {p.id}
                    </span>
                    <span className="min-w-0">
                      <span className="block font-display font-bold text-ink">{p.name}</span>
                      <span className="block text-sm text-muted">
                        {p.semesters} semestres · {p.plan}
                      </span>
                    </span>
                    <ArrowUpRight className="ml-auto shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <figure className="overflow-hidden rounded-[2rem] border border-line bg-sky">
            <Image
              src="/img/carreras.webp"
              alt="Ilustración de las tres carreras de la FCI: IDM, ITCC e ISC"
              width={1600}
              height={1281}
              className="h-auto w-full"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </figure>
        </div>
      </section>

      <section className="border-y border-line bg-white" aria-labelledby="modulos">
        <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
          <h2 id="modulos" className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
            ¿Qué necesitas hoy?
          </h2>
          <ul className="mt-12 grid gap-x-12 md:grid-cols-2">
            {modules.map((m) => (
              <li key={m.href} className="border-t border-line">
                <Link href={m.href} className="group flex items-start gap-5 py-6">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-sky text-itcc transition-colors group-hover:bg-ink group-hover:text-white">
                    <m.icon size={22} aria-hidden />
                  </span>
                  <span>
                    <span className="block font-display text-xl font-bold text-ink">{m.label}</span>
                    <span className="mt-1 block text-muted">{m.description}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-24 sm:px-6 md:grid-cols-[auto_1fr]">
        <Image src="/brand/fci-mark.png" alt="" width={140} height={140} className="mx-auto size-28 md:size-36" />
        <blockquote>
          <p className="font-display text-2xl font-medium leading-snug text-ink sm:text-3xl">
            “En la FCI nos esforzamos por proporcionar una educación de alta calidad, que combine la teoría y la práctica.”
          </p>
          <footer className="mt-5">
            <span className="block font-bold text-ink">Dr. José Alonso Pérez Cruz</span>
            <span className="text-muted">Director de la Facultad de Ciencias de la Información</span>
          </footer>
        </blockquote>
      </section>
    </>
  );
}
