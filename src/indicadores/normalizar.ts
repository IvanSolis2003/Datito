import type { CodigoIndicador, Indicador, Indicadores } from "../calculos/dinero.ts";
import { leerFecha } from "../calculos/fechas.ts";

export const CODIGOS: readonly CodigoIndicador[] = ["UF", "USD", "EUR", "UTM", "IPC"];

export const NOMBRES: Readonly<Record<CodigoIndicador, string>> = {
  UF: "Unidad de Fomento",
  USD: "Dólar observado",
  EUR: "Euro",
  UTM: "Unidad Tributaria Mensual",
  IPC: "IPC, variación mensual",
};

const CODIGO_EN_CHILE_MCP: Readonly<Record<CodigoIndicador, string>> = {
  UF: "uf",
  USD: "dolar",
  EUR: "euro",
  UTM: "utm",
  IPC: "ipc",
};

interface Lectura {
  indicador?: unknown;
  valor?: unknown;
  fecha_vigencia?: unknown;
  aviso?: unknown;
}

function esFecha(texto: unknown): texto is string {
  if (typeof texto !== "string") return false;
  try {
    leerFecha(texto);
    return true;
  } catch {
    return false;
  }
}

function leerIndicador(lectura: Lectura | undefined, codigo: CodigoIndicador): Indicador | null {
  if (!lectura || !esFecha(lectura.fecha_vigencia)) return null;
  if (typeof lectura.valor !== "string" && typeof lectura.valor !== "number") return null;
  const valor = lectura.valor === "" ? NaN : Number(lectura.valor);
  if (!Number.isFinite(valor) || (codigo !== "IPC" && valor <= 0)) return null;
  return {
    valor,
    fecha: lectura.fecha_vigencia,
    nombre: NOMBRES[codigo],
    ...(typeof lectura.aviso === "string" && lectura.aviso ? { aviso: lectura.aviso } : {}),
  };
}

export function normalizarIndicadores(datos: unknown): Indicadores {
  const lista = (datos as { indicadores?: unknown } | null)?.indicadores;
  if (!Array.isArray(lista)) return {};
  const lecturas = lista as (Lectura | null)[];
  return Object.fromEntries(
    CODIGOS.flatMap((codigo) => {
      const lectura = lecturas.find((l) => l?.indicador === CODIGO_EN_CHILE_MCP[codigo]);
      const indicador = leerIndicador(lectura ?? undefined, codigo);
      return indicador ? [[codigo, indicador]] : [];
    }),
  );
}

export const estanCompletos = (indicadores: Indicadores): boolean =>
  CODIGOS.every((codigo) => indicadores[codigo]);
