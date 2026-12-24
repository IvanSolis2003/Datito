import type { Campo, Valores } from "../herramientas/tipos.ts";
import { CampoPesos } from "./CampoPesos.tsx";
import { SelectorSegmentado } from "./SelectorSegmentado.tsx";

export function CampoFormulario({
  campo,
  valores,
  alCambiar,
}: {
  campo: Campo;
  valores: Valores;
  alCambiar: (id: string, valor: string) => void;
}) {
  const { id, etiqueta, ayuda, mediaColumna } = campo;
  const valor = valores[id] ?? "";
  const cambiar = (nuevo: string) => alCambiar(id, nuevo);
  const descripcion = ayuda && `${id}-ayuda`;
  const comunes = {
    id,
    className: "control",
    value: valor,
    disabled: campo.deshabilitado?.(valores),
    "aria-describedby": descripcion,
  };

  if (campo.tipo === "segmentado") {
    return (
      <div className={mediaColumna ? "media-columna" : undefined}>
        <SelectorSegmentado {...{ id, etiqueta, valor }} opciones={campo.opciones} alCambiar={cambiar} />
      </div>
    );
  }

  return (
    <div className={mediaColumna ? "media-columna" : undefined}>
      <label className="etiqueta" htmlFor={id}>
        {etiqueta}
      </label>
      {campo.tipo === "pesos" && <CampoPesos {...{ id, valor, descripcion }} alCambiar={cambiar} />}
      {campo.tipo === "decimal" && (
        <input
          {...comunes}
          inputMode="decimal"
          autoComplete="off"
          onChange={(e) => cambiar(e.target.value)}
        />
      )}
      {campo.tipo === "numero" && (
        <input
          {...comunes}
          type="number"
          min={campo.min}
          max={campo.max}
          step={campo.paso}
          onChange={(e) => cambiar(e.target.value)}
        />
      )}
      {campo.tipo === "fecha" && (
        <input
          {...comunes}
          type="date"
          min={campo.min}
          max={campo.max}
          onChange={(e) => cambiar(e.target.value)}
        />
      )}
      {campo.tipo === "seleccion" && (
        <select {...comunes} onChange={(e) => cambiar(e.target.value)}>
          {campo.opciones.map((opcion) => (
            <option key={opcion.valor} value={opcion.valor}>
              {opcion.texto}
            </option>
          ))}
        </select>
      )}
      {ayuda && (
        <small id={descripcion} className="mt-1.5 block text-sm">
          {ayuda}
        </small>
      )}
    </div>
  );
}
