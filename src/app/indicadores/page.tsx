import type { Metadata } from "next";
import { Explicacion } from "../../componentes/Explicacion.tsx";
import { TituloHerramienta } from "../../componentes/TituloHerramienta.tsx";
import { FUENTES } from "../../datos/fuentes.ts";
import { ConsultaDeIndicadores } from "../../herramientas/indicadores.tsx";
import { indicadoresDeConstruccion } from "../../indicadores/construccion.ts";
import { hoyEnChile } from "../../utilidades/hoy.ts";

export const metadata: Metadata = {
  title: "UF, UTM, dólar, euro e IPC",
  description: "Valor de la UF, la UTM, el dólar observado, el euro y el IPC en Chile, con la fecha de cada dato y consulta por día.",
};

export default async function PaginaIndicadores() {
  return (
    <>
      <ConsultaDeIndicadores hoy={hoyEnChile()} iniciales={await indicadoresDeConstruccion()}>
        <TituloHerramienta
          titulo="Indicadores económicos de Chile"
          bajada="Los valores que se usan en contratos, multas y conversiones."
        />
      </ConsultaDeIndicadores>
      <Explicacion
        notas={[
          {
            titulo: "Diarios y mensuales",
            texto: "La UF, el dólar y el euro tienen valor diario. La UTM y el IPC son mensuales.",
          },
          {
            titulo: "De dónde salen los valores",
            texto:
              "Vienen del Banco Central a través de chile-mcp y se actualizan cada mañana. Si una consulta falla, se mantiene el último dato con su fecha.",
          },
        ]}
        fuentes={[{ nombre: "Banco Central de Chile", enlace: FUENTES.bancoCentral }]}
      />
    </>
  );
}
