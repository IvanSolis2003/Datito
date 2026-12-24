import type { Metadata } from "next";
import { calcularHorasExtras } from "../../calculos/trabajo.ts";
import { Explicacion } from "../../componentes/Explicacion.tsx";
import { TituloHerramienta } from "../../componentes/TituloHerramienta.tsx";
import { FUENTES } from "../../datos/fuentes.ts";
import { NORMATIVA } from "../../datos/normativa.ts";
import { CalculadoraHorasExtras } from "../../herramientas/horas-extras.tsx";
import { metadatosDe } from "../../seo/metadatos.ts";
import { hoyEnChile } from "../../utilidades/hoy.ts";

export const metadata: Metadata = metadatosDe("/horas-extras");

function ejemplo(fecha: string): string {
  const { filas, valor } = calcularHorasExtras({ sueldo: 800000, horas: 10, recargo: 50, fecha }, NORMATIVA);
  const [sueldo, ordinaria, extra] = filas.map((fila) => fila.valor);
  return `Con un sueldo de ${sueldo}, la hora ordinaria vale ${ordinaria}. Con un recargo de 50 %, la hora extra vale ${extra} y 10 horas suman ${valor}.`;
}

export default function HorasExtras() {
  const hoy = hoyEnChile();
  return (
    <>
      <CalculadoraHorasExtras hoy={hoy}>
        <TituloHerramienta ruta="/horas-extras" />
      </CalculadoraHorasExtras>
      <Explicacion
        ruta="/horas-extras"
        notas={[
          { titulo: "Ejemplo resuelto", texto: ejemplo(hoy) },
          {
            titulo: "De sueldo mensual a hora",
            texto:
              "El sueldo se divide por 30, se multiplica por 28 y se divide por 168, que son cuatro semanas de 42 horas.",
          },
          {
            titulo: "Cuándo no sirve este cálculo",
            texto: "No cubre sueldo diario, por hora o variable, ni jornada parcial.",
          },
        ]}
        fuentes={[
          { nombre: "Dirección del Trabajo: hora extraordinaria con sueldo mensual", enlace: FUENTES.horaExtra },
        ]}
      />
    </>
  );
}
