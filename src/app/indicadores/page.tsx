import type { Metadata } from "next";
import { convertirMonto, type Indicadores } from "../../calculos/dinero.ts";
import { fechaCorta, leerFecha } from "../../calculos/fechas.ts";
import { Explicacion } from "../../componentes/Explicacion.tsx";
import { TituloHerramienta } from "../../componentes/TituloHerramienta.tsx";
import { FUENTES } from "../../datos/fuentes.ts";
import { ConsultaDeIndicadores } from "../../herramientas/indicadores.tsx";
import { indicadoresDeConstruccion } from "../../indicadores/construccion.ts";
import { metadatosDe } from "../../seo/metadatos.ts";
import { hoyEnChile } from "../../utilidades/hoy.ts";

export const metadata: Metadata = metadatosDe("/indicadores");

function ejemplo(indicadores: Indicadores): string {
  const { filas, valor } = convertirMonto({ monto: 15, de: "UF", a: "CLP" }, indicadores);
  const monto = filas[0]!.valor;
  const fecha = fechaCorta(leerFecha(indicadores.UF!.fecha));
  return `Un arriendo de ${monto} equivale a ${valor} con la UF del ${fecha}.`;
}

export default async function PaginaIndicadores() {
  const iniciales = await indicadoresDeConstruccion();
  return (
    <>
      <ConsultaDeIndicadores hoy={hoyEnChile()} iniciales={iniciales}>
        <TituloHerramienta ruta="/indicadores" />
      </ConsultaDeIndicadores>
      <Explicacion
        ruta="/indicadores"
        notas={[
          { titulo: "Ejemplo resuelto", texto: ejemplo(iniciales.indicadores) },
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
