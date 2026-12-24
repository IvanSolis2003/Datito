import type { Metadata } from "next";
import { leerFecha } from "../../calculos/fechas.ts";
import { Explicacion } from "../../componentes/Explicacion.tsx";
import { ListaFeriados } from "../../componentes/ListaFeriados.tsx";
import { TituloHerramienta } from "../../componentes/TituloHerramienta.tsx";
import { FUENTES } from "../../datos/fuentes.ts";
import { CALENDARIO } from "../../datos/feriados.ts";
import { CalculadoraFeriados } from "../../herramientas/feriados.tsx";
import { metadatosDe } from "../../seo/metadatos.ts";
import { hoyEnChile } from "../../utilidades/hoy.ts";

export const metadata: Metadata = metadatosDe("/feriados");

const DIAS_2027 = CALENDARIO.feriados
  .filter(({ fecha }) => fecha.startsWith("2027"))
  .map(({ fecha }) => leerFecha(fecha).getUTCDay());
const cuantosCaen = (...dias: number[]) => DIAS_2027.filter((dia) => dias.includes(dia)).length;
const RESUMEN_2027 = `Hay ${DIAS_2027.length} feriados nacionales: ${cuantosCaen(1, 5)} caen lunes o viernes y forman un fin de semana largo, y ${cuantosCaen(0, 6)} caen sábado o domingo.`;

export default function Feriados() {
  return (
    <>
      <CalculadoraFeriados hoy={hoyEnChile()}>
        <TituloHerramienta ruta="/feriados" />
      </CalculadoraFeriados>
      <ListaFeriados />
      <Explicacion
        ruta="/feriados"
        titulo="Ten en cuenta"
        trasComplemento
        notas={[
          { titulo: "Así viene 2027", texto: RESUMEN_2027 },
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
