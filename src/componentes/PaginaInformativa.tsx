import type { ReactNode } from "react";
import { INFORMATIVAS, type RutaInformativa } from "../seo/paginas.ts";
import { TituloPagina } from "./TituloPagina.tsx";

export function PaginaInformativa({ ruta, children }: { ruta: RutaInformativa; children: ReactNode }) {
  const { nombre, encabezado, bajada } = INFORMATIVAS[ruta];
  return (
    <>
      <div className="banda cobalto">
        <div className="interior">
          <TituloPagina nombre={nombre} encabezado={encabezado} bajada={bajada} />
        </div>
      </div>
      <div className="banda">
        <div className="interior texto-largo">{children}</div>
      </div>
    </>
  );
}
