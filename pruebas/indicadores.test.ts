import assert from "node:assert/strict";
import { afterEach, beforeEach, mock, test } from "node:test";
import { onRequest } from "../functions/api/indicadores.ts";
import { convertirMonto } from "../src/calculos/dinero.ts";
import { aIso, leerFecha, sumarDias } from "../src/calculos/fechas.ts";
import { leerDecimal } from "../src/calculos/formato.ts";
import { indicadoresDeConstruccion } from "../src/indicadores/construccion.ts";
import { esFechaConsultable } from "../src/indicadores/fecha.ts";
import { normalizarIndicadores } from "../src/indicadores/normalizar.ts";
import { hoyEnChile } from "../src/utilidades/hoy.ts";

const lectura = (indicador: string, valor: unknown, fecha_vigencia: unknown = "2026-12-01") => ({
  indicador,
  valor,
  fecha_vigencia,
  aviso: null,
});
const COMPLETA = {
  indicadores: [
    lectura("uf", "41622.24", "2026-12-24"),
    lectura("dolar", "1017.05", "2026-12-24"),
    lectura("euro", "1085.55", "2026-12-24"),
    lectura("utm", "72802"),
    lectura("ipc", "-0.2", "2026-11-01"),
  ],
};
const SIN_IPC = { indicadores: COMPLETA.indicadores.slice(0, 4) };
const ENTORNO = {
  N8N_INDICADORES_URL: "https://n8n.invalid/webhook/datito-indicadores",
  N8N_INDICADORES_SECRETO: "valor-de-prueba",
};

let guardadas: Map<string, Response>;
let responder: () => Promise<Response>;
const consulta = mock.method(globalThis, "fetch", (...argumentos: Parameters<typeof fetch>) => {
  void argumentos;
  return responder();
});

beforeEach(() => {
  guardadas = new Map();
  responder = async () => Response.json(COMPLETA);
  consulta.mock.resetCalls();
  Object.defineProperty(globalThis, "caches", {
    configurable: true,
    value: {
      default: {
        match: async (clave: Request) => guardadas.get(clave.url)?.clone(),
        put: async (clave: Request, respuesta: Response) => void guardadas.set(clave.url, respuesta),
      },
    },
  });
});

afterEach(() => {
  Reflect.deleteProperty(globalThis, "caches");
});

const pedir = (ruta: string, opciones: RequestInit = {}, env: Partial<typeof ENTORNO> = ENTORNO) =>
  onRequest({
    request: new Request(`https://datito.invalid/api/indicadores${ruta}`, opciones),
    env,
    waitUntil: () => {},
  });

test("normaliza los valores y conserva la fecha de cada indicador", () => {
  const { UF, UTM, IPC } = normalizarIndicadores(COMPLETA);
  assert.deepEqual(UF, { valor: 41622.24, fecha: "2026-12-24", nombre: "Unidad de Fomento" });
  assert.equal(UTM?.fecha, "2026-12-01");
  assert.equal(IPC?.valor, -0.2);
});

test("descarta lecturas inválidas", () => {
  const indicadores = [
    lectura("uf", "0"),
    lectura("dolar", "abc"),
    lectura("euro", "1000", "2026-02-30"),
    lectura("utm", ""),
    lectura("bitcoin", "1"),
    null,
  ];
  assert.deepEqual(normalizarIndicadores({ indicadores }), {});
  for (const datos of [null, {}, [], "texto", { indicadores: "uf" }]) {
    assert.deepEqual(normalizarIndicadores(datos), {});
  }
});

test("la construcción falla sin configuración o sin una UF válida", async () => {
  await assert.rejects(indicadoresDeConstruccion({ NODE_ENV: "production" }), /Faltan/);
  responder = async () => Response.json({ indicadores: COMPLETA.indicadores.slice(1) });
  await assert.rejects(indicadoresDeConstruccion(ENTORNO), /UF válida/);
  responder = async () => new Response("", { status: 503 });
  await assert.rejects(indicadoresDeConstruccion(ENTORNO), /503/);
});

test("cada consulta es única para que Next no reutilice valores de otra construcción", async () => {
  await indicadoresDeConstruccion(ENTORNO);
  await indicadoresDeConstruccion(ENTORNO);
  const [primera, segunda] = consulta.mock.calls.map(({ arguments: [, opciones] }) =>
    new Headers(opciones?.headers).get("X-Datito-Consulta-Unica"),
  );
  assert.ok(primera && segunda && primera !== segunda);
});

test("la construcción solo usa datos de ejemplo cuando corresponde y los marca", async () => {
  assert.equal((await indicadoresDeConstruccion({ NODE_ENV: "development" })).sonDeEjemplo, true);
  assert.equal((await indicadoresDeConstruccion({ INDICADORES_DE_EJEMPLO: "si" })).sonDeEjemplo, true);
  assert.equal(
    (await indicadoresDeConstruccion({ ...ENTORNO, INDICADORES_DE_EJEMPLO: "si" })).sonDeEjemplo,
    false,
  );
});

test("la función envía el secreto en la cabecera y no lo devuelve", async () => {
  const respuesta = await pedir("?fecha=2026-12-01&otro=1");
  const [direccion, opciones] = consulta.mock.calls[0]!.arguments;
  assert.equal(String(direccion), `${ENTORNO.N8N_INDICADORES_URL}?fecha=2026-12-01`);
  assert.equal(new Headers(opciones?.headers).get("X-Datito-Secret"), ENTORNO.N8N_INDICADORES_SECRETO);
  assert.ok(!(await respuesta.text()).includes(ENTORNO.N8N_INDICADORES_SECRETO));
});

test("la función guarda 1 hora la respuesta actual y 30 días una fecha pasada", async () => {
  assert.match((await pedir("")).headers.get("Cache-Control")!, /s-maxage=3600$/);
  assert.match((await pedir(`?fecha=${hoyEnChile()}`)).headers.get("Cache-Control")!, /s-maxage=3600$/);
  assert.match((await pedir("?fecha=2020-01-01")).headers.get("Cache-Control")!, /s-maxage=2592000$/);
  await pedir("?fecha=2020-01-01&ruido=1");
  assert.equal(consulta.mock.callCount(), 3);
});

test("la función no guarda respuestas incompletas ni errores", async () => {
  responder = async () => Response.json(SIN_IPC);
  const incompleta = await pedir("?fecha=2020-01-01");
  assert.equal(incompleta.status, 200);
  assert.equal(incompleta.headers.get("Cache-Control"), "no-store");
  const fallas = [
    async () => new Response("", { status: 500 }),
    async () => new Response("no es json"),
    async () => Response.json({ indicadores: [] }),
    async () => {
      throw new DOMException("sin respuesta", "TimeoutError");
    },
  ];
  for (const falla of fallas) {
    responder = falla;
    const respuesta = await pedir("");
    assert.equal(respuesta.status, 503);
    assert.equal(respuesta.headers.get("Cache-Control"), "no-store");
  }
  assert.equal(guardadas.size, 0);
  assert.equal((await pedir("", {}, {})).status, 503);
});

test("la función rechaza fechas y métodos no permitidos sin consultar", async () => {
  const lejana = aIso(sumarDias(leerFecha(hoyEnChile()), 61));
  for (const fecha of ["", "hola", "2026-02-30", "2009-12-31", "2026-1-1", lejana]) {
    assert.equal((await pedir(`?fecha=${fecha}`)).status, 400, fecha);
  }
  assert.equal((await pedir("", { method: "POST" })).status, 405);
  assert.equal(consulta.mock.callCount(), 0);
  assert.ok(esFechaConsultable("2027-02-22", "2026-12-24"));
  assert.ok(!esFechaConsultable("2027-02-23", "2026-12-24"));
});

test("convertir avisa cuando falta el indicador", () => {
  assert.throws(() => convertirMonto({ monto: 1, de: "UTM", a: "CLP" }, {}), {
    name: "ErrorCalculo",
    message: "No hay un valor de UTM para la fecha elegida.",
  });
});

test("los decimales se leen con coma y un punto ambiguo se rechaza", () => {
  assert.equal(leerDecimal("1.234,5"), 1234.5);
  assert.equal(leerDecimal(" 10 "), 10);
  assert.equal(leerDecimal("1.000"), 1000);
  for (const texto of ["10.5", "", "1,2,3", "-1", "1e5"]) assert.ok(Number.isNaN(leerDecimal(texto)), texto);
});
