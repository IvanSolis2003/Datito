"use client";

import type { ReactNode } from "react";
import { consultarFeriado } from "../calculos/fechas.ts";
import { Calculadora } from "../componentes/Calculadora.tsx";
import { CALENDARIO } from "../datos/feriados.ts";
import { texto, type Definicion } from "./tipos.ts";

const DEFINICION: Definicion = {
  id: "feriados",
  ruta: "/feriados",
  campos: [
    {
      id: "fecha",
      etiqueta: "Fecha",
      tipo: "fecha",
      inicial: "2026-12-25",
      min: "2026-01-01",
      max: "2027-12-31",
    },
  ],
  calcular: (valores) => consultarFeriado({ fecha: texto(valores, "fecha") }, CALENDARIO),
  evento: (resultado) => (resultado.etiqueta === "Es feriado" ? resultado.valor : "Vence el plazo"),
};

export function CalculadoraFeriados({ hoy, children }: { hoy: string; children: ReactNode }) {
  return (
    <Calculadora definicion={DEFINICION} hoy={hoy}>
      {children}
    </Calculadora>
  );
}
