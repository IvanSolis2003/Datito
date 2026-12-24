import { aIso, leerFecha, sumarDias } from "../calculos/fechas.ts";

export const PRIMERA_FECHA = "2010-01-01";
const DIAS_FUTUROS = 60;

export const ultimaFecha = (hoy: string): string => aIso(sumarDias(leerFecha(hoy), DIAS_FUTUROS));

export function esFechaConsultable(fecha: string, hoy: string): boolean {
  try {
    leerFecha(fecha);
  } catch {
    return false;
  }
  return fecha >= PRIMERA_FECHA && fecha <= ultimaFecha(hoy);
}
