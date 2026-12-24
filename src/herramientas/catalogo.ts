import type { Ruta } from "../seo/paginas.ts";

export type Seccion = "Trabajo" | "Dinero" | "Fechas";

export interface Herramienta {
  ruta: Ruta;
  seccion: Seccion;
  nombre: string;
  resumen: string;
  claves: string;
}

export const HERRAMIENTAS: readonly Herramienta[] = [
  {
    ruta: "/honorarios",
    seccion: "Trabajo",
    nombre: "Boleta de honorarios",
    resumen: "Retención y líquido, desde el bruto o al revés",
    claves: "retencion sii bruto liquido",
  },
  {
    ruta: "/horas-extras",
    seccion: "Trabajo",
    nombre: "Horas extras",
    resumen: "Valor de la hora y total, con jornada de 42 horas",
    claves: "sobretiempo recargo sueldo",
  },
  {
    ruta: "/indicadores",
    seccion: "Dinero",
    nombre: "Indicadores",
    resumen: "UF, UTM, dólar, euro e IPC",
    claves: "valor uf hoy utm dolar euro ipc",
  },
  {
    ruta: "/convertir-uf",
    seccion: "Dinero",
    nombre: "Conversor",
    resumen: "Entre pesos, UF, UTM, dólares y euros",
    claves: "uf a pesos dolar utm cambio moneda",
  },
  {
    ruta: "/reajuste-ipc",
    seccion: "Dinero",
    nombre: "Reajuste por IPC",
    resumen: "Arriendos, sueldos y contratos en pesos",
    claves: "arriendo inflacion reajustar",
  },
  {
    ruta: "/feriados",
    seccion: "Fechas",
    nombre: "Feriados",
    resumen: "Consulta una fecha o revisa 2026 y 2027",
    claves: "calendario irrenunciable fin de semana largo",
  },
  {
    ruta: "/dias-habiles",
    seccion: "Fechas",
    nombre: "Días hábiles",
    resumen: "Revisa una fecha o suma y resta días",
    claves: "plazo vencimiento sumar contar",
  },
];

export const SECCIONES: readonly Seccion[] = ["Trabajo", "Dinero", "Fechas"];

export const herramientasDe = (seccion: Seccion): Herramienta[] =>
  HERRAMIENTAS.filter((herramienta) => herramienta.seccion === seccion);

export const herramientaDe = (ruta: Ruta): Herramienta =>
  HERRAMIENTAS.find((herramienta) => herramienta.ruta === ruta)!;
