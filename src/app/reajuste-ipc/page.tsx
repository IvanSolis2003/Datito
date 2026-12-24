import type { Metadata } from "next";
import { reajustarPorIpc } from "../../calculos/dinero.ts";
import { Explicacion } from "../../componentes/Explicacion.tsx";
import { TituloHerramienta } from "../../componentes/TituloHerramienta.tsx";
import { FUENTES } from "../../datos/fuentes.ts";
import { SERIE_IPC } from "../../datos/ipc.ts";
import { CalculadoraReajusteIpc } from "../../herramientas/reajuste-ipc.tsx";
import { metadatosDe } from "../../seo/metadatos.ts";
import { hoyEnChile } from "../../utilidades/hoy.ts";

export const metadata: Metadata = metadatosDe("/reajuste-ipc");

const REAJUSTE = reajustarPorIpc({ monto: 500000, desde: "nov 2025", hasta: "nov 2026" }, SERIE_IPC);
const [ACTUAL, , VARIACION] = REAJUSTE.filas.map((fila) => fila.valor);
const EJEMPLO = `Un arriendo de ${ACTUAL}, reajustado entre noviembre de 2025 y noviembre de 2026, sube ${VARIACION} y queda en ${REAJUSTE.valor}.`;

export default function ReajusteIpc() {
  return (
    <>
      <CalculadoraReajusteIpc hoy={hoyEnChile()}>
        <TituloHerramienta ruta="/reajuste-ipc" />
      </CalculadoraReajusteIpc>
      <Explicacion
        ruta="/reajuste-ipc"
        notas={[
          { titulo: "Ejemplo resuelto", texto: EJEMPLO },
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
