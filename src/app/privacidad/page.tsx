import type { Metadata } from "next";
import Link from "next/link";
import { PaginaInformativa } from "../../componentes/PaginaInformativa.tsx";
import { metadatosDe } from "../../seo/metadatos.ts";

export const metadata: Metadata = metadatosDe("/privacidad");

export default function Privacidad() {
  return (
    <PaginaInformativa ruta="/privacidad">
      <p>Última actualización: 29-12-2026. El responsable del sitio es iasmtech.</p>

      <h2>Lo que no sale de tu navegador</h2>
      <p>
        Los montos, sueldos, fechas de plazos y resultados se procesan en tu equipo. No se envían, no se guardan y no
        aparecen en la dirección de la página. El PDF y el archivo de calendario también se crean ahí.
      </p>

      <h2>Lo que sí se envía</h2>
      <ul>
        <li>
          <strong>Fecha de los indicadores.</strong> Si pides los valores de otra fecha, enviamos solo esa fecha para
          consultarla.
        </li>
        <li>
          <strong>Medición de uso.</strong> Contamos visitas, uso de una herramienta, descargas de PDF, archivos de
          calendario y clics hacia iasmtech. Cada registro lleva el nombre de la acción y de la página, además de la
          fecha y hora en que se recibe. No incluye lo que escribes ni un identificador tuyo.
        </li>
      </ul>
      <p>
        No usamos cookies ni guardamos datos en tu navegador. Los registros de uso se conservan tres meses. Si tu
        navegador pide no ser rastreado, no enviamos la medición.
      </p>

      <h2>Qué registra el hosting</h2>
      <p>
        El sitio está alojado en Cloudflare, que recibe datos técnicos de cada visita, como la dirección IP y el tipo de
        navegador, para entregar las páginas y protegerlas. Revisa su{" "}
        <a href="https://www.cloudflare.com/privacypolicy/">política de privacidad</a>.
      </p>

      <h2>Enlaces a otros sitios</h2>
      <p>
        El enlace a iasmtech indica desde qué herramienta llegaste. Los reportes de error se escriben en GitHub y son
        públicos. Cada sitio tiene sus propias condiciones.
      </p>

      <h2>Consultas</h2>
      <p>
        Para preguntas sobre tus datos, escribe a través de <a href="https://iasmtech.com">iasmtech.com</a>. Para un
        error en un cálculo, revisa <Link href="/acerca">cómo reportarlo</Link>.
      </p>
    </PaginaInformativa>
  );
}
