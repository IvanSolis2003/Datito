import type { Indicadores } from "../calculos/dinero.ts";
import { normalizarIndicadores } from "./normalizar.ts";

export async function consultarIndicadores({
  url,
  secreto,
  fecha,
  tiempoMaximo,
}: {
  url: string;
  secreto: string;
  fecha?: string;
  tiempoMaximo: number;
}): Promise<Indicadores> {
  const direccion = new URL(url);
  if (fecha) direccion.searchParams.set("fecha", fecha);
  const respuesta = await fetch(direccion, {
    headers: { "X-Datito-Secret": secreto, "X-Datito-Consulta-Unica": crypto.randomUUID() },
    redirect: "manual",
    signal: AbortSignal.timeout(tiempoMaximo),
  });
  if (!respuesta.ok) throw new Error(`El servicio de indicadores respondió con estado ${respuesta.status}`);
  return normalizarIndicadores(await respuesta.json());
}
