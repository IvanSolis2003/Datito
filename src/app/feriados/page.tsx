import type { Metadata } from "next";
import { Explicacion } from "../../componentes/Explicacion.tsx";
import { ListaFeriados } from "../../componentes/ListaFeriados.tsx";
import { TituloHerramienta } from "../../componentes/TituloHerramienta.tsx";
import { FUENTES } from "../../datos/fuentes.ts";
import { CalculadoraFeriados } from "../../herramientas/feriados.tsx";
import { hoyEnChile } from "../../utilidades/hoy.ts";

export const metadata: Metadata = {
  title: "Feriados de Chile 2026 y 2027",
  description: "Consulta si una fecha es feriado en Chile y revisa la lista de feriados nacionales de 2026 y 2027.",
};

export default function Feriados() {
  return (
    <>
      <CalculadoraFeriados hoy={hoyEnChile()}>
        <TituloHerramienta titulo="¿Es feriado?" bajada="Feriados nacionales de Chile en 2026 y 2027." />
      </CalculadoraFeriados>
      <ListaFeriados />
      <Explicacion
        titulo="Ten en cuenta"
        trasComplemento
        notas={[
          {
            titulo: "Feriados que no aparecen",
            texto:
              "Los regionales y comunales, como el 7 de junio en Arica y Parinacota o el 20 de agosto en Chillán.",
          },
          {
            titulo: "Origen de los datos",
            texto: "Fechas contrastadas entre cuatro fuentes no oficiales. Falta revisarlas con una fuente oficial.",
          },
        ]}
        fuentes={[{ nombre: "Datos abiertos en chile-mcp", enlace: FUENTES.chileMcp }]}
      />
    </>
  );
}
