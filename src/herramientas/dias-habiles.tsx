"use client";

import type { ReactNode } from "react";
import { consultarDiaHabil, sumarDiasHabiles } from "../calculos/fechas.ts";
import { Calculadora } from "../componentes/Calculadora.tsx";
import { CALENDARIO } from "../datos/feriados.ts";
import { numero, texto, type Definicion, type Valores } from "./tipos.ts";

const soloRevisar = (valores: Valores) => texto(valores, "accion") === "revisar";

const DEFINICION: Definicion = {
  id: "dias-habiles",
  ruta: "/dias-habiles",
  campos: [
    {
      id: "accion",
      etiqueta: "Quiero",
      tipo: "segmentado",
      inicial: "sumar",
      opciones: [
        { valor: "sumar", texto: "Sumar días" },
        { valor: "revisar", texto: "Revisar una fecha" },
      ],
    },
    {
      id: "fecha",
      etiqueta: "Fecha",
      tipo: "fecha",
      inicial: "2026-12-24",
      min: "2026-01-01",
      max: "2027-12-31",
      mediaColumna: true,
    },
    {
      id: "dias",
      etiqueta: "Días hábiles",
      tipo: "numero",
      inicial: "10",
      min: -500,
      max: 500,
      paso: 1,
      mediaColumna: true,
      deshabilitado: soloRevisar,
    },
    {
      id: "calendario",
      etiqueta: "Días que cuentan",
      tipo: "segmentado",
      inicial: "viernes",
      opciones: [
        { valor: "viernes", texto: "Lunes a viernes" },
        { valor: "sabado", texto: "Lunes a sábado" },
      ],
    },
  ],
  nota: "Escribe un número negativo para contar hacia atrás. El día inicial no se cuenta.",
  calcular: (valores) => {
    const fecha = texto(valores, "fecha");
    const sabadoHabil = texto(valores, "calendario") === "sabado";
    return soloRevisar(valores)
      ? consultarDiaHabil({ fecha, sabadoHabil }, CALENDARIO)
      : sumarDiasHabiles({ fecha, dias: numero(valores, "dias"), sabadoHabil }, CALENDARIO);
  },
  evento: () => "Vence el plazo",
};

export function CalculadoraDiasHabiles({ hoy, children }: { hoy: string; children: ReactNode }) {
  return (
    <Calculadora definicion={DEFINICION} hoy={hoy}>
      {children}
    </Calculadora>
  );
}
