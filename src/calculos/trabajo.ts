import { FUENTES } from "../datos/fuentes.ts";
import { leerFecha } from "./fechas.ts";
import { cantidad, pesos, porcentaje } from "./formato.ts";
import { ErrorCalculo, exigirPositivo, fila, type Resultado } from "./tipos.ts";
import { parametroVigente, type ParametroNormativo } from "./vigencia.ts";

type Normativa = readonly ParametroNormativo[];

const DIRECCION_DEL_TRABAJO = "Dirección del Trabajo";

export function calcularHorasExtras(
  { sueldo, horas, recargo, fecha }: { sueldo: number; horas: number; recargo: number; fecha: string },
  normativa: Normativa,
): Resultado {
  exigirPositivo(sueldo, "un sueldo");
  if (!(horas > 0 && horas <= 200)) throw new ErrorCalculo("Ingresa entre 0,5 y 200 horas.");
  leerFecha(fecha);
  const horasDelMes = parametroVigente(normativa, "jornada_semanal", fecha).valor * 4;
  const ordinaria = ((sueldo / 30) * 28) / horasDelMes;
  const extra = ordinaria * (1 + recargo / 100);
  return {
    titulo: "Horas extras",
    filas: [
      fila("Sueldo mensual", "", pesos(sueldo)),
      fila("Hora ordinaria", `sueldo ÷ 30 × 28 ÷ ${horasDelMes}`, pesos(ordinaria)),
      fila("Hora extra", `con recargo de ${recargo} %`, pesos(extra)),
      fila("Horas trabajadas", "", cantidad(horas)),
    ],
    etiqueta: "Total por horas extras",
    valor: pesos(extra * horas),
    fuente: DIRECCION_DEL_TRABAJO,
    enlace: FUENTES.horaExtra,
    nota: "Monto bruto, antes de descuentos.",
  };
}

export function calcularHonorarios(
  { monto, tipo, fecha }: { monto: number; tipo: "bruto" | "liquido"; fecha: string },
  normativa: Normativa,
): Resultado & { bruto: number; liquido: number } {
  exigirPositivo(monto, "un monto");
  const anio = leerFecha(fecha).getUTCFullYear();
  const tasa = parametroVigente(normativa, "retencion_honorarios", fecha).valor;
  const desdeBruto = tipo === "bruto";
  const bruto = desdeBruto ? monto : Math.round(monto / (1 - tasa));
  const retencion = desdeBruto ? Math.round(bruto * tasa) : bruto - monto;
  const liquido = bruto - retencion;
  return {
    titulo: `Boleta de honorarios ${anio}`,
    filas: [
      fila(
        "Monto bruto",
        desdeBruto ? "monto ingresado" : `líquido ÷ (1 - ${porcentaje(tasa * 100)})`,
        pesos(bruto),
      ),
      fila("Retención", `${porcentaje(tasa * 100)} del bruto`, pesos(-retencion)),
      fila("Líquido", "", pesos(liquido)),
    ],
    etiqueta: desdeBruto ? "Recibes" : "Debes emitir por",
    valor: pesos(desdeBruto ? liquido : bruto),
    bruto,
    liquido,
    fuente: "Servicio de Impuestos Internos",
    enlace: FUENTES.honorarios,
    nota: "La retención es un anticipo, no el impuesto final.",
  };
}

export function calcularGratificacion(
  { remuneracion, anio }: { remuneracion: number; anio: number },
  normativa: Normativa,
): Resultado {
  exigirPositivo(remuneracion, "una remuneración");
  const ingresoMinimo = parametroVigente(normativa, "ingreso_minimo", `${anio}-12-31`).valor;
  const cuarta = remuneracion * 0.25;
  const tope = (4.75 * ingresoMinimo) / 12;
  return {
    titulo: `Gratificación mensual ${anio}`,
    filas: [
      fila("Remuneración mensual", "", pesos(remuneracion)),
      fila("25 % de la remuneración", "", pesos(cuarta)),
      fila("Tope mensual", `4,75 × ${pesos(ingresoMinimo)} ÷ 12`, pesos(tope)),
      fila("Tope aplicado", "", cuarta > tope ? "Sí" : "No"),
    ],
    etiqueta: "Gratificación del mes",
    valor: pesos(Math.min(cuarta, tope)),
    fuente: DIRECCION_DEL_TRABAJO,
    enlace: FUENTES.gratificacion,
    nota: "Anticipo según el artículo 50. Puede requerir un ajuste al cierre del año.",
  };
}
