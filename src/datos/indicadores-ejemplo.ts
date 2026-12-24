import type { Indicadores } from "../calculos/dinero.ts";

export const INDICADORES_EJEMPLO = {
  UF: { valor: 41622.24, fecha: "2026-12-24", nombre: "Unidad de Fomento" },
  USD: { valor: 1017.05, fecha: "2026-12-24", nombre: "Dólar observado" },
  EUR: { valor: 1085.55, fecha: "2026-12-24", nombre: "Euro" },
  UTM: { valor: 72802, fecha: "2026-12-01", nombre: "Unidad Tributaria Mensual" },
  IPC: { valor: 0.6, fecha: "2026-11-01", nombre: "IPC, variación mensual" },
} satisfies Indicadores;
