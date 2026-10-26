"use client";

import { motion } from "framer-motion";
import { Clock, Footprints, Lock, LockOpen, Monitor, Users, Wrench, X } from "lucide-react";
import { floors, kindStyle, type Room, type Route } from "@/data/building";
import { fmtHour, type RoomStatus } from "@/data/schedule";

type Props = {
  room: Room;
  status: RoomStatus | null;
  route: Route | null;
  originName: string;
  routeActive: boolean;
  onToggleRoute: () => void;
  onClose: () => void;
};

export function RoomCard({ room, status, route, originName, routeActive, onToggleRoute, onClose }: Props) {
  const kind = kindStyle[room.kind];

  return (
    <motion.article
      key={room.id}
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.98 }}
      transition={{ type: "spring", stiffness: 320, damping: 30 }}
      className="max-h-[calc(62vh-5rem)] w-full overflow-y-auto rounded-2xl border border-line bg-white/95 p-5 shadow-[0_24px_60px_-24px_rgb(10_29_94/0.5)] backdrop-blur-xl max-lg:max-h-none"
      aria-live="polite"
    >
      <header className="flex items-start justify-between gap-4">
        <div>
          <p className="flex items-center gap-2 text-sm text-muted">
            <span className="inline-block size-2.5 rounded-full" style={{ background: kind.color }} />
            {kind.label} · {floors[room.floor].name}
          </p>
          <h2 className="mt-1 font-display text-2xl font-extrabold leading-tight text-ink">{room.name}</h2>
          {room.alias && <p className="text-sm text-itcc">Le dicen “{room.alias}”</p>}
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full p-1.5 text-muted hover:bg-sky hover:text-ink"
          aria-label="Cerrar ficha"
        >
          <X size={18} />
        </button>
      </header>

      {status && <StatusBadge status={status} />}

      {route && (
        <button
          type="button"
          onClick={onToggleRoute}
          aria-pressed={routeActive}
          className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold text-white transition-colors ${
            routeActive ? "bg-itcc" : "bg-ink hover:bg-ink/90"
          }`}
        >
          <Footprints size={16} aria-hidden /> {routeActive ? "Ocultar ruta" : "Cómo llegar"}
        </button>
      )}

      {routeActive && route && (
        <div className="mt-4 rounded-xl bg-sky p-4">
          <p className="text-sm font-bold text-ink">
            Desde {originName} · aprox. {route.meters} m · {route.minutes} min
          </p>
          <ol className="mt-2 space-y-1.5 text-sm">
            {route.steps.map((s, i) => (
              <li key={i} className="flex gap-2">
                <span className="grid size-5 shrink-0 place-items-center rounded-full bg-ink text-[11px] font-bold text-white">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        </div>
      )}

      <dl className="mt-5 space-y-3 text-sm">
        {room.capacity && (
          <Row icon={<Users size={16} />} label="Capacidad">
            {room.capacity} personas
          </Row>
        )}
        {room.software && (
          <Row icon={<Monitor size={16} />} label="Software">
            <ul className="flex flex-wrap gap-1.5">
              {room.software.map((s) => (
                <li key={s} className="rounded-md bg-sky px-2 py-0.5 text-ink">
                  {s}
                </li>
              ))}
            </ul>
          </Row>
        )}
        {room.equipment && (
          <Row icon={<Wrench size={16} />} label="Equipamiento">
            {room.equipment.join(", ")}
          </Row>
        )}
        {room.schedule && (
          <Row icon={<Clock size={16} />} label="Horario">
            {room.schedule}
          </Row>
        )}
        <Row icon={room.access.libre ? <LockOpen size={16} /> : <Lock size={16} />} label="Acceso">
          <span className={`font-bold ${room.access.libre ? "text-emerald-700" : "text-isc"}`}>
            {room.access.libre ? "Libre" : "Requiere permiso"}
          </span>
          {room.access.contacto && <span className="block">Pídelo a: {room.access.contacto}</span>}
          {room.access.nota && <span className="block text-muted">{room.access.nota}</span>}
        </Row>
      </dl>

      {room.pendiente && (
        <p className="mt-4 rounded-lg border border-dashed border-line px-3 py-2 text-xs text-muted">
          Datos de ejemplo pendientes de validar con la coordinación.
        </p>
      )}
    </motion.article>
  );
}

function StatusBadge({ status }: { status: RoomStatus }) {
  const style =
    status.state === "libre"
      ? "bg-emerald-50 text-emerald-800 ring-emerald-200"
      : status.state === "ocupado"
        ? "bg-red-50 text-red-800 ring-red-200"
        : "bg-slate-100 text-slate-600 ring-slate-200";
  const dot = status.state === "libre" ? "bg-emerald-500" : status.state === "ocupado" ? "bg-isc" : "bg-slate-400";
  const text =
    status.state === "libre"
      ? status.until
        ? `Libre hasta las ${fmtHour(status.until)}`
        : "Libre el resto del día"
      : status.state === "ocupado"
        ? `En clase hasta las ${fmtHour(status.slot.end)}: ${status.slot.label}`
        : "Edificio cerrado a esta hora";
  return (
    <p className={`mt-3 flex items-start gap-2 rounded-xl px-3 py-2 text-sm ring-1 ${style}`}>
      <span className={`mt-1.5 size-2 shrink-0 rounded-full ${dot} ${status.state === "ocupado" ? "animate-pulse" : ""}`} />
      {text}
    </p>
  );
}

function Row({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[1.25rem_1fr] gap-x-3">
      <span className="mt-0.5 text-itcc" aria-hidden>
        {icon}
      </span>
      <div>
        <dt className="text-muted">{label}</dt>
        <dd className="mt-0.5 text-ink">{children}</dd>
      </div>
    </div>
  );
}
