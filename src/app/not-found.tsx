import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Página no encontrada" };

export default function NoEncontrada() {
  return (
    <div className="banda">
      <div className="interior">
        <h1>No encontramos esta página</h1>
        <p className="mt-[18px] mb-[26px] text-lg">Revisa la dirección o elige una herramienta en el inicio.</p>
        <Link className="boton" href="/">
          Ir al inicio
        </Link>
      </div>
    </div>
  );
}
