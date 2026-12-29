import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { HERRAMIENTAS } from "../src/herramientas/catalogo.ts";
import { comoJson, datosEstructuradosDe } from "../src/seo/datos-estructurados.ts";
import { metadatosDe } from "../src/seo/metadatos.ts";
import { INFORMATIVAS, INICIO, PAGINAS, RUTAS, RUTAS_INFORMATIVAS } from "../src/seo/paginas.ts";

test("cada herramienta del catálogo tiene página y datos de SEO", () => {
  assert.deepEqual([...RUTAS].sort(), HERRAMIENTAS.map(({ ruta }) => ruta).sort());
  for (const ruta of [...RUTAS, ...RUTAS_INFORMATIVAS])
    assert.ok(existsSync(new URL(`../src/app${ruta}/page.tsx`, import.meta.url)), ruta);
});

test("títulos, descripciones y encabezados son únicos y de largo razonable", () => {
  const paginas = [INICIO, ...Object.values(PAGINAS), ...Object.values(INFORMATIVAS)];
  for (const campo of ["titulo", "descripcion", "encabezado"] as const) {
    assert.equal(new Set(paginas.map((pagina) => pagina[campo])).size, paginas.length, campo);
  }
  for (const { titulo, descripcion } of paginas) {
    assert.ok(`${titulo} | Datito`.length <= 65, titulo);
    assert.ok(descripcion.length >= 90 && descripcion.length <= 160, `${descripcion.length}: ${descripcion}`);
  }
});

test("las páginas relacionadas no apuntan a sí mismas ni se repiten", () => {
  for (const ruta of RUTAS) {
    const { relacionadas } = PAGINAS[ruta];
    assert.ok(relacionadas.length > 0 && !relacionadas.includes(ruta), ruta);
    assert.equal(new Set(relacionadas).size, relacionadas.length, ruta);
  }
});

test("cada página declara su canónica y su imagen social", () => {
  const { alternates, openGraph } = metadatosDe("/feriados");
  assert.equal(alternates?.canonical, "/feriados");
  assert.match(JSON.stringify(openGraph?.images), /\/social\/feriados\.png/);
});

test("los datos estructurados no inventan opiniones y escapan el HTML", () => {
  const texto = comoJson(datosEstructuradosDe("/honorarios"));
  assert.match(texto, /"WebApplication"/);
  assert.match(texto, /"BreadcrumbList"/);
  assert.doesNotMatch(texto, /rating|review/i);
  assert.equal(comoJson({ a: "</script>" }), '{"a":"\\u003c/script>"}');
});
