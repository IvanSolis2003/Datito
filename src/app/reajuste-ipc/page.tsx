import type { Metadata } from "next";
import { Explicacion } from "../../componentes/Explicacion.tsx";
import { TituloHerramienta } from "../../componentes/TituloHerramienta.tsx";
import { FUENTES } from "../../datos/fuentes.ts";
import { CalculadoraReajusteIpc } from "../../herramientas/reajuste-ipc.tsx";
import { hoyEnChile } from "../../utilidades/hoy.ts";

export const metadata: Metadata = {
  title: "Reajusta un monto por IPC",
  description: "Calcula el reajuste por IPC de un arriendo, sueldo o contrato en pesos entre noviembre de 2025 y noviembre de 2026.",
};

export default function ReajusteIpc() {
  return (
    <>
      <CalculadoraReajusteIpc hoy={hoyEnChile()}>
        <TituloHerramienta titulo="Reajusta un monto por IPC" bajada="Para arriendos, sueldos y contratos en pesos." />
      </CalculadoraReajusteIpc>
      <Explicacion
        notas={[
          {
            titulo: "Por qué no basta con sumar los meses",
            texto:
              "Cada mes se publica redondeado a un decimal. Lo correcto es comparar el índice inicial con el final.",
          },
          {
            titulo: "Límite de los datos",
            texto:
              "Cubre desde noviembre de 2025 hasta noviembre de 2026. Algunos tramos pueden diferir en 0,1 puntos del INE.",
          },
        ]}
        fuentes={[
          { nombre: "INE: Índice de Precios al Consumidor", enlace: FUENTES.ipc },
          { nombre: "Serie mensual consultada en calcular.cl", enlace: "https://www.calcular.cl/ipc" },
        ]}
      />
    </>
  );
}
