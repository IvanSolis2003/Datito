"use client";

import Link from "next/link";
import { useState } from "react";
import { normalizar } from "../calculos/territorio.ts";
import { herramientasDe, SECCIONES } from "../herramientas/catalogo.ts";

export function Buscador() {
  const [consulta, setConsulta] = useState("");
  const buscada = normalizar(consulta);
  const secciones = SECCIONES.map((seccion) => ({
    seccion,
    herramientas: herramientasDe(seccion).filter(({ nombre, resumen, claves }) =>
      normalizar([nombre, resumen, claves, seccion].join(" ")).includes(buscada),
    ),
  })).filter(({ herramientas }) => herramientas.length > 0);

  return (
    <>
      <label htmlFor="buscar" className="sr-only">
        Buscar herramienta
      </label>
      <input
        id="buscar"
        type="search"
        autoComplete="off"
        placeholder="Busca: boleta, UF, feriado, plazo"
        className="mt-5 min-h-[50px] w-full max-w-[460px] rounded-md border-2 border-enlace bg-fondo px-3.5 py-2.5 text-[17px] font-medium placeholder:text-suave"
        value={consulta}
        onChange={(e) => setConsulta(e.target.value)}
      />
      <div className="mt-8 grid gap-x-[clamp(28px,5vw,72px)] gap-y-9 min-[701px]:grid-cols-2">
        {secciones.map(({ seccion, herramientas }) => (
          <div key={seccion}>
            <h3 className="border-b-3 border-enlace pb-3">{seccion}</h3>
            {herramientas.map(({ ruta, nombre, resumen }) => (
              <Link key={ruta} href={ruta} className="tarjeta group block border-b border-linea py-3.5">
                <strong className="block text-[17px] group-hover:text-enlace group-hover:underline">{nombre}</strong>
                <span className="text-suave">{resumen}</span>
              </Link>
            ))}
          </div>
        ))}
      </div>
      <p role="status" className="mt-6">
        {secciones.length === 0 && "No hay una herramienta con ese nombre. Prueba con otra palabra."}
      </p>
    </>
  );
}
