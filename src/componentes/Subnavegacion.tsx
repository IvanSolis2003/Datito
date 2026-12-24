import Link from "next/link";
import { herramientasDe, type Herramienta } from "../herramientas/catalogo.ts";

export function Subnavegacion({ actual }: { actual: Herramienta }) {
  return (
    <div className="border-b border-linea bg-zona px-[max(5vw,16px)]">
      <nav className="navegacion interior text-[15px]" aria-label="Herramientas de la sección">
        {herramientasDe(actual.seccion).map(({ ruta, nombre }) => (
          <Link key={ruta} href={ruta} className="first:pl-0!" aria-current={ruta === actual.ruta ? "page" : undefined}>
            {nombre}
          </Link>
        ))}
      </nav>
    </div>
  );
}
