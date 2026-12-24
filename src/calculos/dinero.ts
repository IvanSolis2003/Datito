import { FUENTES } from "../datos/fuentes.ts";
import { fechaCorta, leerFecha } from "./fechas.ts";
import { decimal, pesos, porcentaje } from "./formato.ts";
import { ErrorCalculo, exigirPositivo, fila, type Resultado } from "./tipos.ts";

export type CodigoIndicador = "UF" | "UTM" | "USD" | "EUR" | "IPC";
export type Unidad = "CLP" | Exclude<CodigoIndicador, "IPC">;

export interface Indicador {
  valor: number;
  fecha: string;
  nombre: string;
  aviso?: string;
}

export type Indicadores = Readonly<Partial<Record<CodigoIndicador, Indicador>>>;

export interface MesIpc {
  mes: string;
  indice: number;
}

function exigirIndicador(unidad: Exclude<Unidad, "CLP">, indicadores: Indicadores): Indicador {
  const indicador = indicadores[unidad];
  if (!indicador) throw new ErrorCalculo(`No hay un valor de ${unidad} para la fecha elegida.`);
  return indicador;
}

function conUnidad(numero: number, unidad: Unidad): string {
  if (unidad === "CLP") return pesos(numero);
  const texto =
    unidad === "UF" || unidad === "UTM" ? decimal(numero, 4).replace(/,?0+$/, "") : decimal(numero);
  return `${texto} ${unidad}`;
}

export function convertirMonto(
  { monto, de, a }: { monto: number; de: Unidad; a: Unidad },
  indicadores: Indicadores,
): Resultado {
  if (!(monto >= 0)) throw new ErrorCalculo("Ingresa un monto válido.");
  const factor = (unidad: Unidad) => (unidad === "CLP" ? 1 : exigirIndicador(unidad, indicadores).valor);
  const convertido = Math.round(((monto * factor(de)) / factor(a)) * 1e6) / 1e6;
  const usadas = [...new Set([de, a])].filter((unidad) => unidad !== "CLP");
  return {
    titulo: `Conversión de ${de} a ${a}`,
    filas: [
      fila("Monto", "", conUnidad(monto, de)),
      ...usadas.map((unidad) => {
        const { nombre, fecha, valor } = exigirIndicador(unidad, indicadores);
        return fila(
          nombre,
          `vigente al ${fechaCorta(leerFecha(fecha))}`,
          `$${decimal(valor, unidad === "UTM" ? 0 : 2)}`,
        );
      }),
    ],
    etiqueta: "Equivale a",
    valor: conUnidad(convertido, a),
    fuente: "Banco Central de Chile",
    enlace: FUENTES.bancoCentral,
    nota: "Valor de referencia, no una cotización de compra o venta.",
  };
}

export function reajustarPorIpc(
  { monto, desde, hasta }: { monto: number; desde: string; hasta: string },
  serie: readonly MesIpc[],
): Resultado {
  exigirPositivo(monto, "un monto");
  const posicionInicial = serie.findIndex((m) => m.mes === desde);
  const posicionFinal = serie.findIndex((m) => m.mes === hasta);
  const inicial = serie[posicionInicial];
  const final = serie[posicionFinal];
  if (!inicial || !final) throw new ErrorCalculo("No hay datos de IPC para uno de los meses elegidos.");
  if (posicionFinal < posicionInicial) {
    throw new ErrorCalculo("El mes final debe ser igual o posterior al inicial.");
  }
  const variacion = Math.round((final.indice / inicial.indice - 1) * 1000) / 10;
  const reajustado = Math.round(monto * (1 + variacion / 100));
  return {
    titulo: "Reajuste por IPC",
    filas: [
      fila("Monto actual", "", pesos(monto)),
      fila("Período", "", `${inicial.mes} a ${final.mes}`),
      fila("Variación", "comparando inicio y final", porcentaje(variacion, 1)),
      fila("Diferencia", "", pesos(reajustado - monto)),
    ],
    etiqueta: "Monto reajustado",
    valor: pesos(reajustado),
    fuente: "INE, serie publicada por calcular.cl",
    enlace: FUENTES.ipc,
    nota: "Puede diferir en 0,1 puntos del cálculo oficial.",
  };
}
