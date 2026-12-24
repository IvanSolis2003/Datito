"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { PanelIndicadores } from "../componentes/PanelIndicadores.tsx";
import { SelectorFecha } from "../componentes/SelectorFecha.tsx";
import type { IndicadoresDeConstruccion } from "../indicadores/construccion.ts";
import { useIndicadores } from "../indicadores/useIndicadores.ts";

export function ConsultaDeIndicadores({
  hoy,
  iniciales,
  children,
}: {
  hoy: string;
  iniciales: IndicadoresDeConstruccion;
  children: ReactNode;
}) {
  const { indicadores, sonDeEjemplo, estado, consultar } = useIndicadores(iniciales);
  return (
    <>
      <div className="banda cobalto">
        <div className="interior">
          {children}
          <SelectorFecha hoy={hoy} estado={estado} consultar={consultar} />
          <p className="mt-3">
            <Link className="boton" href="/convertir-uf">
              Abrir el conversor
            </Link>
          </p>
        </div>
      </div>
      <PanelIndicadores indicadores={indicadores} sonDeEjemplo={sonDeEjemplo} />
    </>
  );
}
