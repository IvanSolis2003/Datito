import type { ParametroNormativo } from "../calculos/vigencia.ts";
import { FUENTES } from "./fuentes.ts";

export const REGLAS_REVISADAS = "2026-12-24";
const REVISADO = REGLAS_REVISADAS;

export const NORMATIVA: readonly ParametroNormativo[] = [
  {
    clave: "retencion_honorarios",
    valor: 0.145,
    desde: "2025-01-01",
    hasta: "2025-12-31",
    norma: "Ley 21.133",
    fuente: "https://www.sii.cl/noticias/2025/261225noti01smn.htm",
    revisado: REVISADO,
  },
  {
    clave: "retencion_honorarios",
    valor: 0.1525,
    desde: "2026-01-01",
    hasta: "2026-12-31",
    norma: "Ley 21.133",
    fuente: FUENTES.honorarios,
    revisado: REVISADO,
  },
  {
    clave: "retencion_honorarios",
    valor: 0.16,
    desde: "2027-01-01",
    hasta: "2027-12-31",
    norma: "Ley 21.133",
    fuente: FUENTES.honorarios,
    revisado: REVISADO,
  },
  {
    clave: "retencion_honorarios",
    valor: 0.17,
    desde: "2028-01-01",
    hasta: "2028-12-31",
    norma: "Ley 21.133",
    fuente: FUENTES.honorarios,
    revisado: REVISADO,
  },
  {
    clave: "ingreso_minimo",
    valor: 553553,
    desde: "2026-05-01",
    hasta: "2026-12-31",
    norma: "Ley 21.830",
    fuente: "https://dt.gob.cl/legislacion/1624/w3-article-129410.html",
    revisado: REVISADO,
  },
  {
    clave: "jornada_semanal",
    valor: 42,
    desde: "2026-04-26",
    hasta: "2028-04-25",
    norma: "Ley 21.561",
    fuente: "https://www.dt.gob.cl/portal/1628/w3-article-125909.html",
    revisado: REVISADO,
  },
  {
    clave: "utm_enero",
    valor: 69751,
    desde: "2026-01-01",
    hasta: "2026-12-31",
    norma: "Decreto Ley 3.063",
    fuente: "https://www.sii.cl/valores_y_fechas/utm/utm2026.htm",
    revisado: REVISADO,
  },
];
