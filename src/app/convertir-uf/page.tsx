import type { Metadata } from "next";
import { convertirMonto, type Indicadores } from "../../calculos/dinero.ts";
import { fechaCorta, leerFecha } from "../../calculos/fechas.ts";
import { Explicacion } from "../../componentes/Explicacion.tsx";
import { TituloHerramienta } from "../../componentes/TituloHerramienta.tsx";
import { FUENTES } from "../../datos/fuentes.ts";
import { CalculadoraConvertirUf } from "../../herramientas/convertir-uf.tsx";
import { indicadoresDeConstruccion } from "../../indicadores/construccion.ts";
import { metadatosDe } from "../../seo/metadatos.ts";
import { hoyEnChile } from "../../utilidades/hoy.ts";

export const metadata: Metadata = metadatosDe("/convertir-uf");

function ejemplo(indicadores: Indicadores): string {
  const { filas, valor } = convertirMonto({ monto: 100, de: "UF", a: "CLP" }, indicadores);
  const monto = filas[0]!.valor;
  const fecha = fechaCorta(leerFecha(indicadores.UF!.fecha));
  return `Con la UF del ${fecha}, ${monto} equivalen a ${valor}.`;
}

export default async function ConvertirUf() {
  const iniciales = await indicadoresDeConstruccion();
  return (
    <>
      <CalculadoraConvertirUf hoy={hoyEnChile()} iniciales={iniciales}>
        <TituloHerramienta ruta="/convertir-uf" />
      </CalculadoraConvertirUf>
      <Explicacion
        ruta="/convertir-uf"
        notas={[
          { titulo: "Ejemplo resuelto", texto: ejemplo(iniciales.indicadores) },
          {
            titulo: "No es el precio de una casa de cambio",
            texto:
              "Es un valor de referencia. Los bancos y casas de cambio aplican su propio precio de compra y venta.",
          },
          {
            titulo: "Si tu contrato está en UF",
            texto: "Usa la UF del día que indique el contrato, no siempre la del día en que pagas.",
          },
        ]}
        fuentes={[{ nombre: "Banco Central de Chile", enlace: FUENTES.bancoCentral }]}
      />
    </>
  );
}
