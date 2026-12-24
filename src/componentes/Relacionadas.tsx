import Link from "next/link";
import { herramientaDe } from "../herramientas/catalogo.ts";
import { PAGINAS, type Ruta } from "../seo/paginas.ts";

export function Relacionadas({ ruta }: { ruta: Ruta }) {
  return (
    <div>
      <h3>También te puede servir</h3>
      <ul className="mt-2">
        {PAGINAS[ruta].relacionadas.map((relacionada) => {
          const { nombre, resumen } = herramientaDe(relacionada);
          return (
            <li key={relacionada}>
              <Link href={relacionada}>{nombre}</Link>
              <span className="text-suave">: {resumen}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
