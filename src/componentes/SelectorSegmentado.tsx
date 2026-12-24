import type { Opcion } from "../herramientas/tipos.ts";

export function SelectorSegmentado({
  id,
  etiqueta,
  opciones,
  valor,
  alCambiar,
}: {
  id: string;
  etiqueta: string;
  opciones: readonly Opcion[];
  valor: string;
  alCambiar: (valor: string) => void;
}) {
  return (
    <>
      <span className="etiqueta" id={`${id}-etiqueta`}>
        {etiqueta}
      </span>
      <div className="segmentado" role="radiogroup" aria-labelledby={`${id}-etiqueta`}>
        {opciones.map((opcion) => (
          <label key={opcion.valor}>
            <input
              type="radio"
              name={id}
              value={opcion.valor}
              checked={opcion.valor === valor}
              onChange={() => alCambiar(opcion.valor)}
            />
            <span>{opcion.texto}</span>
          </label>
        ))}
      </div>
    </>
  );
}
