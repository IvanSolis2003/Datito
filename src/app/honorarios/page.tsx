import type { Metadata } from "next";
import { Explicacion } from "../../componentes/Explicacion.tsx";
import { TituloHerramienta } from "../../componentes/TituloHerramienta.tsx";
import { FUENTES } from "../../datos/fuentes.ts";
import { CalculadoraHonorarios } from "../../herramientas/honorarios.tsx";
import { hoyEnChile } from "../../utilidades/hoy.ts";

export const metadata: Metadata = {
  title: "Calcula tu boleta de honorarios",
  description: "Calcula la retención y el líquido de tu boleta de honorarios de 2026, 2027 o 2028, desde el bruto o al revés.",
};

export default function Honorarios() {
  return (
    <>
      <CalculadoraHonorarios hoy={hoyEnChile()}>
        <TituloHerramienta
          titulo="Calcula tu boleta de honorarios"
          bajada="Desde el monto bruto o desde lo que quieres recibir."
        />
      </CalculadoraHonorarios>
      <Explicacion
        titulo="Ten en cuenta"
        trasComplemento
        notas={[
          {
            titulo: "Depende de cuándo emites",
            texto: "Una boleta emitida el 31 de diciembre de 2026 retiene 15,25 %. Al día siguiente, 16 %.",
          },
          {
            titulo: "La retención es un anticipo",
            texto: "No es tu impuesto final. El resultado se define en la declaración de renta.",
          },
        ]}
        fuentes={[
          { nombre: "SII: boletas de honorarios", enlace: FUENTES.honorarios },
          {
            nombre: "Previsión Social: aumento gradual",
            enlace: "https://previsionsocial.gob.cl/wp-content/uploads/2026/05/05-FICHA-QUE-DICE-LA-LEY.pdf",
          },
        ]}
      />
    </>
  );
}
