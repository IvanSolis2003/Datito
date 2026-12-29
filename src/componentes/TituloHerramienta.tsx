import { herramientaDe } from "../herramientas/catalogo.ts";
import { comoJson, datosEstructuradosDe } from "../seo/datos-estructurados.ts";
import { PAGINAS, type Ruta } from "../seo/paginas.ts";
import { TituloPagina } from "./TituloPagina.tsx";

export function TituloHerramienta({ ruta }: { ruta: Ruta }) {
  const { encabezado, bajada } = PAGINAS[ruta];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: comoJson(datosEstructuradosDe(ruta)) }}
      />
      <TituloPagina nombre={herramientaDe(ruta).nombre} encabezado={encabezado} bajada={bajada} />
    </>
  );
}
