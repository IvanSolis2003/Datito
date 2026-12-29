import { INFORMATIVAS, PAGINAS } from "../seo/paginas.ts";

export const EVENTOS = ["visita", "herramienta", "pdf", "recordatorio", "iasmtech"] as const;

export type Evento = (typeof EVENTOS)[number];

export interface Registro {
  evento: Evento;
  pagina: string;
}

const esEvento = (valor: unknown): valor is Evento => EVENTOS.some((evento) => evento === valor);

export const esPagina = (valor: unknown): valor is string =>
  typeof valor === "string" &&
  (valor === "/" || Object.hasOwn(PAGINAS, valor) || Object.hasOwn(INFORMATIVAS, valor));

export function leerRegistro(texto: string): Registro | null {
  try {
    const { evento, pagina } = JSON.parse(texto) as Partial<Record<keyof Registro, unknown>>;
    return esEvento(evento) && esPagina(pagina) ? { evento, pagina } : null;
  } catch {
    return null;
  }
}
