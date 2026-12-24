import type { ReactNode } from "react";

export function TablaAdaptable({
  titulo,
  columnas,
  filas,
}: {
  titulo: string;
  columnas: readonly string[];
  filas: readonly { id: string; celdas: readonly ReactNode[] }[];
}) {
  return (
    <table className="tabla" aria-label={titulo}>
      <thead>
        <tr>
          {columnas.map((columna) => (
            <th key={columna} scope="col">
              {columna}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {filas.map(({ id, celdas }) => (
          <tr key={id}>
            {celdas.map((celda, i) => (
              <td key={columnas[i]} data-etiqueta={columnas[i]}>
                {celda}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
