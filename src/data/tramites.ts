/**
 * Guías de trámites. Los pasos describen el flujo general y deben validarse
 * con la Coordinación y Control Escolar antes de publicarse.
 */

export type Tramite = {
  id: string;
  title: string;
  when: string;
  steps: string[];
  docs: string[];
  contact: string;
};

export const tramites: Tramite[] = [
  {
    id: "servicio-social",
    title: "Servicio Social",
    when: "Al cubrir el 70 % de créditos",
    steps: [
      "Verifica en el portal del estudiante que tienes el porcentaje de créditos requerido.",
      "Revisa la convocatoria vigente y elige un programa de servicio social.",
      "Entrega tu solicitud y carta de aceptación en la coordinación.",
      "Registra tus reportes de horas en las fechas indicadas.",
      "Al completar las 480 horas, tramita tu liberación con la carta de terminación.",
    ],
    docs: ["Kárdex", "Carta de aceptación", "Reportes de horas"],
    contact: "Coordinación de Servicio Social",
  },
  {
    id: "practicas",
    title: "Prácticas Profesionales",
    when: "Semestre terminal",
    steps: [
      "Revisa los requisitos de créditos en tu plan de estudios.",
      "Busca empresa o institución y solicita carta de presentación en la coordinación.",
      "Firma el convenio o carta compromiso con la empresa.",
      "Entrega reportes parciales con firma de tu supervisor.",
      "Cierra con el reporte final y la evaluación de la empresa.",
    ],
    docs: ["Carta de presentación", "Carta de aceptación", "Reportes parciales"],
    contact: "Coordinación de Prácticas Profesionales",
  },
  {
    id: "imss",
    title: "Seguro Facultativo IMSS (PrevenIMSS)",
    when: "Desde tu primer semestre",
    steps: [
      "Obtén tu Número de Seguridad Social (NSS) en el portal del IMSS.",
      "Entrega tu NSS a Servicios Estudiantiles para tu alta como estudiante.",
      "Descarga tu constancia de vigencia de derechos y regístrate en tu Unidad de Medicina Familiar.",
    ],
    docs: ["CURP", "NSS", "Comprobante de domicilio"],
    contact: "Dirección General de Servicios al Estudiante",
  },
  {
    id: "afis",
    title: "Actividades de Formación Integral (AFIs)",
    when: "A lo largo de la carrera",
    steps: [
      "Consulta cuántos créditos AFI exige tu plan.",
      "Inscríbete a clubes, talleres, deportes o eventos con valor curricular.",
      "Guarda cada constancia en digital.",
      "Solicita la validación de tus créditos antes del semestre terminal.",
    ],
    docs: ["Constancias de participación"],
    contact: "Coordinación de tu programa educativo",
  },
  {
    id: "carga",
    title: "Inscripción, carga y baja de materias",
    when: "Cada periodo, según calendario escolar",
    steps: [
      "Revisa el calendario escolar y la fecha de tu cita de inscripción.",
      "Paga tu inscripción en el portal de pago en línea.",
      "Selecciona tus materias en el portal del estudiante.",
      "Para dar de baja una materia, hazlo dentro del periodo de ajustes.",
    ],
    docs: ["Comprobante de pago"],
    contact: "Control Escolar",
  },
  {
    id: "ingles",
    title: "Acreditación de inglés",
    when: "Antes de egresar",
    steps: [
      "Consulta el nivel requerido para tu plan.",
      "Acredita en el Centro de Idiomas con cursos o examen de ubicación.",
      "Si tienes certificación externa, solicita su revalidación.",
    ],
    docs: ["Constancia o certificado de inglés"],
    contact: "Centro de Idiomas",
  },
  {
    id: "titulacion",
    title: "Modalidades de titulación",
    when: "Al concluir créditos",
    steps: [
      "Elige tu modalidad: por promedio, por tesis o por seminario.",
      "Registra tu modalidad y asesor ante la coordinación.",
      "Cumple con los entregables de la modalidad elegida.",
      "Agenda tu acto protocolario una vez aprobados tus documentos.",
    ],
    docs: ["Certificado de estudios", "Constancia de servicio social", "Constancia de inglés"],
    contact: "Coordinación de Titulación",
  },
  {
    id: "egreso",
    title: "Proceso de egreso y no adeudos",
    when: "Último semestre",
    steps: [
      "Solicita constancia de no adeudo en biblioteca, laboratorios y finanzas.",
      "Devuelve material o equipo prestado.",
      "Entrega tu expediente completo en Control Escolar.",
      "Recoge tu certificado de estudios cuando te notifiquen.",
    ],
    docs: ["Constancias de no adeudo", "Fotografías"],
    contact: "Control Escolar",
  },
];

export type Contact = { name: string; role: string; email: string; place: string; ext?: string; hours?: string };

export const contacts: Contact[] = [
  { name: "Dr. José Alonso Pérez Cruz", role: "Director de la FCI", email: "japerez@delfin.unacar.mx", place: "Dirección, planta baja", ext: "1315" },
  { name: "Mtra. Saide Dariola Durán Martín", role: "Secretaria Administrativa", email: "sduran@delfin.unacar.mx", place: "Planta baja" },
];

export const tips = [
  { from: "Estudiante de 7.º, ISC", text: "Saca tu NSS desde primer semestre. Lo piden en servicio social y nadie te avisa." },
  { from: "Egresada de IDM", text: "Guarda TODAS las constancias de AFIs en una carpeta en la nube. Las vas a necesitar al final." },
  { from: "Estudiante de 9.º, ITCC", text: "Empieza el servicio social apenas cubras los créditos. Si lo dejas, se empalma con prácticas." },
  { from: "Estudiante de 5.º, IDM", text: "La baja de materias tiene fecha límite. Fuera de ella cuenta como reprobada." },
  { from: "Egresado de ISC", text: "El inglés no es el último paso. Acredítalo temprano para que no frene tu titulación." },
];
