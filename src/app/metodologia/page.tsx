import type { Metadata } from "next";
import Link from "next/link";
import { fechaCorta, leerFecha } from "../../calculos/fechas.ts";
import { porcentaje } from "../../calculos/formato.ts";
import type { ClaveNormativa, ParametroNormativo } from "../../calculos/vigencia.ts";
import { PaginaInformativa } from "../../componentes/PaginaInformativa.tsx";
import { TablaAdaptable } from "../../componentes/TablaAdaptable.tsx";
import { CORRECCIONES } from "../../datos/correcciones.ts";
import { FUENTES } from "../../datos/fuentes.ts";
import { NORMATIVA, REGLAS_REVISADAS } from "../../datos/normativa.ts";
import { metadatosDe } from "../../seo/metadatos.ts";

export const metadata: Metadata = metadatosDe("/metodologia");

const fecha = (iso: string) => fechaCorta(leerFecha(iso));

const EN_USO: Partial<Record<ClaveNormativa, { nombre: string; valor: (numero: number) => string }>> = {
  retencion_honorarios: { nombre: "Retención de honorarios", valor: (n) => porcentaje(n * 100) },
  jornada_semanal: { nombre: "Jornada semanal máxima", valor: (n) => `${n} horas` },
};

function comoFila({ clave, valor, desde, hasta, norma, fuente, revisado }: ParametroNormativo) {
  const parametro = EN_USO[clave];
  if (!parametro) return [];
  return [
    {
      id: `${clave}-${desde}`,
      celdas: [
        <strong key="nombre">{parametro.nombre}</strong>,
        parametro.valor(valor),
        `${fecha(desde)} a ${fecha(hasta)}`,
        <a key="fuente" href={fuente}>
          {norma}
        </a>,
        fecha(revisado),
      ],
    },
  ];
}

export default function Metodologia() {
  return (
    <PaginaInformativa ruta="/metodologia">
      <p>
        Las reglas se revisaron por última vez el {fecha(REGLAS_REVISADAS)}. Si no hay un valor vigente para la
        fecha que eliges, la herramienta lo avisa y no estima.
      </p>

      <h2>Valores legales en uso</h2>
      <TablaAdaptable
        titulo="Valores legales en uso"
        columnas={["Valor", "Monto", "Vigencia", "Norma y fuente", "Revisado"]}
        filas={NORMATIVA.flatMap(comoFila)}
      />

      <h2>Reglas de cada herramienta</h2>
      <h3>Boleta de honorarios</h3>
      <p>
        La retención es el monto bruto por la tasa del año de emisión, redondeada al peso. Desde el líquido, el bruto
        es el líquido dividido por uno menos la tasa, también redondeado al peso. Fuente:{" "}
        <a href={FUENTES.honorarios}>Servicio de Impuestos Internos</a>.
      </p>
      <h3>Horas extras</h3>
      <p>
        La hora ordinaria es el sueldo dividido por 30, multiplicado por 28 y dividido por las horas de cuatro semanas
        de jornada. A ese valor se le suma el recargo. Solo se redondea lo que se muestra. Fuente:{" "}
        <a href={FUENTES.horaExtra}>Dirección del Trabajo</a>.
      </p>
      <h3>Reajuste por IPC</h3>
      <p>
        Se compara el índice del mes final con el del mes inicial y la variación se redondea a un decimal. La serie se
        reconstruyó con las variaciones mensuales publicadas en{" "}
        <a href="https://www.calcular.cl/ipc">calcular.cl</a>, así que puede diferir en 0,1 puntos del cálculo del{" "}
        <a href={FUENTES.ipc}>INE</a>.
      </p>
      <h3>Indicadores y conversor</h3>
      <p>
        Los valores vienen del <a href={FUENTES.bancoCentral}>Banco Central</a> y cada uno muestra su propia fecha.
        Para convertir entre dos unidades distintas del peso, primero se pasa a pesos.
      </p>
      <h3>Feriados y días hábiles</h3>
      <p>
        Se descuentan los domingos, los feriados nacionales y, si lo eliges, los sábados. El día inicial no se cuenta.
        Las fechas de 2026 y 2027 se contrastaron entre cuatro fuentes no oficiales y falta revisarlas con una fuente
        oficial. No incluyen feriados regionales ni comunales.
      </p>

      <h2>Historial de correcciones</h2>
      {CORRECCIONES.length === 0 ? (
        <p>Todavía no hay correcciones desde la publicación del sitio.</p>
      ) : (
        <TablaAdaptable
          titulo="Historial de correcciones"
          columnas={["Fecha", "Herramienta", "Corrección"]}
          filas={CORRECCIONES.map((correccion) => ({
            id: `${correccion.fecha}-${correccion.herramienta}`,
            celdas: [fecha(correccion.fecha), correccion.herramienta, correccion.detalle],
          }))}
        />
      )}
      <p>
        ¿Encontraste un error? Revisa <Link href="/acerca">cómo reportarlo</Link>.
      </p>
    </PaginaInformativa>
  );
}
