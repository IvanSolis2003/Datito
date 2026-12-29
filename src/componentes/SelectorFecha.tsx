import { useState } from "react";
import { PRIMERA_FECHA, ultimaFecha } from "../indicadores/fecha.ts";
import type { ConsultaIndicadores } from "../indicadores/useIndicadores.ts";

const MENSAJES: Record<ConsultaIndicadores["estado"], string> = {
  inicial: "",
  cargando: "Consultando…",
  listo: "Valores actualizados. Cada uno muestra su propia fecha.",
  error: "No pudimos consultar esa fecha. Se mantienen los últimos valores publicados, con su fecha.",
};

export function SelectorFecha({
  hoy,
  estado,
  consultar,
  alConsultar,
}: { hoy: string; alConsultar?: () => void } & Pick<ConsultaIndicadores, "estado" | "consultar">) {
  const [fecha, setFecha] = useState(hoy);
  return (
    <form
      className="mt-[26px]"
      method="dialog"
      onSubmit={(e) => {
        e.preventDefault();
        void consultar(fecha);
        alConsultar?.();
      }}
    >
      <label className="etiqueta" htmlFor="fecha-indicadores">
        Valores de otra fecha
      </label>
      <div className="flex flex-wrap gap-3">
        <input
          id="fecha-indicadores"
          className="control max-w-[220px]"
          type="date"
          required
          min={PRIMERA_FECHA}
          max={ultimaFecha(hoy)}
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}
        />
        <button className="boton boton-alterno" type="submit">
          Consultar
        </button>
      </div>
      <p role="status" className="mt-2 min-h-[1.55em] text-sm">
        {MENSAJES[estado]}
      </p>
    </form>
  );
}
