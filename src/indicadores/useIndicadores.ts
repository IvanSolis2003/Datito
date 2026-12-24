import { useRef, useState } from "react";
import type { Indicadores } from "../calculos/dinero.ts";
import type { IndicadoresDeConstruccion } from "./construccion.ts";

type Estado = "inicial" | "cargando" | "listo" | "error";

export interface ConsultaIndicadores extends IndicadoresDeConstruccion {
  estado: Estado;
  consultar: (fecha: string) => Promise<void>;
}

export function useIndicadores(iniciales: IndicadoresDeConstruccion): ConsultaIndicadores {
  const [datos, setDatos] = useState(iniciales);
  const [estado, setEstado] = useState<Estado>("inicial");
  const enCurso = useRef<AbortController>(null);

  const consultar = async (fecha: string) => {
    enCurso.current?.abort();
    const control = new AbortController();
    enCurso.current = control;
    setEstado("cargando");
    try {
      const respuesta = await fetch(`/api/indicadores?fecha=${encodeURIComponent(fecha)}`, {
        signal: control.signal,
      });
      if (!respuesta.ok) throw new Error(String(respuesta.status));
      const { indicadores } = (await respuesta.json()) as { indicadores: Indicadores };
      if (control.signal.aborted) return;
      setDatos({ indicadores, sonDeEjemplo: false });
      setEstado("listo");
    } catch {
      if (control.signal.aborted) return;
      setDatos(iniciales);
      setEstado("error");
    }
  };

  return { ...datos, estado, consultar };
}
