"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, FileImage, Lock, Map as MapIcon, RotateCcw, TrendingUp, Wrench } from "lucide-react";
import { levelInfo, programs, toolsFor, type Level, type Program, type Subject } from "@/data/curricula";
import { setProgress, subjectKey, useProgress } from "@/hooks/useProgress";

const levelHeader: Record<Level, string> = {
  Básico: levelInfo.B.color,
  Profesionalizante: levelInfo.P.color,
  Terminal: levelInfo.T.color,
};

/** Porcentaje de créditos requerido para iniciar el servicio social. */
const SERVICIO_SOCIAL_PCT = 70;

type Mode = "explorar" | "avance";

function fromParams(params: URLSearchParams) {
  const program = programs.find((p) => p.id === params.get("carrera")) ?? programs[0];
  const materia = params.get("materia");
  const subject = materia ? (program.subjects.find((s) => s.name === materia) ?? null) : null;
  return { program, subject };
}

export function CurriculumMap() {
  const params = useSearchParams();
  const router = useRouter();
  const search = params.toString();
  const initial = fromParams(params);

  const [programId, setProgramId] = useState(initial.program.id);
  const [selected, setSelected] = useState<Subject | null>(initial.subject);
  const [mode, setMode] = useState<Mode>("explorar");

  // Si el URL cambia (p. ej. desde el buscador global), sincronizamos la selección.
  const [lastSearch, setLastSearch] = useState(search);
  if (search !== lastSearch) {
    setLastSearch(search);
    const next = fromParams(params);
    setProgramId(next.program.id);
    if (next.subject) {
      setSelected(next.subject);
      setMode("explorar");
    }
  }

  const program = programs.find((p) => p.id === programId)!;
  const approvedKeys = useProgress(program.id);

  const choose = (id: Program["id"]) => {
    setProgramId(id);
    setSelected(null);
    router.replace(`/curricula?carrera=${id}`, { scroll: false });
  };

  const bySem = useMemo(
    () => Array.from({ length: program.semesters }, (_, i) => program.subjects.filter((s) => s.semester === i + 1)),
    [program],
  );
  const totalCredits = program.subjects.reduce((a, s) => a + s.credits, 0);

  // ── Avance ──
  const approved = useMemo(() => new Set(approvedKeys), [approvedKeys]);
  const approvedNames = useMemo(
    () => new Set(program.subjects.filter((s) => approved.has(subjectKey(s))).map((s) => s.name)),
    [program, approved],
  );
  const needsOf = (s: Subject) => program.req.filter(([, b]) => b === s.name).map(([a]) => a);
  const isApproved = (s: Subject) => approved.has(subjectKey(s));
  const isBlocked = (s: Subject) => !isApproved(s) && needsOf(s).some((n) => !approvedNames.has(n));
  const pending = program.subjects.filter((s) => !isApproved(s));
  const done = program.subjects.filter(isApproved);
  const highest = done.length ? Math.max(...done.map((s) => s.semester)) : 0;
  // Semestre actual: el siguiente al más alto con materias aprobadas.
  const current = pending.length ? Math.min(program.semesters, highest + 1) : null;
  const behind = current ? pending.filter((s) => s.semester < current) : [];
  const available = pending.filter((s) => !isBlocked(s));
  const suggested = current ? available.filter((s) => s.semester <= current) : [];
  const creditsDone = program.subjects.filter(isApproved).reduce((a, s) => a + s.credits, 0);
  const pct = totalCredits ? Math.round((creditsDone / totalCredits) * 100) : 0;
  const creditsForSS = Math.ceil((totalCredits * SERVICIO_SOCIAL_PCT) / 100);

  const toggle = (s: Subject) => {
    const k = subjectKey(s);
    setProgress(program.id, isApproved(s) ? approvedKeys.filter((x) => x !== k) : [...approvedKeys, k]);
  };
  const markUntil = (sem: number) =>
    setProgress(
      program.id,
      program.subjects.filter((s) => s.semester <= sem).map(subjectKey),
    );

  // ── Explorar ──
  const needs = selected ? needsOf(selected) : [];
  const opens = selected ? program.req.filter(([a]) => a === selected.name).map(([, b]) => b) : [];
  const related = new Set([...needs, ...opens]);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div role="tablist" aria-label="Carrera" className="flex flex-wrap gap-2">
          {programs.map((p) => {
            const on = p.id === programId;
            return (
              <button
                key={p.id}
                role="tab"
                aria-selected={on}
                onClick={() => choose(p.id)}
                className={`rounded-full border-2 px-5 py-2 font-display font-bold transition-colors ${
                  on ? "border-transparent text-ink" : "border-line bg-white text-muted hover:text-ink"
                }`}
                style={on ? { background: p.color } : undefined}
              >
                {p.id}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-2">
          <div className="flex rounded-full border border-line bg-white p-1" role="group" aria-label="Modo">
            {(
              [
                ["explorar", "Explorar", MapIcon],
                ["avance", "Mi avance", TrendingUp],
              ] as const
            ).map(([m, label, Icon]) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                aria-pressed={mode === m}
                className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-bold transition-colors ${
                  mode === m ? "bg-ink text-white" : "text-muted hover:text-ink"
                }`}
              >
                <Icon size={15} aria-hidden /> {label}
              </button>
            ))}
          </div>
          <a
            href={program.malla}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm font-bold text-ink hover:border-ink"
          >
            <FileImage size={16} aria-hidden /> Malla oficial
          </a>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-baseline gap-x-6 gap-y-1">
        <h2 className="font-display text-2xl font-extrabold text-ink">{program.name}</h2>
        <p className="text-muted">
          {program.plan} · {program.semesters} semestres · {totalCredits} créditos
        </p>
      </div>

      {mode === "avance" ? (
        <p className="mt-3 rounded-xl bg-sky px-4 py-2.5 text-sm text-ink">
          Toca las materias que ya aprobaste. Las que se iluminan en verde son las que puedes cursar; las del candado
          requieren una materia previa.
        </p>
      ) : (
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
          {Object.values(levelInfo).map((l) => (
            <li key={l.label} className="flex items-center gap-2">
              <span className="size-3 rounded-sm" style={{ background: l.color }} aria-hidden />
              {l.label}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_20rem]">
        <div className="overflow-x-auto rounded-3xl border border-line bg-white p-4">
          <div className="flex min-w-max gap-3">
            {(Object.keys(program.levels) as Level[]).map((lvl) => {
              const [a, b] = program.levels[lvl];
              return (
                <section key={lvl} aria-label={`Nivel ${lvl}`}>
                  <h3 className="rounded-lg px-3 py-1.5 text-center font-display text-sm font-bold text-ink" style={{ background: levelHeader[lvl] }}>
                    Nivel {lvl}
                  </h3>
                  <div className="mt-2 flex gap-3">
                    {bySem.slice(a - 1, b).map((subjects, k) => {
                      const sem = a + k;
                      return (
                        <div key={sem} className="w-44">
                          <p className="mb-2 rounded-md bg-ink py-1 text-center font-display text-sm font-bold text-white">{sem}</p>
                          <ul className="space-y-2">
                            {subjects.map((s) =>
                              mode === "avance" ? (
                                <ProgressCell
                                  key={s.name}
                                  subject={s}
                                  approved={isApproved(s)}
                                  blocked={isBlocked(s)}
                                  suggested={suggested.includes(s)}
                                  onToggle={() => toggle(s)}
                                />
                              ) : (
                                <ExploreCell
                                  key={s.name}
                                  subject={s}
                                  on={selected?.name === s.name && selected.semester === s.semester}
                                  related={related.has(s.name)}
                                  dim={!!selected}
                                  onClick={() => setSelected(selected?.name === s.name && selected.semester === s.semester ? null : s)}
                                />
                              ),
                            )}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </div>

        <div className="xl:sticky xl:top-24 xl:self-start">
          {mode === "avance" ? (
            <div className="overflow-hidden rounded-3xl border border-line bg-white">
              <div className="flex items-center gap-5 p-5">
                <ProgressRing pct={pct} color={program.color} />
                <div>
                  <p className="font-display text-3xl font-extrabold text-ink">{pct} %</p>
                  <p className="text-sm text-muted">
                    {creditsDone} de {totalCredits} créditos
                  </p>
                  <p className="mt-1 text-sm font-bold text-ink">
                    {current ? `Vas en ${current}.º semestre` : "¡Plan completo!"}
                  </p>
                  {behind.length > 0 && (
                    <p className="text-xs font-bold text-isc">
                      {behind.length} {behind.length === 1 ? "materia rezagada" : "materias rezagadas"}
                    </p>
                  )}
                </div>
              </div>

              <div className={`mx-5 rounded-xl px-4 py-3 text-sm ${creditsDone >= creditsForSS ? "bg-emerald-50 text-emerald-800" : "bg-bg"}`}>
                <p className="font-bold">Servicio social</p>
                {creditsDone >= creditsForSS ? (
                  <p>Ya cubres el {SERVICIO_SOCIAL_PCT} % de créditos: puedes iniciar el trámite.</p>
                ) : (
                  <p>
                    Te faltan {creditsForSS - creditsDone} créditos para llegar al {SERVICIO_SOCIAL_PCT} %.
                  </p>
                )}
              </div>

              <div className="p-5">
                <p className="font-display font-bold text-ink">Puedes cursar</p>
                {suggested.length ? (
                  <ul className="mt-2 space-y-1.5 text-sm">
                    {suggested.slice(0, 9).map((s) => (
                      <li key={subjectKey(s)} className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-2">
                          <span className="size-2 shrink-0 rounded-full bg-emerald-500" aria-hidden />
                          {s.name}
                        </span>
                        <span className={`text-xs ${current && s.semester < current ? "font-bold text-isc" : "text-muted"}`}>{s.semester}.º</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-sm text-muted">Nada pendiente.</p>
                )}

                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
                  <label className="flex items-center gap-2 text-sm text-ink">
                    Marcar hasta
                    <select
                      defaultValue=""
                      onChange={(e) => {
                        if (e.target.value) markUntil(Number(e.target.value));
                        e.target.value = "";
                      }}
                      className="rounded-lg border border-line bg-bg px-2 py-1.5"
                    >
                      <option value="" disabled>
                        semestre…
                      </option>
                      {Array.from({ length: program.semesters }, (_, i) => (
                        <option key={i} value={i + 1}>
                          {i + 1}.º
                        </option>
                      ))}
                    </select>
                  </label>
                  <button
                    type="button"
                    onClick={() => setProgress(program.id, [])}
                    className="ml-auto flex items-center gap-1.5 text-sm font-bold text-muted hover:text-isc"
                  >
                    <RotateCcw size={14} aria-hidden /> Reiniciar
                  </button>
                </div>
                <p className="mt-3 text-xs text-muted">Tu avance se guarda solo en este navegador. Es una guía; tu kárdex oficial está en el portal del estudiante.</p>
              </div>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              {selected ? (
                <SubjectDetail key={selected.name + selected.semester} subject={selected} needs={needs} opens={opens} />
              ) : (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-3xl border-2 border-dashed border-line p-6 text-muted">
                  Elige una materia para ver sus horas, créditos, seriación y herramientas sugeridas. O cambia a{" "}
                  <button type="button" onClick={() => setMode("avance")} className="font-bold text-itcc underline underline-offset-4">
                    Mi avance
                  </button>{" "}
                  para planear tu carrera.
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>
      </div>
    </div>
  );
}

function ExploreCell({
  subject: s,
  on,
  related,
  dim,
  onClick,
}: {
  subject: Subject;
  on: boolean;
  related: boolean;
  dim: boolean;
  onClick: () => void;
}) {
  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        aria-pressed={on}
        className={`relative w-full overflow-hidden rounded-lg border py-2 pl-3.5 pr-2 text-left text-[13px] leading-snug transition-[opacity,box-shadow,border-color] ${
          on
            ? "border-ink shadow-[0_0_0_2px_var(--color-ink)]"
            : related
              ? "border-itcc shadow-[0_0_0_2px_var(--color-itcc)]"
              : "border-line hover:border-ink/40"
        } ${dim && !on && !related ? "opacity-35" : ""}`}
      >
        <span className="absolute inset-y-0 left-0 w-1.5" style={{ background: levelInfo[s.level].color }} aria-hidden />
        <span className="block font-bold text-ink">{s.name}</span>
        <span className="mt-0.5 block text-xs text-muted">{s.credits > 0 ? `${s.credits} créditos` : "Extracurricular"}</span>
      </button>
    </li>
  );
}

function ProgressCell({
  subject: s,
  approved,
  blocked,
  suggested,
  onToggle,
}: {
  subject: Subject;
  approved: boolean;
  blocked: boolean;
  suggested: boolean;
  onToggle: () => void;
}) {
  return (
    <li>
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={approved}
        aria-label={`${s.name}: ${approved ? "aprobada" : blocked ? "bloqueada por seriación" : "pendiente"}`}
        className={`relative w-full overflow-hidden rounded-lg border py-2 pl-3.5 pr-7 text-left text-[13px] leading-snug transition-[background,border-color,opacity,box-shadow] ${
          approved
            ? "border-transparent text-ink"
            : suggested
              ? "border-emerald-500 bg-emerald-50 shadow-[0_0_0_1px_var(--color-emerald-500,#10b981)]"
              : blocked
                ? "border-line opacity-50"
                : "border-line hover:border-ink/40"
        }`}
        style={approved ? { background: `color-mix(in srgb, ${levelInfo[s.level].color} 35%, white)` } : undefined}
      >
        <span className="absolute inset-y-0 left-0 w-1.5" style={{ background: levelInfo[s.level].color }} aria-hidden />
        <span className="block font-bold text-ink">{s.name}</span>
        <span className="mt-0.5 block text-xs text-muted">{s.credits > 0 ? `${s.credits} créditos` : "Extracurricular"}</span>
        <span className="absolute right-2 top-2" aria-hidden>
          {approved ? (
            <span className="grid size-4 place-items-center rounded-full bg-ink text-white">
              <Check size={11} strokeWidth={3} />
            </span>
          ) : blocked ? (
            <Lock size={13} className="text-muted" />
          ) : null}
        </span>
      </button>
    </li>
  );
}

function ProgressRing({ pct, color }: { pct: number; color: string }) {
  const r = 34;
  const c = 2 * Math.PI * r;
  return (
    <svg width="84" height="84" viewBox="0 0 84 84" className="shrink-0 -rotate-90" aria-hidden>
      <circle cx="42" cy="42" r={r} fill="none" stroke="var(--color-sky-2)" strokeWidth="10" />
      <motion.circle
        cx="42"
        cy="42"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray={c}
        animate={{ strokeDashoffset: c * (1 - pct / 100) }}
        initial={false}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

function SubjectDetail({ subject, needs, opens }: { subject: Subject; needs: string[]; opens: string[] }) {
  const tools = toolsFor(subject.name);
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="overflow-hidden rounded-3xl border border-line bg-white"
      aria-live="polite"
    >
      <div className="h-2" style={{ background: levelInfo[subject.level].color }} />
      <div className="p-5">
        <p className="text-sm text-muted">
          Semestre {subject.semester} · {levelInfo[subject.level].label}
        </p>
        <h3 className="mt-1 font-display text-2xl font-extrabold leading-tight text-ink">{subject.name}</h3>

        <dl className="mt-4 grid grid-cols-5 gap-1.5 text-center">
          {[
            ["HT", subject.ht],
            ["HP", subject.hp],
            ["HTI", subject.hti],
            ["TH", subject.ht + subject.hp + subject.hti],
            ["C", subject.credits],
          ].map(([k, v]) => (
            <div key={k} className={`rounded-lg py-2 ${k === "C" ? "bg-ink text-white" : "bg-sky text-ink"}`}>
              <dt className="text-[11px] opacity-70">{k}</dt>
              <dd className="font-display font-bold">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-xs text-muted">Horas teóricas, prácticas, de trabajo independiente, total y créditos.</p>

        {needs.length > 0 && (
          <div className="mt-5">
            <p className="flex items-center gap-1.5 text-sm font-bold text-ink">
              <ArrowLeft size={15} aria-hidden /> Requiere
            </p>
            <ul className="mt-1 text-sm text-body">{needs.map((n) => <li key={n}>{n}</li>)}</ul>
          </div>
        )}
        {opens.length > 0 && (
          <div className="mt-4">
            <p className="flex items-center gap-1.5 text-sm font-bold text-ink">
              Abre <ArrowRight size={15} aria-hidden />
            </p>
            <ul className="mt-1 text-sm text-body">{opens.map((n) => <li key={n}>{n}</li>)}</ul>
          </div>
        )}
        {tools.length > 0 && (
          <div className="mt-5">
            <p className="flex items-center gap-1.5 text-sm font-bold text-ink">
              <Wrench size={15} aria-hidden /> Herramientas sugeridas
            </p>
            <ul className="mt-2 flex flex-wrap gap-1.5 text-xs">
              {tools.map((t) => (
                <li key={t} className="rounded-md bg-sky px-2 py-1 text-ink">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </motion.div>
  );
}
