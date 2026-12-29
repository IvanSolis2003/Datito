export async function onRequest({ next }: { next: () => Promise<Response> }): Promise<Response> {
  const original = await next();
  const respuesta = new Response(original.body, original);
  respuesta.headers.set("X-Content-Type-Options", "nosniff");
  respuesta.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  return respuesta;
}
