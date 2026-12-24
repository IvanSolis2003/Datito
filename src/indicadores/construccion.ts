import type { Indicadores } from "../calculos/dinero.ts";
import { INDICADORES_EJEMPLO } from "../datos/indicadores-ejemplo.ts";
import { consultarIndicadores } from "./consultar.ts";

const TIEMPO_MAXIMO_MS = 30_000;

export interface IndicadoresDeConstruccion {
  indicadores: Indicadores;
  sonDeEjemplo: boolean;
}

export async function indicadoresDeConstruccion(
  entorno: Readonly<Record<string, string | undefined>> = process.env,
): Promise<IndicadoresDeConstruccion> {
  const url = entorno.N8N_INDICADORES_URL;
  const secreto = entorno.N8N_INDICADORES_SECRETO;
  if (!url || !secreto) {
    if (entorno.NODE_ENV === "development" || entorno.INDICADORES_DE_EJEMPLO === "si") {
      return { indicadores: INDICADORES_EJEMPLO, sonDeEjemplo: true };
    }
    throw new Error("Faltan N8N_INDICADORES_URL y N8N_INDICADORES_SECRETO para construir el sitio.");
  }
  const indicadores = await consultarIndicadores({ url, secreto, tiempoMaximo: TIEMPO_MAXIMO_MS });
  if (!indicadores.UF) throw new Error("La respuesta de indicadores no trae una UF válida.");
  return { indicadores, sonDeEjemplo: false };
}
