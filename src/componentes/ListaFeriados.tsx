import { leerFecha, nombreDia, nombreMes, type Feriado } from "../calculos/fechas.ts";
import { CALENDARIO } from "../datos/feriados.ts";
import { TablaAdaptable } from "./TablaAdaptable.tsx";

const ANIO_INICIAL = 2027;
const COLUMNAS = ["Fecha", "Feriado", "Irrenunciable", "Detalle"];

function detalle(dia: number): string {
  if (dia === 1 || dia === 5) return "Fin de semana largo";
  return dia === 0 || dia === 6 ? "Cae en fin de semana" : "";
}

function comoFila({ fecha, nombre, irrenunciable }: Feriado) {
  const dia = leerFecha(fecha);
  return {
    id: fecha,
    celdas: [
      `${nombreDia(dia)} ${dia.getUTCDate()} de ${nombreMes(dia.getUTCMonth())}`,
      <strong key="nombre">{nombre}</strong>,
      irrenunciable ? "Sí" : "No",
      detalle(dia.getUTCDay()),
    ],
  };
}

export function ListaFeriados() {
  return (
    <div className="banda pb-0!">
      <div className="interior lista-feriados mb-11">
        <h2 id="todos-los-feriados">Todos los feriados</h2>
        <div className="selector-anio" role="radiogroup" aria-labelledby="todos-los-feriados">
          {CALENDARIO.anios.map((anio) => (
            <label key={anio}>
              <input type="radio" name="anio-feriados" value={anio} defaultChecked={anio === ANIO_INICIAL} />
              <span>{anio}</span>
            </label>
          ))}
        </div>
        {CALENDARIO.anios.map((anio) => (
          <div key={anio} data-anio={anio}>
            <TablaAdaptable
              titulo={`Feriados de ${anio}`}
              columnas={COLUMNAS}
              filas={CALENDARIO.feriados.filter(({ fecha }) => fecha.startsWith(String(anio))).map(comoFila)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
