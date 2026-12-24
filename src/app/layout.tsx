import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import { Encabezado } from "../componentes/Encabezado.tsx";
import { LlamadoIasmtech } from "../componentes/LlamadoIasmtech.tsx";
import { Pie } from "../componentes/Pie.tsx";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--fuente-texto" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--fuente-titulo" });

export const metadata: Metadata = {
  title: { default: "Datito: cálculos y datos de Chile", template: "%s | Datito" },
  description: "Cálculos y datos de Chile, gratis, sin registro y con la fuente de cada resultado.",
};

export default function DisenoRaiz({ children }: { children: ReactNode }) {
  return (
    <html lang="es-CL" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-fondo focus:p-3 focus:text-enlace"
        >
          Saltar al contenido
        </a>
        <Encabezado />
        <main id="contenido" tabIndex={-1} className="outline-none">
          {children}
          <LlamadoIasmtech />
        </main>
        <Pie />
      </body>
    </html>
  );
}
