export function miles(digitos: string): string {
  return digitos.replace(/\B(?=(\d{3})+$)/g, ".");
}

export function decimal(numero: number, decimales = 2): string {
  const [entero = "0", fraccion] = Math.abs(numero).toFixed(decimales).split(".");
  return `${numero < 0 ? "-" : ""}${miles(entero)}${fraccion ? `,${fraccion}` : ""}`;
}

export function pesos(numero: number): string {
  return `${numero < 0 ? "-" : ""}$${miles(String(Math.abs(Math.round(numero))))}`;
}

export function porcentaje(numero: number, decimales = 2): string {
  return `${numero.toFixed(decimales).replace(/\.?0+$/, "").replace(".", ",")} %`;
}

export function cantidad(numero: number): string {
  return String(Math.round(numero * 100) / 100).replace(".", ",");
}

export function plural(numero: number, singular: string, varios: string): string {
  return `${cantidad(numero)} ${numero === 1 ? singular : varios}`;
}

export function leerDecimal(texto: string): number {
  const limpio = texto.trim();
  if (!/^(\d+|\d{1,3}(\.\d{3})+)(,\d+)?$/.test(limpio)) return NaN;
  return Number(limpio.replace(/\./g, "").replace(",", "."));
}
