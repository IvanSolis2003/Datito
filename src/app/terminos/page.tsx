import type { Metadata } from "next";
import Link from "next/link";
import { PaginaInformativa } from "../../componentes/PaginaInformativa.tsx";
import { metadatosDe } from "../../seo/metadatos.ts";

export const metadata: Metadata = metadatosDe("/terminos");

export default function Terminos() {
  return (
    <PaginaInformativa ruta="/terminos">
      <p>Última actualización: 29-12-2026.</p>

      <h2>Resultados orientativos</h2>
      <p>
        Los cálculos son una referencia y no reemplazan asesoría laboral, legal ni tributaria. Antes de firmar, pagar o
        presentar un documento, confirma el resultado con la fuente oficial o con un profesional.
      </p>

      <h2>Datos y vigencia</h2>
      <p>
        Mostramos la fuente y la fecha de los datos. Las normas y los valores cambian, y puede haber errores o
        atrasos. En <Link href="/metodologia">Metodología</Link> están las reglas, sus límites y las correcciones.
      </p>

      <h2>Uso del sitio</h2>
      <p>
        Puedes usar las herramientas gratis, también para tu trabajo. No está permitido interferir con el
        funcionamiento del sitio ni hacer consultas automáticas masivas.
      </p>

      <h2>Disponibilidad</h2>
      <p>
        El sitio puede cambiar, interrumpirse o dejar de ofrecer una herramienta. Si los indicadores no se pueden
        actualizar, se mantienen los últimos valores con su fecha.
      </p>

      <h2>Enlaces externos</h2>
      <p>Los sitios enlazados son responsabilidad de quienes los administran.</p>

      <h2>Cambios y ley aplicable</h2>
      <p>
        Si estos términos cambian, actualizaremos la fecha de esta página. Se rigen por la ley chilena y no limitan los
        derechos que la ley te reconoce.
      </p>
    </PaginaInformativa>
  );
}
