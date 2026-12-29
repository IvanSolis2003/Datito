"use client";

import { usePathname } from "next/navigation";
import { registrar } from "../analitica/registrar.ts";
import { INFORMATIVAS, PAGINAS } from "../seo/paginas.ts";

function enlaceConOrigen(ruta: string): string {
  const direccion = new URL("https://iasmtech.com/");
  direccion.searchParams.set("utm_source", "datito");
  direccion.searchParams.set("utm_medium", "referral");
  direccion.searchParams.set("utm_campaign", Object.hasOwn(PAGINAS, ruta) ? ruta.slice(1) : "inicio");
  return direccion.href;
}

export function LlamadoIasmtech() {
  const ruta = usePathname();
  if (Object.hasOwn(INFORMATIVAS, ruta)) return null;
  return (
    <section className="banda cobalto" aria-labelledby="llamado-iasmtech">
      <div className="interior dos-columnas">
        <div>
          <h2 id="llamado-iasmtech">¿Haces este cálculo todos los meses?</h2>
          <p className="mt-3.5">
            iasmtech crea sitios y automatizaciones para pymes del Maule: cálculos, cotizaciones, avisos y
            reservas que funcionan solos.
          </p>
        </div>
        <div>
          <a className="boton" href={enlaceConOrigen(ruta)} onClick={() => registrar("iasmtech")}>
            Conversar con iasmtech
          </a>
        </div>
      </div>
    </section>
  );
}
