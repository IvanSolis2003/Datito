"use client";

import type { ReactNode } from "react";
import { calcularHorasExtras } from "../calculos/trabajo.ts";
import { Calculadora } from "../componentes/Calculadora.tsx";
import { NORMATIVA } from "../datos/normativa.ts";
import { numero, type Definicion } from "./tipos.ts";

const DEFINICION: Definicion = {
  id: "horas-extras",
  ruta: "/horas-extras",
  campos: [
    {
      id: "sueldo",
      etiqueta: "Sueldo mensual",
      tipo: "pesos",
      inicial: "800000",
      ayuda: "El sueldo convenido para tu jornada ordinaria, antes de descuentos.",
    },
    {
      id: "horas",
      etiqueta: "Horas extras",
      tipo: "numero",
      inicial: "10",
      min: 0.5,
      max: 200,
      paso: 0.5,
      mediaColumna: true,
    },
    {
      id: "recargo",
      etiqueta: "Recargo",
      tipo: "seleccion",
      inicial: "50",
      mediaColumna: true,
      opciones: [
        { valor: "50", texto: "50 % (mínimo legal)" },
        { valor: "75", texto: "75 %" },
        { valor: "100", texto: "100 %" },
      ],
    },
  ],
  calcular: (valores, hoy) =>
    calcularHorasExtras(
      {
        sueldo: numero(valores, "sueldo"),
        horas: numero(valores, "horas"),
        recargo: numero(valores, "recargo"),
        fecha: hoy,
      },
      NORMATIVA,
    ),
};

export function CalculadoraHorasExtras({ hoy, children }: { hoy: string; children: ReactNode }) {
  return (
    <Calculadora definicion={DEFINICION} hoy={hoy}>
      {children}
    </Calculadora>
  );
}
