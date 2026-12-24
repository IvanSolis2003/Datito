import type { Metadata } from "next";
import { INICIO, PAGINAS, type Ruta } from "./paginas.ts";
import { imagenDe, NOMBRE_SITIO } from "./sitio.ts";

export function metadatosDe(ruta: Ruta | "/"): Metadata {
  const { titulo, descripcion, encabezado } = ruta === "/" ? INICIO : PAGINAS[ruta];
  const imagen = { url: imagenDe(ruta), width: 1200, height: 630, alt: `${encabezado}. ${NOMBRE_SITIO}` };
  return {
    title: ruta === "/" ? { absolute: titulo } : titulo,
    description: descripcion,
    alternates: { canonical: ruta },
    openGraph: {
      type: "website",
      locale: "es_CL",
      siteName: NOMBRE_SITIO,
      title: titulo,
      description: descripcion,
      url: ruta,
      images: [imagen],
    },
    twitter: { card: "summary_large_image", title: titulo, description: descripcion, images: [imagen] },
  };
}
