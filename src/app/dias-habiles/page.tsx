import type { Metadata } from "next";
import { sumarDiasHabiles } from "../../calculos/fechas.ts";
import { Explicacion } from "../../componentes/Explicacion.tsx";
import { TituloHerramienta } from "../../componentes/TituloHerramienta.tsx";
import { FUENTES } from "../../datos/fuentes.ts";
import { CALENDARIO } from "../../datos/feriados.ts";
import { CalculadoraDiasHabiles } from "../../herramientas/dias-habiles.tsx";
import { metadatosDe } from "../../seo/metadatos.ts";
import { hoyEnChile } from "../../utilidades/hoy.ts";

export const metadata: Metadata = metadatosDe("/dias-habiles");

const PLAZO = sumarDiasHabiles({ fecha: "2026-12-24", dias: 10, sabadoHabil: false }, CALENDARIO);
const EJEMPLO = `Un plazo de 10 días hábiles que parte el jueves 24 de diciembre de 2026 vence el ${PLAZO.valor}. No cuentan los fines de semana, Navidad ni Año Nuevo.`;

export default function DiasHabiles() {
  return (
    <>
      <CalculadoraDiasHabiles hoy={hoyEnChile()}>
        <TituloHerramienta ruta="/dias-habiles" />
      </CalculadoraDiasHabiles>
      <Explicacion
        ruta="/dias-habiles"
        notas={[
          { titulo: "Ejemplo resuelto", texto: EJEMPLO },
          {
            titulo: "Qué calendario usar",
            texto:
              "Depende del trámite. Hay plazos que cuentan los sábados y otros que no: revisa la norma o el contrato.",
          },
          {
            titulo: "Si sale de los datos, avisamos",
            texto: "Hay feriados cargados para 2026 y 2027. Fuera de esos años no entregamos una fecha.",
          },
        ]}
        fuentes={[{ nombre: "Datos abiertos en chile-mcp", enlace: FUENTES.chileMcp }]}
      />
    </>
  );
}
