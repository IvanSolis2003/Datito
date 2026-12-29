"use client";

import type { ReactNode } from "react";
import { pesos } from "../calculos/formato.ts";
import { calcularHonorarios } from "../calculos/trabajo.ts";
import { parametroVigente } from "../calculos/vigencia.ts";
import { Calculadora } from "../componentes/Calculadora.tsx";
import { NORMATIVA } from "../datos/normativa.ts";
import { numero, texto, type Definicion, type Valores } from "./tipos.ts";

const ANIOS = ["2026", "2027", "2028"];
const finDe = (anio: string) => `${anio}-12-31`;

const calcular = (valores: Valores) =>
  calcularHonorarios(
    {
      monto: numero(valores, "monto"),
      tipo: texto(valores, "tipo") === "bruto" ? "bruto" : "liquido",
      fecha: finDe(texto(valores, "anio")),
    },
    NORMATIVA,
  );

function Comparacion({ valores }: { valores: Valores }) {
  const { bruto } = calcular(valores);
  return (
    <>
      <h2>Lo que recibirías por la misma boleta bruta</h2>
      <div className="mt-[22px] mb-10 grid gap-3">
        {ANIOS.map((anio) => {
          const tasa = parametroVigente(NORMATIVA, "retencion_honorarios", finDe(anio)).valor;
          const { liquido } = calcularHonorarios({ monto: bruto, tipo: "bruto", fecha: finDe(anio) }, NORMATIVA);
          return (
            <div
              key={anio}
              className="grid grid-cols-[52px_minmax(0,1fr)_104px] items-center gap-3 tabular-nums"
            >
              <span>{anio}</span>
              <span className="flex h-[30px] overflow-hidden rounded-[3px] bg-naranjo" aria-hidden="true">
                <span className="bg-enlace" style={{ width: `${100 - tasa * 100}%` }} />
              </span>
              <strong className="text-right">{pesos(liquido)}</strong>
            </div>
          );
        })}
        <p className="text-suave">En naranjo, la parte que se retiene.</p>
      </div>
    </>
  );
}

const DEFINICION: Definicion = {
  id: "honorarios",
  ruta: "/honorarios",
  campos: [
    {
      id: "tipo",
      etiqueta: "El monto que conozco es",
      tipo: "segmentado",
      inicial: "bruto",
      opciones: [
        { valor: "bruto", texto: "Bruto" },
        { valor: "liquido", texto: "Líquido" },
      ],
    },
    { id: "monto", etiqueta: "Monto", tipo: "pesos", inicial: "800000", mediaColumna: true },
    {
      id: "anio",
      etiqueta: "Año de emisión",
      tipo: "seleccion",
      inicial: "2027",
      mediaColumna: true,
      opciones: ANIOS.map((anio) => ({ valor: anio, texto: anio })),
    },
  ],
  calcular,
  Complemento: Comparacion,
};

export function CalculadoraHonorarios({ hoy, children }: { hoy: string; children: ReactNode }) {
  return (
    <Calculadora definicion={DEFINICION} hoy={hoy}>
      {children}
    </Calculadora>
  );
}
