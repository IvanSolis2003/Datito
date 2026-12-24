import type { Metadata } from "next";
import { Explicacion } from "../../componentes/Explicacion.tsx";
import { TituloHerramienta } from "../../componentes/TituloHerramienta.tsx";
import { FUENTES } from "../../datos/fuentes.ts";
import { CalculadoraConvertirUf } from "../../herramientas/convertir-uf.tsx";
import { indicadoresDeConstruccion } from "../../indicadores/construccion.ts";
import { hoyEnChile } from "../../utilidades/hoy.ts";

export const metadata: Metadata = {
  title: "Convierte UF a pesos, UTM, dólares y euros",
  description: "Convierte entre UF, pesos, UTM, dólares y euros con los valores del Banco Central, hoy o en la fecha que elijas.",
};

export default async function ConvertirUf() {
  return (
    <>
      <CalculadoraConvertirUf hoy={hoyEnChile()} iniciales={await indicadoresDeConstruccion()}>
        <TituloHerramienta
          titulo="Convierte pesos, UF, UTM y monedas"
          bajada="Con los últimos valores publicados o los de la fecha que elijas."
        />
      </CalculadoraConvertirUf>
      <Explicacion
        notas={[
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
