import Link from "next/link";
import { herramientaDe } from "../herramientas/catalogo.ts";
import { comoJson, datosEstructuradosDe } from "../seo/datos-estructurados.ts";
import { PAGINAS, type Ruta } from "../seo/paginas.ts";

export function TituloHerramienta({ ruta }: { ruta: Ruta }) {
  const { encabezado, bajada } = PAGINAS[ruta];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: comoJson(datosEstructuradosDe(ruta)) }}
      />
      <nav aria-label="Ruta de navegación" className="mb-3 text-sm">
        <ol className="flex flex-wrap gap-x-2">
          <li>
            <Link href="/">Inicio</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{herramientaDe(ruta).nombre}</li>
        </ol>
      </nav>
      <h1>{encabezado}</h1>
      <p className="mt-[18px] text-lg">{bajada}</p>
    </>
  );
}
