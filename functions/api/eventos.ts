import { leerRegistro } from "../../src/analitica/eventos.ts";

const LARGO_MAXIMO = 200;

interface Contexto {
  request: Request;
  env: { ANALITICA?: { writeDataPoint: (punto: { indexes: string[]; blobs: string[] }) => void } };
}

const responder = (status: number, headers = {}) =>
  new Response(null, { status, headers: { "Cache-Control": "no-store", ...headers } });

export async function onRequest({ request, env }: Contexto): Promise<Response> {
  if (request.method !== "POST") return responder(405, { Allow: "POST" });
  if (request.headers.get("Origin") !== new URL(request.url).origin) return responder(403);
  if (Number(request.headers.get("Content-Length") ?? Infinity) > LARGO_MAXIMO) return responder(413);

  const registro = leerRegistro(await request.text());
  if (!registro) return responder(400);

  env.ANALITICA?.writeDataPoint({ indexes: [registro.evento], blobs: [registro.evento, registro.pagina] });
  return responder(204);
}
