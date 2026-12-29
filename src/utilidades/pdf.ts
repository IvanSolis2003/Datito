import { jsPDF } from "jspdf";
import { fechaCorta, leerFecha } from "../calculos/fechas.ts";
import type { Resultado } from "../calculos/tipos.ts";
import { REGLAS_REVISADAS } from "../datos/normativa.ts";
import { hoyEnChile } from "./hoy.ts";

type Color = [number, number, number];

const TINTA: Color = [16, 23, 43];
const GRIS: Color = [85, 96, 125];
const COBALTO: Color = [18, 64, 224];
const BLANCO: Color = [255, 255, 255];

export function crearPdf(resultado: Resultado): Blob {
  const pdf = new jsPDF({ unit: "mm", format: "a4" });
  const estilo = (grosor: "bold" | "normal", tamano: number, color: Color) =>
    pdf
      .setFont("helvetica", grosor)
      .setFontSize(tamano)
      .setTextColor(...color);

  pdf.setFillColor(...COBALTO).rect(0, 0, 210, 30, "F");
  estilo("bold", 18, BLANCO).text("Datito", 20, 19);
  estilo("bold", 20, TINTA).text(resultado.titulo, 20, 48);

  let y = 62;
  for (const { concepto, detalle, valor } of resultado.filas) {
    estilo("bold", 12, TINTA).text(concepto, 20, y);
    if (valor) pdf.text(valor, 190, y, { align: "right" });
    if (detalle) {
      const lineas: string[] = estilo("normal", 10, GRIS).splitTextToSize(detalle, 125);
      pdf.text(lineas, 20, y + 5);
      y += (lineas.length - 1) * 4.2;
    }
    pdf.setDrawColor(207, 215, 239).line(20, y + 8, 190, y + 8);
    y += 16;
  }

  estilo("normal", 12, TINTA).text(resultado.etiqueta, 20, y + 6);
  const principal: string[] = estilo("bold", resultado.valor.length > 13 ? 20 : 28, COBALTO).splitTextToSize(
    resultado.valor,
    170,
  );
  pdf.text(principal, 20, y + 18);
  y += (principal.length - 1) * 9;

  const pie = [
    resultado.nota,
    `Fuente: ${resultado.fuente}`,
    resultado.enlace,
    `Calculado el ${fechaCorta(leerFecha(hoyEnChile()))}. Reglas revisadas el ${fechaCorta(leerFecha(REGLAS_REVISADAS))}.`,
    "Resultado orientativo: no reemplaza asesoría laboral, legal ni tributaria.",
  ].join("\n");
  const lineasPie: string[] = estilo("normal", 10, GRIS).splitTextToSize(pie, 170);
  pdf.text(lineasPie, 20, y + 32);
  return pdf.output("blob");
}
