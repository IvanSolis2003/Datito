"use client";

import { useMemo, type ReactNode } from "react";
import { convertirMonto, type Indicadores, type Unidad } from "../calculos/dinero.ts";
import { leerDecimal } from "../calculos/formato.ts";
import { Calculadora } from "../componentes/Calculadora.tsx";
import { SelectorFecha } from "../componentes/SelectorFecha.tsx";
import type { IndicadoresDeConstruccion } from "../indicadores/construccion.ts";
import { useIndicadores } from "../indicadores/useIndicadores.ts";
import { texto, type Definicion } from "./tipos.ts";

const UNIDADES: readonly { valor: Unidad; texto: string }[] = [
  { valor: "CLP", texto: "Pesos (CLP)" },
  { valor: "UF", texto: "UF" },
  { valor: "UTM", texto: "UTM" },
  { valor: "USD", texto: "Dólares (USD)" },
  { valor: "EUR", texto: "Euros (EUR)" },
];

const definir = (indicadores: Indicadores): Definicion => ({
  id: "convertir-uf",
  ruta: "/convertir-uf",
  campos: [
    {
      id: "monto",
      etiqueta: "Monto",
      tipo: "decimal",
      inicial: "10",
      ayuda: "Usa coma para los decimales.",
    },
    { id: "de", etiqueta: "De", tipo: "seleccion", inicial: "UF", mediaColumna: true, opciones: UNIDADES },
    { id: "a", etiqueta: "A", tipo: "seleccion", inicial: "CLP", mediaColumna: true, opciones: UNIDADES },
  ],
  accion: {
    texto: "Invertir conversión",
    aplicar: (valores) => ({ ...valores, de: texto(valores, "a"), a: texto(valores, "de") }),
  },
  calcular: (valores) =>
    convertirMonto(
      {
        monto: leerDecimal(texto(valores, "monto")),
        de: texto(valores, "de") as Unidad,
        a: texto(valores, "a") as Unidad,
      },
      indicadores,
    ),
});

export function CalculadoraConvertirUf({
  hoy,
  iniciales,
  children,
}: {
  hoy: string;
  iniciales: IndicadoresDeConstruccion;
  children: ReactNode;
}) {
  const { indicadores, sonDeEjemplo, estado, consultar } = useIndicadores(iniciales);
  const definicion = useMemo(() => definir(indicadores), [indicadores]);
  return (
    <Calculadora
      definicion={definicion}
      hoy={hoy}
      trasFormulario={
        <>
          <SelectorFecha hoy={hoy} estado={estado} consultar={consultar} />
          {sonDeEjemplo && <p className="mt-2 font-semibold">Datos de ejemplo: no son valores actualizados.</p>}
        </>
      }
    >
      {children}
    </Calculadora>
  );
}
