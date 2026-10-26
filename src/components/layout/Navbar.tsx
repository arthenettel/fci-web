"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, X } from "lucide-react";
import { modules } from "@/data/modules";
import { OPEN_SEARCH_EVENT } from "@/components/search/CommandPalette";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b print:hidden transition-[background,border-color,box-shadow] duration-300 ${
        scrolled || open
          ? "border-line bg-white/80 shadow-[0_6px_24px_-16px_rgb(10_29_94/0.35)] backdrop-blur-xl backdrop-saturate-150"
          : "border-transparent bg-transparent"
      }`}
    >
      <div className="h-1 w-full bg-[linear-gradient(90deg,var(--color-idm)_0_33.3%,var(--color-itcc)_33.3%_66.6%,var(--color-isc)_66.6%)]" />
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6" aria-label="Principal">
        <Link href="/" className="flex items-center gap-3" aria-label="Inicio, Facultad de Ciencias de la Información">
          <Image src="/brand/fci-mark.png" alt="" width={40} height={40} priority className="size-10" />
          <span className="leading-[1.05]">
            <span className="block font-display text-[15px] font-bold text-ink">Facultad de Ciencias</span>
            <span className="block font-display text-[15px] font-bold text-ink">de la Información</span>
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {modules.map((m) => {
            const active = pathname.startsWith(m.href);
            return (
              <li key={m.href} className="relative">
                <Link
                  href={m.href}
                  className={`relative block rounded-full px-4 py-2 text-[15px] transition-colors ${
                    active ? "text-white" : "text-body hover:bg-sky hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-ink"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{m.short}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event(OPEN_SEARCH_EVENT))}
          className="flex items-center gap-2 rounded-full border border-line bg-white/70 px-3 py-1.5 text-sm text-muted transition-colors hover:border-ink hover:text-ink lg:ml-3"
          aria-label="Buscar en el sitio"
        >
          <Search size={16} aria-hidden />
          <span className="hidden xl:inline">Buscar</span>
          <kbd className="hidden rounded border border-line px-1.5 text-[11px] xl:inline">Ctrl K</kbd>
        </button>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-2 text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            id="menu-movil"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden px-4 lg:hidden"
          >
            {modules.map((m) => (
              <li key={m.href} className="border-t border-line">
                <Link href={m.href} onClick={() => setOpen(false)} className="flex items-center gap-3 py-4 text-ink">
                  <m.icon size={18} className="text-itcc" aria-hidden />
                  {m.label}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
