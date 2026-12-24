import type { Indicadores } from "../../src/calculos/dinero.ts";
import { consultarIndicadores } from "../../src/indicadores/consultar.ts";
import { esFechaConsultable } from "../../src/indicadores/fecha.ts";
import { estanCompletos } from "../../src/indicadores/normalizar.ts";
import { hoyEnChile } from "../../src/utilidades/hoy.ts";

const TIEMPO_MAXIMO_MS = 8000;
const UNA_HORA = 3600;
const TREINTA_DIAS = 30 * 24 * UNA_HORA;
const CACHE_NAVEGADOR = 300;

interface Contexto {
  request: Request;
  env: { N8N_INDICADORES_URL?: string; N8N_INDICADORES_SECRETO?: string };
  waitUntil: (promesa: Promise<unknown>) => void;
}

const cacheDelBorde = () => (caches as CacheStorage & { default: Cache }).default;

function responderError(estado: number, codigo: string, mensaje: string, cabeceras = {}): Response {
  return Response.json(
    { codigo, mensaje },
    { status: estado, headers: { "Cache-Control": "no-store", ...cabeceras } },
  );
}

export async function onRequest({ request, env, waitUntil }: Contexto): Promise<Response> {
  if (request.method !== "GET") {
    return responderError(405, "METODO_NO_PERMITIDO", "Solo se permite GET.", { Allow: "GET" });
  }

  const direccion = new URL(request.url);
  const fecha = direccion.searchParams.get("fecha") ?? undefined;
  const hoy = hoyEnChile();
  if (fecha !== undefined && !esFechaConsultable(fecha, hoy)) {
    return responderError(
      400,
      "PARAMETRO_INVALIDO",
      "La fecha debe existir, tener el formato AAAA-MM-DD y estar entre 2010 y 60 días más.",
    );
  }

  const clave = new Request(`${direccion.origin}/api/indicadores${fecha ? `?fecha=${fecha}` : ""}`);
  const guardada = await cacheDelBorde().match(clave);
  if (guardada) return guardada;

  const noDisponible = () =>
    responderError(503, "FUENTE_NO_DISPONIBLE", "Los indicadores no están disponibles en este momento.");
  const { N8N_INDICADORES_URL: url, N8N_INDICADORES_SECRETO: secreto } = env;
  if (!url || !secreto) return noDisponible();

  let indicadores: Indicadores;
  try {
    indicadores = await consultarIndicadores({ url, secreto, fecha, tiempoMaximo: TIEMPO_MAXIMO_MS });
  } catch {
    return noDisponible();
  }
  if (Object.keys(indicadores).length === 0) return noDisponible();
  if (!estanCompletos(indicadores)) {
    return Response.json({ indicadores }, { headers: { "Cache-Control": "no-store" } });
  }

  const duracion = fecha && fecha < hoy ? TREINTA_DIAS : UNA_HORA;
  const respuesta = Response.json(
    { indicadores },
    { headers: { "Cache-Control": `public, max-age=${CACHE_NAVEGADOR}, s-maxage=${duracion}` } },
  );
  waitUntil(cacheDelBorde().put(clave, respuesta.clone()));
  return respuesta;
}
