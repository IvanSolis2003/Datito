import type { Ruta } from "../seo/paginas.ts";
import { EspacioPublicitario } from "./EspacioPublicitario.tsx";
import { Fuentes, type Fuente } from "./Fuentes.tsx";
import { Relacionadas } from "./Relacionadas.tsx";

export function Explicacion({
  ruta,
  titulo = "Cómo leer el resultado",
  trasComplemento = false,
  notas,
  fuentes,
}: {
  ruta: Ruta;
  titulo?: string;
  trasComplemento?: boolean;
  notas: readonly { titulo: string; texto: string }[];
  fuentes: readonly Fuente[];
}) {
  return (
    <>
      <div className={`banda ${trasComplemento ? "pt-0!" : ""}`}>
        <div className="interior">
          <h2>{titulo}</h2>
          <div className="mt-[26px] grid gap-x-[clamp(28px,5vw,72px)] gap-y-7 min-[701px]:grid-cols-2">
            {notas.map((nota) => (
              <div key={nota.titulo}>
                <h3>{nota.titulo}</h3>
                <p className="mt-2 text-suave">{nota.texto}</p>
              </div>
            ))}
            <Fuentes fuentes={fuentes} />
            <Relacionadas ruta={ruta} />
          </div>
        </div>
      </div>
      <EspacioPublicitario />
    </>
  );
}
