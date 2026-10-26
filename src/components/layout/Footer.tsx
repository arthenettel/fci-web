import Image from "next/image";
import Link from "next/link";
import { modules } from "@/data/modules";

const services = [
  { href: "https://charal.unacar.mx/portalestudiante", label: "Portal del estudiante" },
  { href: "https://www.unacar.mx/dir_control_escolar/", label: "Control escolar" },
  { href: "https://charal.unacar.mx/pagolinea", label: "Pago en línea" },
  { href: "https://www.unacar.mx/fac_faci/presentacion.php", label: "Sitio oficial FCI" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white/80 print:hidden">
      <div className="h-1 w-full bg-[linear-gradient(90deg,var(--color-idm)_0_33.3%,var(--color-itcc)_33.3%_66.6%,var(--color-isc)_66.6%)]" />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Image src="/brand/fci-logo-white.png" alt="Facultad de Ciencias de la Información" width={220} height={99} className="h-auto w-[220px]" />
          <p className="mt-5 max-w-sm text-sm">
            Universidad Autónoma del Carmen. Ciudad del Carmen, Campeche.
          </p>
          <p className="mt-2 text-sm">Tel. (938) 381 1018, ext. 1315</p>
        </div>
        <nav aria-label="Secciones">
          <p className="mb-3 font-display font-bold text-white">Secciones</p>
          <ul className="space-y-2 text-sm">
            {modules.map((m) => (
              <li key={m.href}>
                <Link className="hover:text-white" href={m.href}>
                  {m.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="mb-3 font-display font-bold text-white">Servicios UNACAR</p>
          <ul className="space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.href}>
                <a className="hover:text-white" href={s.href}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-xs text-white/50">
        Creatividad · Ciencia · Tecnología
      </p>
    </footer>
  );
}
