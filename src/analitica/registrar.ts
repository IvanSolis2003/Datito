import { esPagina, type Evento, type Registro } from "./eventos.ts";

const pideNoSerMedido = (): boolean =>
  navigator.doNotTrack === "1" ||
  (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;

export function registrar(evento: Evento): void {
  const pagina = location.pathname;
  if (pideNoSerMedido() || !esPagina(pagina)) return;
  const registro: Registro = { evento, pagina };
  navigator.sendBeacon?.("/api/eventos", JSON.stringify(registro));
}
