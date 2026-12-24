import { FUENTES } from "../datos/fuentes.ts";
import type { Indicador } from "./dinero.ts";
import { leerFecha, nombreMes } from "./fechas.ts";
import { cantidad, pesos, porcentaje } from "./formato.ts";
import { ErrorCalculo, exigirPositivo, fila, type Resultado } from "./tipos.ts";
import { parametroVigente, type ParametroNormativo } from "./vigencia.ts";

const TRAMOS_PERMISO = [
  { hasta: 60, tasa: 0.01 },
  { hasta: 120, tasa: 0.02 },
  { hasta: 250, tasa: 0.03 },
  { hasta: 400, tasa: 0.04 },
  { hasta: Infinity, tasa: 0.045 },
];
const MINIMO_PERMISO_UTM = 0.5;
const MES_POR_DIGITO = [1, 3, 4, 5, 6, 7, 8, 9, 10, 0];

export function calcularPermiso(
  { tasacion, anio }: { tasacion: number; anio: number },
  normativa: readonly ParametroNormativo[],
): Resultado {
  exigirPositivo(tasacion, "una tasación");
  const utm = parametroVigente(normativa, "utm_enero", `${anio}-01-01`).valor;
  const tasacionUtm = tasacion / utm;
  const tramos = [];
  let desde = 0;
  let total = 0;
  for (const { hasta, tasa } of TRAMOS_PERMISO) {
    if (tasacionUtm <= desde) break;
    const parte = (Math.min(tasacionUtm, hasta) - desde) * tasa;
    total += parte;
    tramos.push(
      fila(desde ? `Sobre ${desde} UTM` : "Primeras 60 UTM", porcentaje(tasa * 100, 1), pesos(parte * utm)),
    );
    desde = hasta;
  }
  const valor = Math.max(total, MINIMO_PERMISO_UTM) * utm;
  return {
    titulo: `Permiso de circulación ${anio}`,
    filas: [
      fila("Tasación fiscal", `equivale a ${cantidad(tasacionUtm)} UTM`, pesos(tasacion)),
      ...tramos,
      ...(total < MINIMO_PERMISO_UTM ? [fila("Mínimo legal", "media UTM", pesos(valor))] : []),
    ],
    etiqueta: "Valor anual estimado",
    valor: pesos(valor),
    fuente: "Servicio de Impuestos Internos",
    enlace: FUENTES.permiso,
    nota: `Usa la UTM de enero de ${anio}. Para autos livianos usados. El valor oficial es el que publica el SII para tu modelo.`,
  };
}

export function calcularRevisionTecnica({ digito, hoy }: { digito: number; hoy: string }): Resultado {
  const mes = MES_POR_DIGITO[digito];
  if (mes === undefined) throw new ErrorCalculo("Elige un número entre 0 y 9.");
  const fecha = leerFecha(hoy);
  const anio = fecha.getUTCFullYear() + (mes < fecha.getUTCMonth() ? 1 : 0);
  return {
    titulo: "Revisión técnica",
    filas: [
      fila("Último número de la patente", "", String(digito)),
      fila("Mes que corresponde", "calendario anual", nombreMes(mes)),
    ],
    etiqueta: "Próximo turno",
    valor: `${nombreMes(mes)} de ${anio}`,
    fuente: "ChileAtiende",
    enlace: FUENTES.revision,
    nota: "El dígito da preferencia en algunas plantas. La fecha que manda es la de vencimiento de tu certificado.",
    fecha: `${anio}-${String(mes + 1).padStart(2, "0")}-01`,
  };
}

export function convertirMulta({ multa }: { multa: number }, utm: Indicador): Resultado {
  if (!(multa > 0 && multa <= 1000)) throw new ErrorCalculo("Ingresa una multa entre 0 y 1.000 UTM.");
  const vigencia = leerFecha(utm.fecha);
  return {
    titulo: "Multa en UTM",
    filas: [
      fila("Multa", "", `${cantidad(multa)} UTM`),
      fila(
        "Valor de la UTM",
        `${nombreMes(vigencia.getUTCMonth())} de ${vigencia.getUTCFullYear()}`,
        pesos(utm.valor),
      ),
    ],
    etiqueta: "Equivale a",
    valor: pesos(multa * utm.valor),
    fuente: "Banco Central de Chile",
    enlace: FUENTES.bancoCentral,
    nota: "Referencia. El monto final lo informa el juzgado o la municipalidad.",
  };
}
