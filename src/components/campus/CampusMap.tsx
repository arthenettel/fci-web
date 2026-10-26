"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Activity, ArrowLeftRight, ChevronLeft, ChevronRight, Navigation, Pause, Play, Search, Sparkles, X } from "lucide-react";
import { LOBBY_ID, floors, kindStyle, routeBetween, rooms } from "@/data/building";
import { dayNames, fmtHour, schedules, statusAt, type RoomStatus } from "@/data/schedule";
import { useNow } from "@/hooks/useNow";
import { tourStops } from "@/data/tour";
import { RoomCard } from "./RoomCard";

const CampusScene = dynamic(() => import("./CampusScene"), {
  ssr: false,
  loading: () => <div className="grid h-full place-items-center text-muted">Cargando edificio…</div>,
});

const norm = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export function CampusMap() {
  const params = useSearchParams();
  const router = useRouter();
  // Enlace directo (p. ej. desde el QR de la puerta): /infraestructura?sala=lab216
  const linked = rooms.find((r) => r.id === params.get("sala")) ?? null;

  const [activeFloor, setActiveFloor] = useState<number | null>(linked?.floor ?? null);
  const [selectedId, setSelectedId] = useState<string | null>(linked?.id ?? null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [routeOn, setRouteOn] = useState(false);
  const [originId, setOriginId] = useState(LOBBY_ID);
  const [tour, setTour] = useState<number | null>(null);
  const [playing, setPlaying] = useState(true);
  const stop = tour !== null ? tourStops[tour] : null;

  // Avance automático de la visita guiada; se detiene en la última parada.
  useEffect(() => {
    if (tour === null || !playing) return;
    const id = setTimeout(() => {
      if (tour < tourStops.length - 1) setTour(tour + 1);
      else setPlaying(false);
    }, 7000);
    return () => clearTimeout(id);
  }, [tour, playing]);

  const startTour = () => {
    setRouteOn(false);
    setTour(0);
    setPlaying(true);
  };
  const [availabilityOn, setAvailabilityOn] = useState(false);
  const [custom, setCustom] = useState<{ day: number; hour: number } | null>(null);

  // Si el URL cambia estando en esta página (p. ej. desde el buscador global), mostramos esa sala.
  const [lastLinked, setLastLinked] = useState(linked?.id ?? null);
  if ((linked?.id ?? null) !== lastLinked) {
    setLastLinked(linked?.id ?? null);
    if (linked && linked.id !== selectedId) {
      setSelectedId(linked.id);
      setActiveFloor(linked.floor);
      setRouteOn(false);
      setTour(null);
    }
  }

  const now = useNow();
  const clock = useMemo(() => {
    if (custom) return custom;
    if (!now) return null;
    const d = new Date(now);
    return { day: d.getDay(), hour: d.getHours() + d.getMinutes() / 60 };
  }, [custom, now]);

  const selected = rooms.find((r) => r.id === selectedId) ?? null;
  const origin = rooms.find((r) => r.id === originId)!;
  const route = selected ? routeBetween(origin, selected) : null;
  // Con la ruta visible mostramos hasta el piso más alto del trayecto para no ocultar el origen.
  const sceneFloor = routeOn && route && selected ? Math.max(origin.floor, selected.floor) : activeFloor;

  const statuses = useMemo(() => {
    if (!clock) return new Map<string, RoomStatus>();
    const m = new Map<string, RoomStatus>();
    for (const id of Object.keys(schedules)) {
      const s = statusAt(id, clock.day, clock.hour);
      if (s) m.set(id, s);
    }
    return m;
  }, [clock]);

  // Buscar por nombre, apodo o software: "unity" resalta los labs que lo tienen.
  const matches = useMemo(() => {
    const q = norm(query.trim());
    if (!q) return null;
    return new Set(
      rooms.filter((r) => [r.name, r.alias ?? "", ...(r.software ?? [])].some((t) => norm(t).includes(q))).map((r) => r.id),
    );
  }, [query]);

  const select = (id: string | null) => {
    setSelectedId(id);
    setRouteOn(false);
    const room = rooms.find((r) => r.id === id);
    if (room) setActiveFloor(room.floor);
    router.replace(id ? `/infraestructura?sala=${id}` : "/infraestructura", { scroll: false });
  };

  const goTo = (id: string) => {
    select(id);
    setRouteOn(true);
  };

  const listed = rooms.filter(
    (r) => (activeFloor === null || r.floor === activeFloor) && (matches === null || matches.has(r.id)),
  );
  const freeCount = [...statuses.values()].filter((s) => s.state === "libre").length;

  const card = selected && (
    <RoomCard
      key={selected.id}
      room={selected}
      status={statuses.get(selected.id) ?? null}
      route={route}
      originName={origin.id === LOBBY_ID ? "el lobby" : origin.name}
      routeActive={routeOn}
      onToggleRoute={() => setRouteOn((v) => !v)}
      onClose={() => select(null)}
    />
  );

  return (
    <div className="space-y-6">
      <section
        aria-labelledby="buscar-ruta"
        className="flex flex-wrap items-end gap-4 rounded-3xl border border-line bg-white p-5 shadow-[0_14px_40px_-28px_rgb(10_29_94/0.5)]"
      >
        <div className="flex min-w-[14rem] flex-1 items-center gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-itcc text-white">
            <Navigation size={20} aria-hidden />
          </span>
          <div>
            <h2 id="buscar-ruta" className="font-display text-xl font-extrabold text-ink">
              ¿A dónde quieres ir?
            </h2>
            <p className="text-sm text-muted">Elige de dónde sales y a qué sala vas; la ruta aparece en el modelo.</p>
          </div>
        </div>
        <RoomSelect label="Desde" value={originId} onChange={setOriginId} />
        <button
          type="button"
          onClick={() => {
            if (!selectedId) return;
            const prev = originId;
            setOriginId(selectedId);
            goTo(prev);
          }}
          disabled={!selectedId}
          className="mb-0.5 grid size-10 place-items-center rounded-full border border-line text-ink hover:border-ink disabled:opacity-40"
          aria-label="Intercambiar origen y destino"
        >
          <ArrowLeftRight size={18} aria-hidden />
        </button>
        <RoomSelect label="Hasta" value={selectedId ?? ""} onChange={goTo} placeholder="Elige un destino" exclude={originId} />
      </section>

      <div className="grid gap-6 lg:grid-cols-[1fr_22rem]">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-sky">
          <div className="absolute inset-x-0 top-0 z-10 flex flex-wrap gap-2 p-3" role="group" aria-label="Elegir piso">
            <button
              type="button"
              onClick={() => (stop ? setTour(null) : startTour())}
              className="flex items-center gap-1.5 rounded-full bg-idm px-3.5 py-1.5 text-sm font-bold text-ink shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <Sparkles size={15} aria-hidden /> {stop ? "Salir de la visita" : "Recorrer la facultad"}
            </button>
            <FloorButton active={!stop && sceneFloor === null} onClick={() => { setTour(null); setRouteOn(false); setActiveFloor(null); }}>
              Todo el edificio
            </FloorButton>
            {floors.map((f) => (
              <FloorButton key={f.level} active={!stop && sceneFloor === f.level} onClick={() => { setTour(null); setRouteOn(false); setActiveFloor(f.level); }}>
                {f.name}
              </FloorButton>
            ))}
          </div>

          <div className="h-[62vh] min-h-[440px] w-full">
            <CampusScene
              activeFloor={stop ? stop.floor : sceneFloor}
              selectedId={stop ? stop.roomId : selectedId}
              hoveredId={hoveredId}
              matches={matches}
              availability={availabilityOn && !stop ? statuses : null}
              route={routeOn && !stop ? route : null}
              focus={stop}
              onSelect={select}
              onHover={setHoveredId}
            />
          </div>

          <ul className={`absolute bottom-3 left-3 z-10 ${stop ? "hidden" : "flex"} flex-wrap gap-x-4 gap-y-1 rounded-xl bg-white/85 px-3 py-2 text-xs text-body backdrop-blur`}>
            {availabilityOn
              ? (
                  [
                    ["#22a45d", "Libre"],
                    ["#e8423f", "En clase"],
                    ["#9aa8c0", "Cerrado"],
                  ] as const
                ).map(([c, l]) => (
                  <li key={l} className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full" style={{ background: c }} aria-hidden />
                    {l}
                  </li>
                ))
              : Object.values(kindStyle).map((k) => (
                  <li key={k.label} className="flex items-center gap-1.5">
                    <span className="size-2 rounded-full" style={{ background: k.color }} aria-hidden />
                    {k.label}
                  </li>
                ))}
          </ul>

          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-[22rem] items-start p-3 pt-16 lg:flex">
            <div className="pointer-events-auto w-full">
              <AnimatePresence mode="wait">{!stop && card}</AnimatePresence>
            </div>
          </div>

          <AnimatePresence>
            {stop && tour !== null && (
              <TourPanel
                index={tour}
                playing={playing}
                onGo={setTour}
                onTogglePlay={() => setPlaying((p) => !p)}
                onExit={() => setTour(null)}
              />
            )}
          </AnimatePresence>
        </div>

        <aside className="space-y-4">
          <label className="flex items-center gap-2 rounded-xl border border-line bg-white px-3 py-2.5 focus-within:border-ink">
            <Search size={18} className="text-muted" aria-hidden />
            <span className="sr-only">Buscar sala o software</span>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Busca una sala o software (ej. Unity)"
              className="w-full bg-transparent text-ink placeholder:text-muted focus:outline-none"
            />
          </label>

          <div className="lg:hidden">
            <AnimatePresence mode="wait">{card}</AnimatePresence>
          </div>

          <div>
            <p className="mb-2 text-sm text-muted">{activeFloor === null ? "Todas las salas" : floors[activeFloor].summary}</p>
            <ul className="max-h-[46vh] space-y-1 overflow-y-auto pr-1">
              {listed.map((r) => {
                const st = availabilityOn ? statuses.get(r.id) : undefined;
                return (
                  <li key={r.id}>
                    <button
                      type="button"
                      onClick={() => select(r.id)}
                      onMouseEnter={() => setHoveredId(r.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left transition-colors ${
                        selectedId === r.id ? "bg-ink text-white" : "text-ink hover:bg-white"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="size-2 shrink-0 rounded-full" style={{ background: kindStyle[r.kind].color }} aria-hidden />
                        {r.name}
                      </span>
                      <span className={`text-xs ${selectedId === r.id ? "text-white/70" : "text-muted"}`}>
                        {st ? (st.state === "libre" ? "Libre" : st.state === "ocupado" ? "En clase" : "Cerrado") : floors[r.floor].name}
                      </span>
                    </button>
                  </li>
                );
              })}
              {listed.length === 0 && (
                <li className="px-3 py-4 text-sm text-muted">
                  Ninguna sala coincide. Prueba con el nombre del programa, por ejemplo “Maya” o “Packet Tracer”.
                </li>
              )}
            </ul>
          </div>
        </aside>
      </div>

      <section
        aria-label="Disponibilidad de salas"
        className="flex flex-wrap items-center gap-x-6 gap-y-4 rounded-3xl border border-line bg-white p-5"
      >
        <button
          type="button"
          onClick={() => setAvailabilityOn((v) => !v)}
          aria-pressed={availabilityOn}
          className={`flex items-center gap-2 rounded-full px-5 py-2.5 font-bold transition-colors ${
            availabilityOn ? "bg-emerald-600 text-white" : "bg-ink text-white hover:bg-ink/90"
          }`}
        >
          <Activity size={18} aria-hidden /> {availabilityOn ? "Ocultar disponibilidad" : "Ver salas libres"}
        </button>

        <div className="min-w-0 flex-1">
          <p className="font-display font-bold text-ink">
            {clock ? `${dayNames[clock.day]}, ${fmtHour(clock.hour)}` : "Calculando hora…"}
            {custom ? " (simulado)" : " (ahora)"}
          </p>
          <p className="text-sm text-muted">
            {availabilityOn ? `${freeCount} de ${statuses.size} salas con horario están libres.` : "Activa la vista para ver qué laboratorios están libres."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="text-sm">
            <span className="sr-only">Día</span>
            <select
              value={clock?.day ?? 1}
              onChange={(e) => {
                setAvailabilityOn(true);
                setCustom({ day: Number(e.target.value), hour: clock?.hour ?? 10 });
              }}
              className="rounded-lg border border-line bg-white px-3 py-2 text-ink"
            >
              {dayNames.slice(1).map((d, i) => (
                <option key={d} value={i + 1}>
                  {d}
                </option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-2 text-sm">
            <span className="sr-only">Hora</span>
            <input
              type="range"
              min={7}
              max={20.5}
              step={0.5}
              value={Math.min(20.5, Math.max(7, clock?.hour ?? 10))}
              onChange={(e) => {
                setAvailabilityOn(true);
                setCustom({ day: clock?.day && clock.day > 0 ? clock.day : 1, hour: Number(e.target.value) });
              }}
              className="w-44 accent-[var(--color-itcc)]"
            />
          </label>
          {custom && (
            <button type="button" onClick={() => setCustom(null)} className="text-sm font-bold text-itcc hover:underline">
              Volver a ahora
            </button>
          )}
        </div>
        <p className="basis-full text-xs text-muted">Horarios de ejemplo; se sustituirán por el horario oficial del periodo.</p>
      </section>
    </div>
  );
}

function TourPanel({
  index,
  playing,
  onGo,
  onTogglePlay,
  onExit,
}: {
  index: number;
  playing: boolean;
  onGo: (i: number) => void;
  onTogglePlay: () => void;
  onExit: () => void;
}) {
  const stop = tourStops[index];
  const last = tourStops.length - 1;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="absolute inset-x-3 bottom-3 z-20 mx-auto max-w-xl rounded-2xl border border-line bg-white/95 p-5 shadow-[0_24px_60px_-24px_rgb(10_29_94/0.5)] backdrop-blur-xl"
      role="region"
      aria-label="Visita guiada"
    >
      <div className="flex items-start justify-between gap-4">
        <div aria-live="polite">
          <p className="text-xs font-bold text-itcc">
            Parada {index + 1} de {tourStops.length}
          </p>
          <AnimatePresence mode="wait">
            <motion.div key={index} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -12 }}>
              <h3 className="mt-1 font-display text-xl font-extrabold text-ink">{stop.title}</h3>
              <p className="mt-1 text-sm">{stop.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <button type="button" onClick={onExit} className="rounded-full p-1.5 text-muted hover:bg-sky hover:text-ink" aria-label="Salir de la visita">
          <X size={18} />
        </button>
      </div>
      <div className="mt-4 flex items-center gap-3">
        <div className="flex flex-1 gap-1.5">
          {tourStops.map((s, i) => (
            <button key={s.title} type="button" onClick={() => onGo(i)} aria-label={`Ir a ${s.title}`} className="h-1.5 flex-1 overflow-hidden rounded-full bg-sky-2">
              <span className={`block h-full rounded-full transition-colors ${i <= index ? "bg-ink" : "bg-transparent"}`} />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1">
          <button type="button" onClick={() => onGo(Math.max(0, index - 1))} disabled={index === 0} className="grid size-9 place-items-center rounded-full text-ink hover:bg-sky disabled:opacity-30" aria-label="Parada anterior">
            <ChevronLeft size={18} />
          </button>
          <button type="button" onClick={onTogglePlay} className="grid size-9 place-items-center rounded-full bg-ink text-white" aria-label={playing ? "Pausar" : "Reproducir"}>
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </button>
          <button type="button" onClick={() => onGo(Math.min(last, index + 1))} disabled={index === last} className="grid size-9 place-items-center rounded-full text-ink hover:bg-sky disabled:opacity-30" aria-label="Siguiente parada">
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function RoomSelect({
  label,
  value,
  onChange,
  placeholder,
  exclude,
}: {
  label: string;
  value: string;
  onChange: (id: string) => void;
  placeholder?: string;
  exclude?: string;
}) {
  return (
    <label className="flex min-w-[12rem] flex-1 flex-col gap-1 text-sm font-bold text-ink sm:flex-none">
      {label}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-xl border border-line bg-bg px-3 py-2.5 font-normal text-ink focus:border-ink"
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {floors.map((f) => (
          <optgroup key={f.level} label={f.name}>
            {rooms
              .filter((r) => r.floor === f.level && r.id !== exclude)
              .map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
          </optgroup>
        ))}
      </select>
    </label>
  );
}

function FloorButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`relative rounded-full px-3.5 py-1.5 text-sm backdrop-blur transition-colors ${
        active ? "text-white" : "bg-white/80 text-ink hover:bg-white"
      }`}
    >
      {active && (
        <motion.span layoutId="floor-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
      )}
      <span className="relative">{children}</span>
    </button>
  );
}
