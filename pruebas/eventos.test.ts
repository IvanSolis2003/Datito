import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { onRequest } from "../functions/api/eventos.ts";
import { leerRegistro } from "../src/analitica/eventos.ts";
import { registrar } from "../src/analitica/registrar.ts";
import { enlaceParaReportar } from "../src/utilidades/reportes.ts";

const ORIGEN = "https://datito.invalid";

function pedir(cuerpo: string, { method = "POST", origen = ORIGEN }: { method?: string; origen?: string } = {}) {
  const puntos: { indexes: string[]; blobs: string[] }[] = [];
  const request = new Request(`${ORIGEN}/api/eventos`, {
    method,
    headers: { Origin: origen, "Content-Length": String(cuerpo.length), "User-Agent": "prueba" },
    ...(method === "POST" && { body: cuerpo }),
  });
  const respuesta = onRequest({ request, env: { ANALITICA: { writeDataPoint: (p) => void puntos.push(p) } } });
  return respuesta.then(({ status }) => ({ status, puntos }));
}

test("guarda solo el nombre del evento y la página, aunque lleguen más datos", async () => {
  const cuerpo = JSON.stringify({ evento: "pdf", pagina: "/honorarios", monto: 800000, rut: "1-9" });
  assert.deepEqual(await pedir(cuerpo), {
    status: 204,
    puntos: [{ indexes: ["pdf"], blobs: ["pdf", "/honorarios"] }],
  });
});

test("rechaza eventos, páginas y orígenes desconocidos sin guardar nada", async () => {
  const valido = JSON.stringify({ evento: "visita", pagina: "/" });
  const casos = [
    [await pedir(JSON.stringify({ evento: "otro", pagina: "/" })), 400],
    [await pedir(JSON.stringify({ evento: "visita", pagina: "/?monto=800000" })), 400],
    [await pedir(JSON.stringify({ evento: "visita", pagina: "toString" })), 400],
    [await pedir("no es json"), 400],
    [await pedir("null"), 400],
    [await pedir(valido, { origen: "https://otro.invalid" }), 403],
    [await pedir(`${valido}${" ".repeat(200)}`), 413],
    [await pedir("", { method: "GET" }), 405],
  ] as const;
  for (const [{ status, puntos }, esperado] of casos) {
    assert.equal(status, esperado);
    assert.equal(puntos.length, 0);
  }
});

const navegadorOriginal = Object.getOwnPropertyDescriptor(globalThis, "navigator")!;

const abrir = (pathname: string) =>
  Object.defineProperty(globalThis, "location", { configurable: true, value: { pathname } });

afterEach(() => {
  Object.defineProperty(globalThis, "navigator", navegadorOriginal);
  Reflect.deleteProperty(globalThis, "location");
});

test("el navegador no mide si la persona pide no ser rastreada ni en rutas desconocidas", () => {
  const envios: string[] = [];
  abrir("/feriados");
  const navegar = (preferencias: object) =>
    Object.defineProperty(globalThis, "navigator", {
      configurable: true,
      value: { sendBeacon: (_: string, cuerpo: string) => envios.push(cuerpo), ...preferencias },
    });
  for (const preferencias of [{ doNotTrack: "1" }, { globalPrivacyControl: true }]) {
    navegar(preferencias);
    registrar("visita");
  }
  assert.equal(envios.length, 0);
  navegar({});
  registrar("visita");
  abrir("/no-existe/800000");
  registrar("visita");
  assert.equal(envios.length, 1);
  assert.deepEqual(leerRegistro(envios[0]!), { evento: "visita", pagina: "/feriados" });
});

test("el enlace para reportar solo lleva el nombre de la herramienta y la plantilla", () => {
  const direccion = new URL(enlaceParaReportar("Horas extras"));
  assert.equal(direccion.origin, "https://github.com");
  assert.deepEqual([...direccion.searchParams.keys()], ["title", "body"]);
  assert.equal(direccion.searchParams.get("title"), "Error en: Horas extras");
});
