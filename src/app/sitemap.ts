import type { MetadataRoute } from "next";
import { PAGINAS, RUTAS, RUTAS_INFORMATIVAS } from "../seo/paginas.ts";
import { urlDe } from "../seo/sitio.ts";
import { hoyEnChile } from "../utilidades/hoy.ts";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const hoy = hoyEnChile();
  return [
    { url: urlDe("/"), lastModified: hoy },
    ...RUTAS.map((ruta) => ({
      url: urlDe(ruta),
      ...(PAGINAS[ruta].cambiaCadaDia && { lastModified: hoy }),
    })),
    ...RUTAS_INFORMATIVAS.map((ruta) => ({ url: urlDe(ruta) })),
  ];
}
