import type { Metadata } from "next";
import Link from "next/link";
import { calcularHonorarios } from "../calculos/trabajo.ts";
import { Boleta } from "../componentes/Boleta.tsx";
import { Buscador } from "../componentes/Buscador.tsx";
import { PanelIndicadores } from "../componentes/PanelIndicadores.tsx";
import { NORMATIVA } from "../datos/normativa.ts";
import { indicadoresDeConstruccion } from "../indicadores/construccion.ts";
import { metadatosDe } from "../seo/metadatos.ts";
import { INICIO } from "../seo/paginas.ts";

export const metadata: Metadata = metadatosDe("/");

const EJEMPLO = calcularHonorarios({ monto: 800000, tipo: "bruto", fecha: "2027-12-31" }, NORMATIVA);

export default async function Inicio() {
  const { indicadores, sonDeEjemplo } = await indicadoresDeConstruccion();
  return (
    <>
      <div className="banda cobalto">
        <div className="interior dos-columnas">
          <div>
            <h1>{INICIO.encabezado}</h1>
            <p className="mt-[18px] mb-[26px] text-lg">
              Boletas, horas extras, UF, reajustes, feriados y plazos. Gratis, sin registro y con la fuente de cada
              resultado.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link className="boton" href="/honorarios">
                Calcular mi boleta
              </Link>
              <Link className="boton boton-alterno" href="/convertir-uf">
                Convertir UF a pesos
              </Link>
            </div>
          </div>
          <Boleta resultado={EJEMPLO} />
        </div>
      </div>
      <PanelIndicadores indicadores={indicadores} sonDeEjemplo={sonDeEjemplo} />
      <div className="banda">
        <div className="interior">
          <h2>Elige qué necesitas resolver</h2>
          <Buscador />
        </div>
      </div>
    </>
  );
}
