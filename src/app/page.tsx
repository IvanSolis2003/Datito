import Link from "next/link";
import { calcularHonorarios } from "../calculos/trabajo.ts";
import { Boleta } from "../componentes/Boleta.tsx";
import { Buscador } from "../componentes/Buscador.tsx";
import { NORMATIVA } from "../datos/normativa.ts";

const EJEMPLO = calcularHonorarios({ monto: 800000, tipo: "bruto", fecha: "2027-12-31" }, NORMATIVA);

export default function Inicio() {
  return (
    <>
      <div className="banda cobalto">
        <div className="interior dos-columnas">
          <div>
            <h1>Cálculos y datos de Chile, con cada paso a la vista</h1>
            <p className="mt-[18px] mb-[26px] text-lg">
              Boletas, horas extras, reajustes, feriados y plazos. Gratis, sin registro y con la fuente de cada
              resultado.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link className="boton" href="/honorarios">
                Calcular mi boleta
              </Link>
              <Link className="boton boton-alterno" href="/dias-habiles">
                Calcular un plazo
              </Link>
            </div>
          </div>
          <Boleta resultado={EJEMPLO} />
        </div>
      </div>
      <div className="banda">
        <div className="interior">
          <h2>Elige qué necesitas resolver</h2>
          <Buscador />
        </div>
      </div>
    </>
  );
}
