export const NOMBRE_SITIO = "Datito";

const configurada = process.env.SITIO_URL;

export const TIENE_DOMINIO = Boolean(configurada);
export const SITIO = new URL(configurada || "http://localhost:3000");

export const urlDe = (ruta: string): string => new URL(ruta, SITIO).href;

export const imagenDe = (ruta: string): string => `/social/${ruta === "/" ? "inicio" : ruta.slice(1)}.png`;
