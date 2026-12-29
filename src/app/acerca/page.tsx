import type { Metadata } from "next";
import Link from "next/link";
import { PaginaInformativa } from "../../componentes/PaginaInformativa.tsx";
import { FUENTES } from "../../datos/fuentes.ts";
import { metadatosDe } from "../../seo/metadatos.ts";
import { enlaceParaReportar, ENLACE_REPOSITORIO } from "../../utilidades/reportes.ts";

export const metadata: Metadata = metadatosDe("/acerca");

export default function Acerca() {
  return (
    <PaginaInformativa ruta="/acerca">
      <h2>Quién lo hace</h2>
      <p>
        Datito es un proyecto de <a href="https://iasmtech.com">iasmtech</a>, que crea sitios y automatizaciones
        para pymes del Maule. No es un sitio del Estado ni representa a ninguna institución pública.
      </p>
      <h2>Cómo funciona</h2>
      <p>
        Los cálculos se hacen en tu navegador. Los indicadores vienen del Banco Central a través de{" "}
        <a href={FUENTES.chileMcp}>chile-mcp</a>, un servicio de código abierto. Las reglas y sus fuentes están en{" "}
        <Link href="/metodologia">Metodología</Link>.
      </p>
      <h2>Cuánto cuesta</h2>
      <p>
        Es gratis y no pide registro. Hoy no muestra publicidad. Cada herramienta incluye un enlace a los servicios
        de iasmtech.
      </p>
      <h2>Cómo reportar un error</h2>
      <p>
        <a href={enlaceParaReportar("Datito")}>Abre un reporte en GitHub</a> y cuéntanos qué esperabas ver y qué
        fuente lo respalda. Necesitas una cuenta gratuita. Los reportes son públicos: no incluyas sueldos, RUT ni
        otros datos personales.
      </p>
      <p>
        También puedes revisar el <a href={ENLACE_REPOSITORIO}>código del sitio</a>.
      </p>
    </PaginaInformativa>
  );
}
