import type { Metadata } from "next";
import { Explicacion } from "../../componentes/Explicacion.tsx";
import { TituloHerramienta } from "../../componentes/TituloHerramienta.tsx";
import { FUENTES } from "../../datos/fuentes.ts";
import { CalculadoraDiasHabiles } from "../../herramientas/dias-habiles.tsx";
import { hoyEnChile } from "../../utilidades/hoy.ts";

export const metadata: Metadata = {
  title: "Calcula plazos en días hábiles",
  description: "Suma o resta días hábiles en Chile, o revisa si una fecha es hábil, descontando fines de semana y feriados.",
};

export default function DiasHabiles() {
  return (
    <>
      <CalculadoraDiasHabiles hoy={hoyEnChile()}>
        <TituloHerramienta
          titulo="Calcula plazos en días hábiles"
          bajada="Descuenta fines de semana y feriados nacionales."
        />
      </CalculadoraDiasHabiles>
      <Explicacion
        notas={[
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
