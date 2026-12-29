import { createHash } from "node:crypto";
import { appendFileSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const SALIDA = "out";
const LARGO_MAXIMO_LINEA = 2000;
const SIN_RUTA = new Set(["404.html", "_not-found.html"]);
const SCRIPT_EN_LINEA = /<script(?![^>]*\ssrc=)([^>]*)>([\s\S]*?)<\/script>/g;

function huellas(html: string): string[] {
  const scripts = [...html.matchAll(SCRIPT_EN_LINEA)].filter(
    ([, atributos]) => !atributos!.includes("application/ld+json"),
  );
  const unicas = new Set(scripts.map(([, , codigo]) => createHash("sha256").update(codigo!).digest("base64")));
  return [...unicas].map((huella) => `'sha256-${huella}'`);
}

const reglas = readdirSync(SALIDA)
  .filter((archivo) => archivo.endsWith(".html") && !SIN_RUTA.has(archivo))
  .map((archivo) => {
    const ruta = archivo === "index.html" ? "/" : `/${archivo.slice(0, -".html".length)}`;
    const politica = ["script-src 'self'", ...huellas(readFileSync(join(SALIDA, archivo), "utf8"))].join(" ");
    const linea = `  Content-Security-Policy: ${politica}`;
    if (linea.length > LARGO_MAXIMO_LINEA) {
      throw new Error(`La política de ${ruta} supera el largo que admite Cloudflare Pages.`);
    }
    return `${ruta}\n${linea}`;
  });

appendFileSync(join(SALIDA, "_headers"), `\n${reglas.join("\n\n")}\n`);
console.log(`Política de scripts agregada a ${reglas.length} páginas.`);
