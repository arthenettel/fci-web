"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BookOpen, Box, CalendarDays, ClipboardList, CornerDownLeft, LayoutGrid, Monitor, Search, Users } from "lucide-react";
import { quickLinks, search, type ResultType, type SearchEntry } from "@/data/searchIndex";

const icons: Record<ResultType, typeof Search> = {
  Sección: LayoutGrid,
  Sala: Box,
  Software: Monitor,
  Materia: BookOpen,
  Trámite: ClipboardList,
  Club: Users,
  Evento: CalendarDays,
};

export const OPEN_SEARCH_EVENT = "fci:open-search";

/** Buscador global: Ctrl/⌘ + K o "/" desde cualquier página. */
export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const listId = useId();

  const results = query.trim() ? search(query) : quickLinks;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && (e.target.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName));
      if ((e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setOpen(true);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_SEARCH_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_SEARCH_EVENT, onOpen);
    };
  }, []);

  const close = () => {
    setOpen(false);
    setQuery("");
    setActive(0);
  };

  const go = (e: SearchEntry) => {
    close();
    router.push(e.href);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(results.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      go(results[active]);
    } else if (e.key === "Escape") {
      close();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-start justify-center bg-ink/40 px-4 pt-[12vh] backdrop-blur-sm print:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && close()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Buscar en el sitio"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
            className="w-full max-w-2xl overflow-hidden rounded-2xl border border-line bg-white shadow-[0_40px_100px_-30px_rgb(10_29_94/0.6)]"
            onAnimationComplete={() => input.current?.focus()}
          >
            <div className="flex items-center gap-3 border-b border-line px-5">
              <Search size={20} className="shrink-0 text-muted" aria-hidden />
              <input
                ref={input}
                autoFocus
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                onKeyDown={onKeyDown}
                placeholder="Busca una materia, sala, software, trámite o club…"
                className="h-16 w-full bg-transparent text-lg text-ink placeholder:text-muted focus:outline-none focus-visible:outline-none"
                role="combobox"
                aria-expanded="true"
                aria-controls={listId}
                aria-activedescendant={results[active] ? `${listId}-${active}` : undefined}
              />
              <kbd className="hidden rounded-md border border-line px-2 py-0.5 text-xs text-muted sm:block">Esc</kbd>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2">
              {!query.trim() && <p className="px-3 pb-1 pt-2 text-xs font-bold text-muted">Accesos rápidos</p>}
              {results.length === 0 ? (
                <p className="px-4 py-10 text-center text-muted">
                  Sin resultados para “{query}”. Prueba con el nombre de una materia, un laboratorio o un programa como “Maya”.
                </p>
              ) : (
                <ul id={listId} role="listbox" aria-label="Resultados">
                  {results.map((r, i) => {
                    const Icon = icons[r.type];
                    const showHeader = query.trim() && (i === 0 || results[i - 1].type !== r.type);
                    return (
                      <li key={r.type + r.href + r.title} role="presentation">
                        {showHeader && <p className="px-3 pb-1 pt-3 text-xs font-bold text-muted">{r.type}</p>}
                        <button
                          id={`${listId}-${i}`}
                          role="option"
                          aria-selected={i === active}
                          type="button"
                          onMouseMove={() => setActive(i)}
                          onClick={() => go(r)}
                          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                            i === active ? "bg-sky" : ""
                          }`}
                        >
                          <span className={`grid size-9 shrink-0 place-items-center rounded-lg ${i === active ? "bg-ink text-white" : "bg-bg text-itcc"}`}>
                            <Icon size={17} aria-hidden />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate font-bold text-ink">{r.title}</span>
                            <span className="block truncate text-sm text-muted">{r.subtitle}</span>
                          </span>
                          {i === active && <CornerDownLeft size={16} className="shrink-0 text-muted" aria-hidden />}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
            <p className="flex gap-4 border-t border-line px-5 py-2.5 text-xs text-muted">
              <span>↑ ↓ para moverte</span>
              <span>Enter para abrir</span>
              <span className="ml-auto">Ctrl + K desde cualquier página</span>
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
