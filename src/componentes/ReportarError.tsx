import { herramientaDe } from "../herramientas/catalogo.ts";
import type { Ruta } from "../seo/paginas.ts";
import { enlaceParaReportar } from "../utilidades/reportes.ts";

export function ReportarError({ ruta }: { ruta: Ruta }) {
  return (
    <p className="text-sm">
      <a href={enlaceParaReportar(herramientaDe(ruta).nombre)} target="_blank" rel="noopener">
        Reportar un error
        <span className="sr-only"> en GitHub, se abre en otra pestaña</span>
      </a>
    </p>
  );
}
