import type { CareerId } from "@/data/hardware";

export type Laptop = {
  platform: "pc" | "mac";
  cores: number;
  ram: number;
  gpu: "integrada" | "nvidia" | "amd";
  storageType: "hdd" | "sata" | "nvme";
  storageGb: number;
  srgb: "si" | "no" | "nose";
  rj45: boolean;
  usbA: boolean;
};

export type Status = "ok" | "warn" | "fail";
export type Check = { label: string; status: Status; msg: string };
export type Verdict = { status: Status; title: string; checks: Check[] };

export const defaultLaptop: Laptop = {
  platform: "pc",
  cores: 6,
  ram: 16,
  gpu: "integrada",
  storageType: "nvme",
  storageGb: 512,
  srgb: "nose",
  rj45: false,
  usbA: true,
};

const ok = (label: string, msg: string): Check => ({ label, status: "ok", msg });
const warn = (label: string, msg: string): Check => ({ label, status: "warn", msg });
const fail = (label: string, msg: string): Check => ({ label, status: "fail", msg });

/** Evalúa un equipo contra las necesidades de la carrera. Orientativo. */
export function evaluate(career: CareerId, l: Laptop): Verdict {
  const checks: Check[] = [];
  const mac = l.platform === "mac";

  // Procesador
  const minCores = 6;
  checks.push(
    l.cores >= 8
      ? ok("Procesador", `${l.cores} núcleos: de sobra para la carrera.`)
      : l.cores >= minCores
        ? ok("Procesador", `${l.cores} núcleos: suficiente.`)
        : warn("Procesador", `${l.cores} núcleos se quedan justos: compilar, renderizar o virtualizar será lento.`),
  );

  // RAM
  if (l.ram < 16) {
    checks.push(
      career === "IDM"
        ? fail("Memoria RAM", `${l.ram} GB no alcanzan para escenas 3D ni edición de video. Mínimo 16 GB.`)
        : warn("Memoria RAM", `${l.ram} GB es justo: con IDE, navegador y máquinas virtuales se pondrá lento. Si tu equipo lo permite, amplía a 16 GB.`),
    );
  } else if (l.ram < 32 && career === "IDM") {
    checks.push(ok("Memoria RAM", `${l.ram} GB funciona; 32 GB te dará margen en render y video.`));
  } else {
    checks.push(ok("Memoria RAM", `${l.ram} GB: bien.`));
  }

  // Tarjeta gráfica
  if (career === "IDM") {
    if (mac) checks.push(warn("Tarjeta gráfica", "Los chips Apple renderizan bien en Blender, pero sin CUDA: Arnold por GPU y algunos plugins no funcionan."));
    else if (l.gpu === "nvidia") checks.push(ok("Tarjeta gráfica", "NVIDIA con CUDA / OptiX: acelera Arnold, Blender y DaVinci."));
    else if (l.gpu === "amd") checks.push(warn("Tarjeta gráfica", "Una AMD dedicada sirve en Blender, pero Arnold y muchos plugins requieren NVIDIA."));
    else checks.push(fail("Tarjeta gráfica", "Con gráficos integrados el render 3D tardará horas. Para IDM necesitas GPU dedicada, de preferencia NVIDIA."));
  } else if (career === "ISC") {
    checks.push(
      l.gpu === "nvidia"
        ? ok("Tarjeta gráfica", "No es necesaria para programar; tu NVIDIA es un plus si te interesa inteligencia artificial.")
        : ok("Tarjeta gráfica", "Para programar no necesitas tarjeta dedicada."),
    );
  } else {
    checks.push(ok("Tarjeta gráfica", "No influye en redes ni en sistemas embebidos."));
  }

  // Almacenamiento
  if (l.storageType === "hdd") {
    checks.push(fail("Almacenamiento", "Un disco duro mecánico hará todo lento. Cambiarlo por un SSD es la mejora más barata y notoria."));
  } else {
    const minGb = career === "IDM" ? 1024 : 512;
    const kind = l.storageType === "nvme" ? "SSD NVMe" : "SSD SATA";
    const size = l.storageGb >= 1024 ? `${l.storageGb / 1024} TB` : `${l.storageGb} GB`;
    checks.push(
      l.storageGb < 512
        ? warn("Almacenamiento", `${kind} de ${size} se llenará pronto con proyectos y máquinas virtuales. Considera un disco externo.`)
        : l.storageGb < minGb
          ? warn("Almacenamiento", `${kind} de ${size} funciona, pero los proyectos de video y 3D piden 1 TB; complementa con un disco externo.`)
          : ok("Almacenamiento", `${kind} de ${size}: bien.`),
    );
  }

  // Pantalla (solo crítica en IDM)
  if (career === "IDM") {
    checks.push(
      l.srgb === "si"
        ? ok("Pantalla", "100 % sRGB: verás los colores reales de tus trabajos.")
        : l.srgb === "no"
          ? warn("Pantalla", "Debajo del 100 % sRGB los colores se ven lavados. Un monitor externo calibrado lo compensa.")
          : warn("Pantalla", "Revisa la ficha técnica de tu modelo: busca “100 % sRGB”."),
    );
  }

  // Puertos y plataforma (críticos en ITCC)
  if (career === "ITCC") {
    if (mac) checks.push(fail("Virtualización", "Con chip Apple, VirtualBox y GNS3 no corren bien las imágenes x86 que usarás en redes."));
    else checks.push(ok("Virtualización", "Activa VT-x / AMD-V en el BIOS y listo."));
    checks.push(
      l.rj45 ? ok("Ethernet (RJ45)", "Puerto integrado: te conectas directo a switches y routers.") : warn("Ethernet (RJ45)", "No tiene puerto RJ45: compra un adaptador USB a Ethernet (≈ $250)."),
    );
    checks.push(
      l.usbA ? ok("USB-A", "Puedes conectar cable de consola y microcontroladores.") : warn("USB-A", "Sin USB-A necesitarás un hub o adaptador para Arduino y cables de consola."),
    );
  } else if (mac && career === "ISC") {
    checks.push(ok("Plataforma", "Mac funciona muy bien para desarrollo; algunas imágenes de Docker x86 corren más lento."));
  }

  const fails = checks.filter((c) => c.status === "fail").length;
  const warns = checks.filter((c) => c.status === "warn").length;
  const status: Status = fails ? "fail" : warns ? "warn" : "ok";
  const title =
    status === "ok" ? "Lista para la carrera" : status === "warn" ? "Funciona, con algunos ajustes" : "Se va a quedar corta";
  return { status, title, checks };
}
