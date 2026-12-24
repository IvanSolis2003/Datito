import type { Metadata } from "next";
import { pesos } from "../../calculos/formato.ts";
import { calcularHonorarios } from "../../calculos/trabajo.ts";
import { Explicacion } from "../../componentes/Explicacion.tsx";
import { TituloHerramienta } from "../../componentes/TituloHerramienta.tsx";
import { FUENTES } from "../../datos/fuentes.ts";
import { NORMATIVA } from "../../datos/normativa.ts";
import { CalculadoraHonorarios } from "../../herramientas/honorarios.tsx";
import { metadatosDe } from "../../seo/metadatos.ts";
import { hoyEnChile } from "../../utilidades/hoy.ts";

export const metadata: Metadata = metadatosDe("/honorarios");

const DESDE_BRUTO = calcularHonorarios({ monto: 800000, tipo: "bruto", fecha: "2027-12-31" }, NORMATIVA);
const DESDE_LIQUIDO = calcularHonorarios({ monto: 800000, tipo: "liquido", fecha: "2027-12-31" }, NORMATIVA);
const EJEMPLO = `En 2027, a una boleta de ${pesos(DESDE_BRUTO.bruto)} brutos se le retienen ${pesos(
  DESDE_BRUTO.bruto - DESDE_BRUTO.liquido,
)} y recibes ${pesos(DESDE_BRUTO.liquido)}. Para recibir ${pesos(DESDE_LIQUIDO.liquido)}, la boleta debe ser por ${pesos(DESDE_LIQUIDO.bruto)}.`;

export default function Honorarios() {
  return (
    <>
      <CalculadoraHonorarios hoy={hoyEnChile()}>
        <TituloHerramienta ruta="/honorarios" />
      </CalculadoraHonorarios>
      <Explicacion
        ruta="/honorarios"
        titulo="Ten en cuenta"
        trasComplemento
        notas={[
          { titulo: "Ejemplo resuelto", texto: EJEMPLO },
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
