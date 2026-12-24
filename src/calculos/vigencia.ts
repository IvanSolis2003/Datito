import { ErrorCalculo } from "./tipos.ts";

export type ClaveNormativa =
  | "retencion_honorarios"
  | "ingreso_minimo"
  | "jornada_semanal"
  | "utm_enero";

export interface ParametroNormativo {
  clave: ClaveNormativa;
  valor: number;
  desde: string;
  hasta: string;
  norma: string;
  fuente: string;
  revisado: string;
}

const NOMBRES: Record<ClaveNormativa, string> = {
  retencion_honorarios: "la retención de honorarios",
  ingreso_minimo: "el ingreso mínimo",
  jornada_semanal: "la jornada semanal",
  utm_enero: "la UTM de enero",
};

export function parametroVigente(
  normativa: readonly ParametroNormativo[],
  clave: ClaveNormativa,
  fecha: string,
): ParametroNormativo {
  const vigente = normativa.find((p) => p.clave === clave && p.desde <= fecha && fecha <= p.hasta);
  if (!vigente) {
    const dia = fecha.split("-").reverse().join("-");
    throw new ErrorCalculo(`No hay un valor vigente para ${NOMBRES[clave]} al ${dia}.`);
  }
  return vigente;
}
