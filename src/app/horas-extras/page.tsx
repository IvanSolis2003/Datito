import type { Metadata } from "next";
import { Explicacion } from "../../componentes/Explicacion.tsx";
import { TituloHerramienta } from "../../componentes/TituloHerramienta.tsx";
import { FUENTES } from "../../datos/fuentes.ts";
import { CalculadoraHorasExtras } from "../../herramientas/horas-extras.tsx";
import { hoyEnChile } from "../../utilidades/hoy.ts";

export const metadata: Metadata = {
  title: "Calcula tus horas extras",
  description: "Calcula el valor de tu hora extra y el total del mes con sueldo mensual y jornada de 42 horas semanales.",
};

export default function HorasExtras() {
  return (
    <>
      <CalculadoraHorasExtras hoy={hoyEnChile()}>
        <TituloHerramienta
          titulo="Calcula tus horas extras"
          bajada="Para sueldo mensual y jornada de 42 horas semanales."
        />
      </CalculadoraHorasExtras>
      <Explicacion
        notas={[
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
