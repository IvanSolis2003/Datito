"use client";

import type { ReactNode } from "react";
import { reajustarPorIpc } from "../calculos/dinero.ts";
import { Calculadora } from "../componentes/Calculadora.tsx";
import { SERIE_IPC } from "../datos/ipc.ts";
import { numero, texto, type Definicion } from "./tipos.ts";

const MESES = SERIE_IPC.map(({ mes }) => ({ valor: mes, texto: mes }));

const DEFINICION: Definicion = {
  id: "reajuste-ipc",
  ruta: "/reajuste-ipc",
  campos: [
    { id: "monto", etiqueta: "Monto actual", tipo: "pesos", inicial: "500000" },
    {
      id: "desde",
      etiqueta: "Desde",
      tipo: "seleccion",
      inicial: MESES.at(0)!.valor,
      mediaColumna: true,
      opciones: MESES,
    },
    {
      id: "hasta",
      etiqueta: "Hasta",
      tipo: "seleccion",
      inicial: MESES.at(-1)!.valor,
      mediaColumna: true,
      opciones: MESES,
    },
  ],
  nota: "El contrato define qué meses comparar. Normalmente se parte del mes anterior al inicio del período.",
  calcular: (valores) =>
    reajustarPorIpc(
      { monto: numero(valores, "monto"), desde: texto(valores, "desde"), hasta: texto(valores, "hasta") },
      SERIE_IPC,
    ),
};

export function CalculadoraReajusteIpc({ hoy, children }: { hoy: string; children: ReactNode }) {
  return (
    <Calculadora definicion={DEFINICION} hoy={hoy}>
      {children}
    </Calculadora>
  );
}
