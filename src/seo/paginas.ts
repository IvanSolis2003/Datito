export type Ruta =
  | "/honorarios"
  | "/horas-extras"
  | "/indicadores"
  | "/convertir-uf"
  | "/reajuste-ipc"
  | "/feriados"
  | "/dias-habiles";

export type RutaInformativa = "/acerca" | "/metodologia" | "/privacidad" | "/terminos";

export interface PaginaInformativa {
  nombre: string;
  titulo: string;
  descripcion: string;
  encabezado: string;
  bajada: string;
}

export interface Pagina {
  titulo: string;
  descripcion: string;
  encabezado: string;
  bajada: string;
  relacionadas: readonly Ruta[];
  cambiaCadaDia?: boolean;
}

export const INICIO = {
  titulo: "Datito: calculadoras y datos de Chile",
  descripcion:
    "Calcula boletas de honorarios, horas extras, reajustes por IPC y plazos, y convierte UF a pesos. Gratis, sin registro y con la fuente de cada resultado.",
  encabezado: "Cálculos y datos de Chile, con cada paso a la vista",
} as const;

export const PAGINAS: Readonly<Record<Ruta, Pagina>> = {
  "/honorarios": {
    titulo: "Calcular boleta de honorarios 2026 y 2027",
    descripcion:
      "Calcula la retención y el líquido de tu boleta de honorarios de 2026, 2027 o 2028, desde el monto bruto o desde lo que quieres recibir.",
    encabezado: "Calcula tu boleta de honorarios",
    bajada: "Desde el monto bruto o desde lo que quieres recibir.",
    relacionadas: ["/horas-extras", "/dias-habiles"],
  },
  "/horas-extras": {
    titulo: "Calcular horas extras: valor y total",
    descripcion:
      "Calcula el valor de tu hora extra y el total del mes con sueldo mensual y jornada de 42 horas, según la Dirección del Trabajo.",
    encabezado: "Calcula tus horas extras",
    bajada: "Para sueldo mensual y jornada de 42 horas semanales.",
    relacionadas: ["/honorarios", "/feriados"],
  },
  "/indicadores": {
    titulo: "Valor de la UF, UTM, dólar, euro e IPC",
    descripcion:
      "Consulta el valor de la UF, la UTM, el dólar observado, el euro y el IPC en Chile, con la fecha de cada dato y búsqueda por día.",
    encabezado: "Indicadores económicos de Chile",
    bajada: "Los valores que se usan en contratos, multas y conversiones.",
    relacionadas: ["/convertir-uf", "/reajuste-ipc"],
    cambiaCadaDia: true,
  },
  "/convertir-uf": {
    titulo: "Convertir UF a pesos, UTM, dólares y euros",
    descripcion:
      "Convierte entre UF, pesos, UTM, dólares y euros con los valores del Banco Central, los últimos publicados o los de la fecha que elijas.",
    encabezado: "Convierte UF a pesos, UTM y monedas",
    bajada: "Con los últimos valores publicados o los de la fecha que elijas.",
    relacionadas: ["/indicadores", "/reajuste-ipc"],
    cambiaCadaDia: true,
  },
  "/reajuste-ipc": {
    titulo: "Calcular IPC: reajuste de arriendos y sueldos",
    descripcion:
      "Calcula el reajuste por IPC de un arriendo, sueldo o contrato en pesos entre noviembre de 2025 y noviembre de 2026.",
    encabezado: "Calcula el reajuste por IPC",
    bajada: "Para arriendos, sueldos y contratos en pesos.",
    relacionadas: ["/convertir-uf", "/indicadores"],
  },
  "/feriados": {
    titulo: "Feriados de Chile 2027 y 2026",
    descripcion:
      "Revisa los feriados nacionales de Chile en 2027 y 2026, cuáles son irrenunciables y cuáles forman un fin de semana largo.",
    encabezado: "Feriados de Chile 2027 y 2026",
    bajada: "Consulta si una fecha es feriado o revisa la lista completa.",
    relacionadas: ["/dias-habiles", "/horas-extras"],
  },
  "/dias-habiles": {
    titulo: "Calculadora de días hábiles en Chile",
    descripcion:
      "Suma o resta días hábiles en Chile, o revisa si una fecha es hábil, descontando fines de semana y feriados nacionales.",
    encabezado: "Calcula plazos en días hábiles",
    bajada: "Descuenta fines de semana y feriados nacionales.",
    relacionadas: ["/feriados", "/honorarios"],
  },
};

export const INFORMATIVAS: Readonly<Record<RutaInformativa, PaginaInformativa>> = {
  "/acerca": {
    nombre: "Acerca de",
    titulo: "Quién hace Datito y cómo reportar un error",
    descripcion:
      "Conoce quién está detrás de Datito, de dónde salen sus datos, por qué es gratis y cómo reportar un error en un cálculo.",
    encabezado: "Acerca de Datito",
    bajada: "Quién lo hace, cómo funciona y cómo reportar un error.",
  },
  "/metodologia": {
    nombre: "Metodología",
    titulo: "Reglas, fuentes y correcciones",
    descripcion:
      "Revisa las reglas de cálculo de Datito, los valores legales que usa, sus fuentes y vigencia, y el historial de correcciones.",
    encabezado: "Cómo calcula Datito",
    bajada: "Reglas, valores legales, fuentes y correcciones.",
  },
  "/privacidad": {
    nombre: "Privacidad",
    titulo: "Privacidad: qué datos usa Datito",
    descripcion:
      "Qué se procesa en tu navegador, qué registra el hosting y qué mide Datito. Sin cookies y sin enviar tus montos ni resultados.",
    encabezado: "Tu privacidad en Datito",
    bajada: "Qué se queda en tu navegador, qué se envía y qué se mide.",
  },
  "/terminos": {
    nombre: "Términos",
    titulo: "Términos de uso",
    descripcion:
      "Condiciones para usar Datito: resultados orientativos, vigencia de los datos, usos permitidos y disponibilidad del sitio.",
    encabezado: "Términos de uso de Datito",
    bajada: "Condiciones para usar las herramientas del sitio.",
  },
};

export const RUTAS = Object.keys(PAGINAS) as Ruta[];
export const RUTAS_INFORMATIVAS = Object.keys(INFORMATIVAS) as RutaInformativa[];

export const paginaDe = (ruta: string) =>
  ({ ...PAGINAS, ...INFORMATIVAS } as Readonly<Record<string, Pagina | PaginaInformativa>>)[ruta] ?? INICIO;
