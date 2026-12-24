import { herramientaDe } from "../herramientas/catalogo.ts";
import { PAGINAS, type Ruta } from "./paginas.ts";
import { urlDe } from "./sitio.ts";

export function datosEstructuradosDe(ruta: Ruta) {
  const { nombre, seccion } = herramientaDe(ruta);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: PAGINAS[ruta].encabezado,
        description: PAGINAS[ruta].bajada,
        url: urlDe(ruta),
        applicationCategory: seccion === "Fechas" ? "UtilitiesApplication" : "FinanceApplication",
        inLanguage: "es-CL",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: urlDe("/") },
          { "@type": "ListItem", position: 2, name: nombre, item: urlDe(ruta) },
        ],
      },
    ],
  };
}

export const comoJson = (datos: object): string => JSON.stringify(datos).replace(/</g, "\\u003c");
