"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HERRAMIENTAS, herramientasDe, SECCIONES } from "../herramientas/catalogo.ts";
import { Subnavegacion } from "./Subnavegacion.tsx";

export function Encabezado() {
  const ruta = usePathname();
  const actual = HERRAMIENTAS.find((herramienta) => herramienta.ruta === ruta);
  return (
    <>
      <header className="sticky top-0 z-5 border-b border-linea bg-fondo px-[max(5vw,16px)]">
        <div className="interior flex flex-wrap items-center gap-x-7">
          <Link
            href="/"
            className="mr-auto py-3.5 font-titulo text-[21px] leading-[1.28] font-bold max-[760px]:w-full max-[760px]:pt-2.5 max-[760px]:pb-0"
          >
            Datito
          </Link>
          <nav className="navegacion max-[760px]:-ml-2.5" aria-label="Secciones">
            {SECCIONES.map((seccion) => (
              <Link
                key={seccion}
                href={herramientasDe(seccion)[0]!.ruta}
                aria-current={seccion === actual?.seccion ? "true" : undefined}
              >
                {seccion}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      {actual && <Subnavegacion actual={actual} />}
    </>
  );
}
