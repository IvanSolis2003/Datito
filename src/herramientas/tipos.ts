import type { ComponentType } from "react";
import type { Resultado } from "../calculos/tipos.ts";
import type { Ruta } from "../seo/paginas.ts";

export type Valores = Readonly<Record<string, string>>;

export interface Opcion {
  valor: string;
  texto: string;
}

interface CampoBase {
  id: string;
  etiqueta: string;
  inicial: string;
  ayuda?: string;
  mediaColumna?: boolean;
  deshabilitado?: (valores: Valores) => boolean;
}

export type Campo =
  | (CampoBase & { tipo: "pesos" | "decimal" })
  | (CampoBase & { tipo: "numero"; min: number; max: number; paso: number })
  | (CampoBase & { tipo: "fecha"; min: string; max: string })
  | (CampoBase & { tipo: "seleccion"; opciones: readonly Opcion[] })
  | (CampoBase & { tipo: "segmentado"; opciones: readonly Opcion[] });

export interface Definicion {
  id: string;
  ruta: Ruta;
  campos: readonly Campo[];
  nota?: string;
  accion?: { texto: string; aplicar: (valores: Valores) => Valores };
  calcular: (valores: Valores, hoy: string) => Resultado;
  evento?: (resultado: Resultado) => string;
  Complemento?: ComponentType<{ valores: Valores }>;
}

export const texto = (valores: Valores, id: string): string => valores[id] ?? "";

export const numero = (valores: Valores, id: string): number => {
  const valor = texto(valores, id);
  return valor === "" ? NaN : Number(valor);
};
