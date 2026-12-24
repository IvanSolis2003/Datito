import { Fuentes, type Fuente } from "./Fuentes.tsx";

export function Explicacion({
  titulo = "Cómo leer el resultado",
  trasComplemento = false,
  notas,
  fuentes,
}: {
  titulo?: string;
  trasComplemento?: boolean;
  notas: readonly { titulo: string; texto: string }[];
  fuentes: readonly Fuente[];
}) {
  return (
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
        </div>
      </div>
    </div>
  );
}
