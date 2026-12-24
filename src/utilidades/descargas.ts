import { archivoCalendario } from "../calculos/fechas.ts";
import type { Resultado } from "../calculos/tipos.ts";

export function descargar(contenido: Blob, nombre: string): void {
  const direccion = URL.createObjectURL(contenido);
  const enlace = document.createElement("a");
  enlace.href = direccion;
  enlace.download = nombre;
  document.body.append(enlace);
  enlace.click();
  enlace.remove();
  setTimeout(() => URL.revokeObjectURL(direccion), 10_000);
}

export function descargarEvento(texto: string, fecha: string): void {
  const archivo = archivoCalendario({
    texto,
    fecha,
    diasAntes: 1,
    identificador: crypto.randomUUID(),
    creado: new Date(),
  });
  descargar(new Blob([archivo], { type: "text/calendar" }), "recordatorio.ics");
}

export function resultadoComoTexto(resultado: Resultado): string {
  return [
    resultado.titulo,
    ...resultado.filas.map(
      ({ concepto, detalle, valor }) =>
        `${concepto}${detalle ? ` (${detalle})` : ""}${valor ? `: ${valor}` : ""}`,
    ),
    `${resultado.etiqueta}: ${resultado.valor}`,
    resultado.nota,
    `Fuente: ${resultado.fuente} ${resultado.enlace}`,
  ].join("\n");
}
