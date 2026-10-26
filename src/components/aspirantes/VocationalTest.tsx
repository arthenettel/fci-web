"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { particleColors, share, type Scores, type ShapeId } from "@/components/three/shapes";
import { careerInfo, questions } from "@/data/vocational";

const AffinityScene = dynamic(() => import("@/components/three/AffinityScene"), {
  ssr: false,
  loading: () => <div className="grid h-full place-items-center text-muted">Preparando…</div>,
});

const IDS: ShapeId[] = ["IDM", "ISC", "ITCC"];

export function VocationalTest() {
  const [answers, setAnswers] = useState<ShapeId[]>([]);
  const step = answers.length;
  const done = step === questions.length;

  const scores = IDS.reduce((acc, id) => ({ ...acc, [id]: answers.filter((a) => a === id).length }), {} as Scores);
  // En empate gana la carrera elegida más recientemente entre las empatadas.
  const max = Math.max(...IDS.map((id) => scores[id]));
  const shares = share(scores);
  const winner = done ? [...answers].reverse().find((a) => scores[a] === max)! : null;

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.1fr]">
      <div className="order-2 lg:order-1">
        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center gap-3">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-sky-2" role="progressbar" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={step}>
                  <motion.div className="h-full rounded-full bg-ink" animate={{ width: `${(step / questions.length) * 100}%` }} />
                </div>
                <span className="text-sm font-bold text-muted">
                  {step + 1} / {questions.length}
                </span>
              </div>
              <h2 className="mt-6 font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl">{questions[step].prompt}</h2>
              <ul className="mt-6 space-y-3">
                {questions[step].options.map((o) => (
                  <li key={o.text}>
                    <button
                      type="button"
                      onClick={() => setAnswers((a) => [...a, o.career])}
                      className="w-full rounded-2xl border-2 border-line bg-white px-5 py-4 text-left text-lg text-ink transition-[border-color,transform] hover:-translate-y-0.5 hover:border-ink"
                    >
                      {o.text}
                    </button>
                  </li>
                ))}
              </ul>
              {step > 0 && (
                <button
                  type="button"
                  onClick={() => setAnswers((a) => a.slice(0, -1))}
                  className="mt-5 flex items-center gap-1.5 text-sm font-bold text-muted hover:text-ink"
                >
                  <ArrowLeft size={16} aria-hidden /> Pregunta anterior
                </button>
              )}
            </motion.div>
          ) : (
            <motion.div key="result" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} aria-live="polite">
              <p className="font-display font-bold text-muted">Tu mayor afinidad es</p>
              <h2 className="mt-1 font-display text-5xl font-extrabold tracking-tight sm:text-6xl" style={{ color: particleColors[winner!] }}>
                {winner}
              </h2>
              <p className="mt-2 font-display text-xl font-bold text-ink">{careerInfo[winner!].name}</p>
              <p className="mt-3 max-w-lg text-lg">{careerInfo[winner!].pitch}</p>

              <dl className="mt-6 space-y-2.5">
                {IDS.map((id) => {
                  const pct = Math.round((scores[id] / questions.length) * 100);
                  return (
                    <div key={id} className="grid grid-cols-[3.5rem_1fr_3rem] items-center gap-3">
                      <dt className="font-display font-bold text-ink">{id}</dt>
                      <dd className="h-3 overflow-hidden rounded-full bg-sky-2">
                        <motion.span
                          className="block h-full rounded-full"
                          style={{ background: particleColors[id] }}
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ delay: 0.6, duration: 0.8 }}
                        />
                      </dd>
                      <dd className="text-right text-sm font-bold text-muted">{pct} %</dd>
                    </div>
                  );
                })}
              </dl>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={`/curricula?carrera=${winner}`} className="rounded-full bg-ink px-6 py-3 font-bold text-white">
                  Ver mapa curricular de {winner}
                </Link>
                <Link href="/clubes" className="rounded-full border-2 border-ink/15 bg-white px-6 py-3 font-bold text-ink hover:border-ink">
                  Explorar clubes
                </Link>
                <button
                  type="button"
                  onClick={() => setAnswers([])}
                  className="flex items-center gap-2 rounded-full px-4 py-3 font-bold text-muted hover:text-ink"
                >
                  <RotateCcw size={16} aria-hidden /> Repetir
                </button>
              </div>
              <p className="mt-6 text-sm text-muted">
                Resultado orientativo. Para una decisión informada, platica con estudiantes y docentes de cada carrera.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="relative order-1 h-[44vh] min-h-[320px] lg:order-2 lg:h-[64vh]">
        <div className="absolute inset-[6%] rounded-full bg-white/80 blur-2xl" aria-hidden />
        <div className="relative h-full" aria-label="Visualización de tu afinidad con cada carrera" role="img">
          <AffinityScene scores={scores} result={winner} />
        </div>
        {!done && (
          <ul className="absolute inset-x-0 bottom-0 flex justify-center gap-2" aria-label="Afinidad actual">
            {IDS.map((id) => (
              <li key={id} className="flex items-center gap-2 rounded-full bg-white px-3 py-1.5 font-display text-sm font-bold text-ink shadow-md">
                <span className="size-2.5 rounded-full" style={{ background: particleColors[id] }} aria-hidden />
                {id} · {Math.round(shares[id] * 100)} %
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
