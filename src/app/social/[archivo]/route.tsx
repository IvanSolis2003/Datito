import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { paginaDe, RUTAS, RUTAS_INFORMATIVAS } from "../../../seo/paginas.ts";
import { imagenDe, NOMBRE_SITIO } from "../../../seo/sitio.ts";

export const dynamic = "force-static";
export const dynamicParams = false;

const TODAS = ["/", ...RUTAS, ...RUTAS_INFORMATIVAS];
const nombreDeArchivo = (ruta: string) => imagenDe(ruta).split("/").at(-1)!;

export function generateStaticParams() {
  return TODAS.map((ruta) => ({ archivo: nombreDeArchivo(ruta) }));
}

export async function GET(_: Request, { params }: { params: Promise<{ archivo: string }> }) {
  const { archivo } = await params;
  const { encabezado } = paginaDe(TODAS.find((ruta) => nombreDeArchivo(ruta) === archivo)!);
  const fuente = await readFile(join(process.cwd(), "src/fuentes-tipograficas/SpaceGrotesk-Bold.ttf"));
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: 72,
          background: "#1240e0",
          color: "#fff",
          fontFamily: "Space Grotesk",
        }}
      >
        <div style={{ display: "flex", fontSize: 44 }}>{NOMBRE_SITIO}</div>
        <div style={{ display: "flex", maxWidth: 1000, fontSize: 88, lineHeight: 1.08 }}>{encabezado}</div>
        <div style={{ display: "flex" }}>
          <div
            style={{
              display: "flex",
              padding: "12px 26px",
              borderRadius: 8,
              background: "#ff5a36",
              color: "#1b0a05",
              fontSize: 34,
            }}
          >
            Gratis y con la fuente de cada resultado
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: "Space Grotesk", data: fuente, weight: 700 }] },
  );
}
