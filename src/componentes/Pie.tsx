import Link from "next/link";
import { INFORMATIVAS, RUTAS_INFORMATIVAS } from "../seo/paginas.ts";

export function Pie() {
  return (
    <footer className="banda py-7!">
      <div className="interior text-sm text-suave">
        <nav aria-label="Información del sitio" className="mb-4">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {RUTAS_INFORMATIVAS.map((ruta) => (
              <li key={ruta}>
                <Link href={ruta} className="text-enlace underline">
                  {INFORMATIVAS[ruta].nombre}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="max-w-none">
          Resultados orientativos, no reemplazan asesoría laboral, legal ni tributaria. Tus montos y resultados se
          procesan en tu navegador y no se envían.
        </p>
      </div>
    </footer>
  );
}
