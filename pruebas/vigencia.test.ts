import assert from "node:assert/strict";
import { test } from "node:test";
import { calcularPermiso } from "../src/calculos/auto.ts";
import { archivoCalendario } from "../src/calculos/fechas.ts";
import {
  calcularGratificacion,
  calcularHonorarios,
  calcularHorasExtras,
} from "../src/calculos/trabajo.ts";
import { NORMATIVA } from "../src/datos/normativa.ts";

test("sin un valor vigente entrega un error claro", () => {
  assert.throws(
    () => calcularGratificacion({ remuneracion: 1000000, anio: 2027 }, NORMATIVA),
    { name: "ErrorCalculo", message: "No hay un valor vigente para el ingreso mínimo al 31-12-2027." },
  );
  assert.throws(() => calcularPermiso({ tasacion: 8000000, anio: 2027 }, NORMATIVA), { name: "ErrorCalculo" });
  assert.throws(
    () => calcularHonorarios({ monto: 800000, tipo: "bruto", fecha: "2029-01-01" }, NORMATIVA),
    { name: "ErrorCalculo" },
  );
  assert.throws(
    () => calcularHorasExtras({ sueldo: 800000, horas: 10, recargo: 50, fecha: "2028-04-26" }, NORMATIVA),
    { name: "ErrorCalculo" },
  );
});

test("la normativa no tiene períodos invertidos ni superpuestos", () => {
  for (const a of NORMATIVA) {
    assert.ok(a.desde <= a.hasta);
    assert.match(a.fuente, /^https:\/\//);
    for (const b of NORMATIVA) {
      if (a === b || a.clave !== b.clave) continue;
      assert.ok(a.hasta < b.desde || b.hasta < a.desde, `${a.clave}: ${a.desde} y ${b.desde}`);
    }
  }
});

test("el archivo de calendario escapa el texto y programa el aviso", () => {
  const archivo = archivoCalendario({
    texto: "Pagar, luego; avisar",
    fecha: "2026-12-31",
    diasAntes: 3,
    identificador: "prueba",
    creado: new Date("2026-12-24T12:00:00.000Z"),
  });
  assert.match(archivo, /SUMMARY:Pagar\\, luego\\; avisar\r\n/);
  assert.match(archivo, /DTSTAMP:20261224T120000Z\r\n/);
  assert.match(archivo, /DTSTART;VALUE=DATE:20261231\r\nDTEND;VALUE=DATE:20270101\r\n/);
  assert.match(archivo, /TRIGGER:-P3D\r\n/);
});
