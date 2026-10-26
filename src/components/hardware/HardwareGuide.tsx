"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, ChevronDown, Laptop as LaptopIcon, Monitor, XCircle } from "lucide-react";
import {
  componentLabels,
  faqs,
  glossary,
  guides,
  tierLabels,
  type CareerId,
  type ComponentKey,
  type Tier,
} from "@/data/hardware";
import { defaultLaptop, evaluate, type Laptop, type Status } from "@/lib/laptopCheck";

const careerColor: Record<CareerId, string> = { IDM: "var(--color-idm)", ISC: "var(--color-isc)", ITCC: "var(--color-itcc)" };
const tiers: Tier[] = ["minimo", "recomendado", "ideal"];
const demandLabel = (n: number) => (n >= 5 ? "Crítico" : n === 4 ? "Alto" : n === 3 ? "Medio" : "Bajo");

const sections = [
  ["uso", "Para qué la usarás"],
  ["specs", "Especificaciones"],
  ["revisa", "Revisa tu laptop"],
  ["sistema", "Sistema operativo"],
  ["accesorios", "Accesorios"],
  ["dudas", "Dudas frecuentes"],
] as const;

export function HardwareGuide() {
  const params = useSearchParams();
  const router = useRouter();
  const param = params.get("carrera");
  const initial = guides.find((g) => g.career === param)?.career ?? "IDM";
  const [career, setCareer] = useState<CareerId>(initial);
  const g = guides.find((x) => x.career === career)!;

  const choose = (c: CareerId) => {
    setCareer(c);
    router.replace(`/hardware?carrera=${c}`, { scroll: false });
  };

  return (
    <div>
      {/* Selector de carrera */}
      <div role="tablist" aria-label="¿Qué estudias?" className="grid gap-3 md:grid-cols-3">
        {guides.map((x) => {
          const on = x.career === career;
          return (
            <button
              key={x.career}
              role="tab"
              aria-selected={on}
              onClick={() => choose(x.career)}
              className={`relative flex items-center gap-4 overflow-hidden rounded-2xl border-2 p-4 text-left transition-[border-color,box-shadow,background] ${
                on ? "border-ink bg-white shadow-[0_14px_36px_-22px_rgb(10_29_94/0.6)]" : "border-line bg-white/60 hover:bg-white"
              }`}
            >
              <span
                className="grid size-14 shrink-0 place-items-center rounded-xl font-display text-lg font-extrabold text-ink"
                style={{ background: on ? careerColor[x.career] : "var(--color-sky)" }}
              >
                {x.career}
              </span>
              <span>
                <span className="block font-display font-bold leading-tight text-ink">{x.name}</span>
                <span className="mt-0.5 block text-sm text-muted">{x.focus}</span>
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={career} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          {/* Resumen */}
          <div className="mt-8 grid gap-6 rounded-3xl bg-ink p-6 text-white sm:p-8 lg:grid-cols-[1.6fr_1fr]">
            <div>
              <p className="font-display font-bold" style={{ color: careerColor[career] }}>
                En resumen
              </p>
              <p className="mt-2 text-lg leading-relaxed text-white/90">{g.summary}</p>
            </div>
            <dl className="grid grid-cols-2 gap-3 self-center">
              <div className="rounded-2xl bg-white/10 p-4">
                <dt className="text-xs text-white/60">Presupuesto recomendado</dt>
                <dd className="mt-1 font-display text-lg font-bold">{g.prices.recomendado}</dd>
              </div>
              <div className="rounded-2xl bg-white/10 p-4">
                <dt className="text-xs text-white/60">Sistema sugerido</dt>
                <dd className="mt-1 font-display text-lg font-bold">{g.os.pick}</dd>
              </div>
              <div className="col-span-2 rounded-2xl bg-white/10 p-4">
                <dt className="text-xs text-white/60">Lo más importante</dt>
                <dd className="mt-1 font-display font-bold">
                  {(Object.entries(g.demand) as [ComponentKey, number][])
                    .filter(([, v]) => v === 5)
                    .map(([k]) => componentLabels[k])
                    .join(" · ")}
                </dd>
              </div>
            </dl>
          </div>

          <nav aria-label="En esta guía" className="sticky top-[68px] z-20 -mx-4 mt-6 overflow-x-auto bg-bg/90 px-4 py-3 backdrop-blur sm:mx-0 sm:px-0">
            <ul className="flex gap-2 text-sm">
              {sections.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="block whitespace-nowrap rounded-full border border-line bg-white px-3.5 py-1.5 text-ink hover:border-ink">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Para qué la usarás */}
          <Section id="uso" title="Para qué la vas a usar" intro="Programas reales de tu plan de estudios y en qué semestre empiezas a necesitarlos.">
            <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
              <ol className="relative space-y-3 border-l-2 border-sky-2 pl-6">
                {g.workloads.map((w) => (
                  <li key={w.tool + w.subject} className="relative rounded-2xl border border-line bg-white p-4">
                    <span
                      className="absolute -left-[2.15rem] top-4 grid size-7 place-items-center rounded-full border-2 border-white font-display text-xs font-bold text-ink"
                      style={{ background: careerColor[career] }}
                    >
                      {w.semester}
                    </span>
                    <p className="font-display font-bold text-ink">{w.tool}</p>
                    <p className="text-sm">{w.use}</p>
                    <Link
                      href={`/curricula?carrera=${career}&materia=${encodeURIComponent(w.subject)}`}
                      className="mt-1 inline-block text-sm font-bold text-itcc underline-offset-4 hover:underline"
                    >
                      {w.subject} · {w.semester}.º semestre
                    </Link>
                  </li>
                ))}
              </ol>

              <div className="rounded-3xl border border-line bg-white p-6 lg:sticky lg:top-36 lg:self-start">
                <h3 className="font-display text-lg font-bold text-ink">Qué tanto importa cada componente</h3>
                <ul className="mt-5 space-y-4">
                  {(Object.entries(g.demand) as [ComponentKey, number][]).map(([k, v]) => (
                    <li key={k}>
                      <div className="flex items-baseline justify-between text-sm">
                        <span className="font-bold text-ink">{componentLabels[k]}</span>
                        <span className={v >= 5 ? "font-bold text-isc" : "text-muted"}>{demandLabel(v)}</span>
                      </div>
                      <div className="mt-1.5 grid grid-cols-5 gap-1" aria-hidden>
                        {[1, 2, 3, 4, 5].map((n) => (
                          <motion.span
                            key={n}
                            className="h-2 rounded-full"
                            initial={{ opacity: 0.3 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: n * 0.05 }}
                            style={{ background: n <= v ? careerColor[career] : "var(--color-sky-2)" }}
                          />
                        ))}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Section>

          {/* Especificaciones */}
          <Section id="specs" title="Especificaciones por nivel" intro="El mínimo te deja cursar la carrera; el recomendado es el punto ideal entre precio y rendimiento.">
            <div className="overflow-hidden rounded-3xl border border-line bg-white">
              <div className="hidden grid-cols-[1.3fr_1fr_1fr_1fr] border-b border-line bg-bg text-sm font-bold text-ink md:grid">
                <div className="p-4">Componente</div>
                {tiers.map((t) => (
                  <div key={t} className={`p-4 ${t === "recomendado" ? "bg-sky" : ""}`}>
                    {tierLabels[t]}
                    {t === "recomendado" && <span className="ml-2 rounded-full bg-ink px-2 py-0.5 text-[11px] text-white">Sugerido</span>}
                  </div>
                ))}
              </div>
              {g.specs.map((s) => (
                <div key={s.key} className="grid border-b border-line md:grid-cols-[1.3fr_1fr_1fr_1fr]">
                  <div className="p-4">
                    <p className="font-display font-bold text-ink">{componentLabels[s.key]}</p>
                    <p className="mt-1 text-sm text-muted">{s.why}</p>
                  </div>
                  {tiers.map((t) => (
                    <div key={t} className={`flex gap-2 px-4 pb-3 text-sm md:block md:p-4 ${t === "recomendado" ? "bg-sky/70 font-bold text-ink" : "text-body"}`}>
                      <span className="w-28 shrink-0 text-muted md:hidden">{tierLabels[t]}</span>
                      {s.tiers[t]}
                    </div>
                  ))}
                </div>
              ))}
              <div className="grid bg-bg md:grid-cols-[1.3fr_1fr_1fr_1fr]">
                <div className="p-4 font-display font-bold text-ink">Precio aproximado (MXN)</div>
                {tiers.map((t) => (
                  <div key={t} className={`flex gap-2 px-4 pb-3 font-display font-bold text-ink md:block md:p-4 ${t === "recomendado" ? "bg-sky" : ""}`}>
                    <span className="w-28 shrink-0 font-sans font-normal text-muted md:hidden">{tierLabels[t]}</span>
                    {g.prices[t]}
                  </div>
                ))}
              </div>
            </div>
          </Section>

          {/* Revisa tu laptop */}
          <Section id="revisa" title="Revisa tu laptop" intro="¿Ya tienes computadora o estás viendo un modelo? Marca sus características y te decimos si te alcanza para la carrera.">
            <LaptopChecker career={career} />
          </Section>

          {/* Sistema operativo */}
          <Section id="sistema" title="¿Windows, Mac o Linux?">
            <ul className="grid gap-4 md:grid-cols-3">
              {(
                [
                  ["Windows", g.os.windows, g.os.pick.includes("Windows") || g.os.pick === "Cualquiera"],
                  ["macOS", g.os.mac, g.os.pick === "Cualquiera"],
                  ["Linux", g.os.linux, g.os.pick.includes("Linux") || g.os.pick === "Cualquiera"],
                ] as const
              ).map(([name, text, good]) => (
                <li key={name} className={`rounded-2xl border p-5 ${good ? "border-emerald-300 bg-emerald-50/60" : "border-line bg-white"}`}>
                  <p className="flex items-center justify-between font-display text-lg font-bold text-ink">
                    {name}
                    {good && <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-xs text-white">Recomendado</span>}
                  </p>
                  <p className="mt-2 text-sm">{text}</p>
                </li>
              ))}
            </ul>
          </Section>

          {/* Accesorios */}
          <Section id="accesorios" title="Accesorios que vas a necesitar">
            <ul className="grid gap-3 md:grid-cols-2">
              {g.accessories.map((a) => (
                <li key={a.name} className="flex items-start gap-4 rounded-2xl border border-line bg-white p-4">
                  <span
                    className={`mt-0.5 shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      a.priority === "Indispensable" ? "bg-isc text-white" : a.priority === "Recomendado" ? "bg-idm text-ink" : "bg-sky text-ink"
                    }`}
                  >
                    {a.priority}
                  </span>
                  <span>
                    <span className="block font-bold text-ink">{a.name}</span>
                    <span className="text-sm">{a.why}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Section>
        </motion.div>
      </AnimatePresence>

      {/* Glosario y dudas (comunes a las tres carreras) */}
      <Section id="dudas" title="Dudas frecuentes">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-line bg-white p-5 open:shadow-[0_14px_36px_-26px_rgb(10_29_94/0.5)]">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display font-bold text-ink">
                  {f.q}
                  <ChevronDown size={18} className="shrink-0 transition-transform group-open:rotate-180" aria-hidden />
                </summary>
                <p className="mt-3 text-sm">{f.a}</p>
                {f.href && (
                  <Link href={f.href} className="mt-2 inline-block text-sm font-bold text-itcc underline-offset-4 hover:underline">
                    {f.cta}
                  </Link>
                )}
              </details>
            ))}
          </div>
          <div className="rounded-3xl border border-line bg-white p-6">
            <h3 className="font-display text-lg font-bold text-ink">Glosario</h3>
            <dl className="mt-4 divide-y divide-line">
              {glossary.map((t) => (
                <div key={t.term} className="py-3">
                  <dt className="font-bold text-ink">{t.term}</dt>
                  <dd className="mt-0.5 text-sm">{t.def}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>
    </div>
  );
}

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-t`} className="scroll-mt-36 pt-14">
      <h2 id={`${id}-t`} className="font-display text-3xl font-extrabold tracking-tight text-ink">
        {title}
      </h2>
      {intro && <p className="mt-2 max-w-2xl">{intro}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

// ── Revisa tu laptop ──────────────────────────────────────────

const statusStyle: Record<Status, { icon: typeof CheckCircle2; color: string; bg: string }> = {
  ok: { icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50 ring-emerald-200" },
  warn: { icon: AlertTriangle, color: "text-amber-600", bg: "bg-amber-50 ring-amber-200" },
  fail: { icon: XCircle, color: "text-isc", bg: "bg-red-50 ring-red-200" },
};

function LaptopChecker({ career }: { career: CareerId }) {
  const [l, setL] = useState<Laptop>(defaultLaptop);
  const set = <K extends keyof Laptop>(k: K, v: Laptop[K]) => setL((x) => ({ ...x, [k]: v }));
  const result = evaluate(career, l);
  const V = statusStyle[result.status];

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
      <div className="space-y-5 rounded-3xl border border-line bg-white p-6">
        <Segmented
          label="Tipo de equipo"
          value={l.platform}
          options={[
            ["pc", "Windows / Linux", LaptopIcon],
            ["mac", "Mac con chip Apple", Monitor],
          ]}
          onChange={(v) => set("platform", v)}
        />
        <Segmented label="Núcleos del procesador" value={l.cores} options={[[4, "4"], [6, "6"], [8, "8"], [12, "12 o más"]]} onChange={(v) => set("cores", v)} />
        <Segmented label="Memoria RAM" value={l.ram} options={[[8, "8 GB"], [16, "16 GB"], [32, "32 GB"], [64, "64 GB"]]} onChange={(v) => set("ram", v)} />
        {l.platform === "pc" && (
          <Segmented
            label="Tarjeta gráfica"
            value={l.gpu}
            options={[
              ["integrada", "Integrada"],
              ["nvidia", "NVIDIA dedicada"],
              ["amd", "AMD dedicada"],
            ]}
            onChange={(v) => set("gpu", v)}
          />
        )}
        <Segmented
          label="Tipo de disco"
          value={l.storageType}
          options={[
            ["hdd", "Disco duro"],
            ["sata", "SSD SATA"],
            ["nvme", "SSD NVMe"],
          ]}
          onChange={(v) => set("storageType", v)}
        />
        <Segmented label="Capacidad" value={l.storageGb} options={[[256, "256 GB"], [512, "512 GB"], [1024, "1 TB"], [2048, "2 TB"]]} onChange={(v) => set("storageGb", v)} />
        {career === "IDM" && (
          <Segmented
            label="¿Pantalla 100 % sRGB?"
            value={l.srgb}
            options={[
              ["si", "Sí"],
              ["no", "No"],
              ["nose", "No sé"],
            ]}
            onChange={(v) => set("srgb", v)}
          />
        )}
        {career === "ITCC" && (
          <div className="grid grid-cols-2 gap-4">
            <Segmented label="Puerto Ethernet (RJ45)" value={l.rj45} options={[[true, "Sí"], [false, "No"]]} onChange={(v) => set("rj45", v)} />
            <Segmented label="Puertos USB-A" value={l.usbA} options={[[true, "Sí"], [false, "No"]]} onChange={(v) => set("usbA", v)} />
          </div>
        )}
      </div>

      <div className="lg:sticky lg:top-36 lg:self-start" aria-live="polite">
        <div className={`flex items-center gap-4 rounded-3xl p-6 ring-1 ${V.bg}`}>
          <V.icon size={40} className={`shrink-0 ${V.color}`} aria-hidden />
          <div>
            <p className="text-sm text-muted">Para {career}, tu equipo está…</p>
            <p className="font-display text-2xl font-extrabold text-ink">{result.title}</p>
          </div>
        </div>
        <ul className="mt-4 space-y-2">
          {result.checks.map((c) => {
            const S = statusStyle[c.status];
            return (
              <li key={c.label} className="flex gap-3 rounded-2xl border border-line bg-white p-4">
                <S.icon size={20} className={`mt-0.5 shrink-0 ${S.color}`} aria-hidden />
                <span>
                  <span className="block font-bold text-ink">{c.label}</span>
                  <span className="text-sm">{c.msg}</span>
                </span>
              </li>
            );
          })}
        </ul>
        <p className="mt-3 text-xs text-muted">
          ¿No sabes tus datos? En Windows: Configuración → Sistema → Información. En Mac: menú Apple → Acerca de esta Mac.
        </p>
      </div>
    </div>
  );
}

function Segmented<T extends string | number | boolean>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: (readonly [T, string] | readonly [T, string, typeof Monitor])[];
  onChange: (v: T) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-sm font-bold text-ink">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map(([v, text, Icon]) => {
          const on = v === value;
          return (
            <button
              key={String(v)}
              type="button"
              onClick={() => onChange(v)}
              aria-pressed={on}
              className={`flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-sm transition-colors ${
                on ? "border-ink bg-ink text-white" : "border-line bg-bg text-ink hover:border-ink/50"
              }`}
            >
              {Icon && <Icon size={15} aria-hidden />}
              {text}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
