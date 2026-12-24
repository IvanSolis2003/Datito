import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Datito",
  description: "Cálculos y datos de Chile, gratis y con la fuente de cada resultado.",
};

export default function DisenoRaiz({ children }: { children: ReactNode }) {
  return (
    <html lang="es-CL">
      <body>{children}</body>
    </html>
  );
}
