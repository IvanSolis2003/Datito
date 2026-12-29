const REPOSITORIO = "https://github.com/IvanSolis2003/Datito";

const PLANTILLA = [
  "Este reporte es público: no incluyas sueldos, RUT ni otros datos personales.",
  "",
  "¿Qué esperabas ver?",
  "",
  "¿Qué apareció?",
  "",
  "¿Qué fuente lo respalda?",
  "",
].join("\n");

export function enlaceParaReportar(tema: string): string {
  const direccion = new URL(`${REPOSITORIO}/issues/new`);
  direccion.searchParams.set("title", `Error en: ${tema}`);
  direccion.searchParams.set("body", PLANTILLA);
  return direccion.href;
}

export const ENLACE_REPOSITORIO = REPOSITORIO;
