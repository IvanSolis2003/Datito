import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { calcularPermiso, calcularRevisionTecnica, convertirMulta } from "../src/calculos/auto.ts";
import { convertirMonto, reajustarPorIpc } from "../src/calculos/dinero.ts";
import {
  aIso,
  consultarFeriado,
  leerFecha,
  motivoInhabil,
  sumarHabiles,
} from "../src/calculos/fechas.ts";
import { montoEnPalabras } from "../src/calculos/palabras.ts";
import { validarRut } from "../src/calculos/rut.ts";
import { buscarComuna, listarComunas } from "../src/calculos/territorio.ts";
import { ErrorCalculo } from "../src/calculos/tipos.ts";
import {
  calcularGratificacion,
  calcularHonorarios,
  calcularHorasExtras,
} from "../src/calculos/trabajo.ts";
import { TERRITORIO } from "../src/datos/comunas.ts";
import { CALENDARIO } from "../src/datos/feriados.ts";
import { INDICADORES_EJEMPLO } from "../src/datos/indicadores-ejemplo.ts";
import { SERIE_IPC } from "../src/datos/ipc.ts";
import { NORMATIVA } from "../src/datos/normativa.ts";

interface Caso {
  funcion: string;
  entrada: never;
  esperado?: unknown;
  error?: string;
}

type EntradaHabil = { fecha: string; dias: number; sabadoHabil: boolean };

const FUNCIONES: Record<string, (entrada: never) => unknown> = {
  validarRut,
  montoEnPalabras,
  calcularRevisionTecnica,
  leerFecha: ({ fecha }: { fecha: string }) => aIso(leerFecha(fecha)),
  motivoInhabil: ({ fecha, sabadoHabil }: EntradaHabil) =>
    motivoInhabil(leerFecha(fecha), sabadoHabil, CALENDARIO),
  sumarHabiles: ({ fecha, dias, sabadoHabil }: EntradaHabil) =>
    aIso(sumarHabiles(leerFecha(fecha), dias, sabadoHabil, CALENDARIO).fecha),
  consultarFeriado: (entrada) => consultarFeriado(entrada, CALENDARIO),
  primeraComuna: (entrada) => buscarComuna(entrada, TERRITORIO)[0],
  buscarComuna: (entrada) => buscarComuna(entrada, TERRITORIO).map((c) => [c.nombre, c.cercania]),
  contarComunas: ({ regiones }: { regiones: string[] }) =>
    regiones.map((region) => listarComunas({ region }, TERRITORIO).length),
  calcularHorasExtras: (entrada) => calcularHorasExtras(entrada, NORMATIVA),
  calcularHonorarios: (entrada) => calcularHonorarios(entrada, NORMATIVA),
  calcularGratificacion: (entrada) => calcularGratificacion(entrada, NORMATIVA),
  reajustarPorIpc: (entrada) => reajustarPorIpc(entrada, SERIE_IPC),
  convertirMonto: (entrada) => convertirMonto(entrada, INDICADORES_EJEMPLO),
  calcularPermiso: (entrada) => calcularPermiso(entrada, NORMATIVA),
  convertirMulta: (entrada) => convertirMulta(entrada, INDICADORES_EJEMPLO.UTM),
};

for (const archivo of ["rut", "fechas", "territorio", "trabajo", "dinero", "auto", "palabras"]) {
  const casos: Caso[] = JSON.parse(
    readFileSync(new URL(`../casos/${archivo}.json`, import.meta.url), "utf8"),
  );
  for (const { funcion, entrada, esperado, error } of casos) {
    test(`${archivo}: ${funcion} ${JSON.stringify(entrada)}`, () => {
      const ejecutar = FUNCIONES[funcion];
      assert.ok(ejecutar, `Función desconocida: ${funcion}`);
      if (error !== undefined) {
        assert.throws(
          () => ejecutar(entrada),
          (e) => e instanceof ErrorCalculo && e.message === error,
        );
        return;
      }
      const resultado = ejecutar(entrada);
      if (Array.isArray(esperado)) assert.deepEqual(resultado, esperado);
      else assert.partialDeepStrictEqual(resultado, esperado);
    });
  }
}
