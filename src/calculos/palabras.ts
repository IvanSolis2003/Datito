import { FUENTES } from "../datos/fuentes.ts";
import { pesos } from "./formato.ts";
import { ErrorCalculo, fila, type Resultado } from "./tipos.ts";

const HASTA_VEINTINUEVE = [
  "",
  "uno",
  "dos",
  "tres",
  "cuatro",
  "cinco",
  "seis",
  "siete",
  "ocho",
  "nueve",
  "diez",
  "once",
  "doce",
  "trece",
  "catorce",
  "quince",
  "dieciséis",
  "diecisiete",
  "dieciocho",
  "diecinueve",
  "veinte",
  "veintiuno",
  "veintidós",
  "veintitrés",
  "veinticuatro",
  "veinticinco",
  "veintiséis",
  "veintisiete",
  "veintiocho",
  "veintinueve",
];
const DECENAS = [
  "",
  "",
  "",
  "treinta",
  "cuarenta",
  "cincuenta",
  "sesenta",
  "setenta",
  "ochenta",
  "noventa",
];
const CENTENAS = [
  "",
  "ciento",
  "doscientos",
  "trescientos",
  "cuatrocientos",
  "quinientos",
  "seiscientos",
  "setecientos",
  "ochocientos",
  "novecientos",
];

const unir = (...partes: string[]) => partes.filter(Boolean).join(" ");
const apocopar = (texto: string) => texto.replace(/veintiuno$/, "veintiún").replace(/uno$/, "un");

function menorQueCien(numero: number): string {
  if (numero < 30) return HASTA_VEINTINUEVE[numero]!;
  const unidad = numero % 10;
  return `${DECENAS[Math.floor(numero / 10)]}${unidad ? ` y ${HASTA_VEINTINUEVE[unidad]}` : ""}`;
}

function menorQueMil(numero: number): string {
  if (numero === 100) return "cien";
  return unir(CENTENAS[Math.floor(numero / 100)]!, menorQueCien(numero % 100));
}

function menorQueUnMillon(numero: number): string {
  const miles = Math.floor(numero / 1000);
  const textoMiles = miles === 1 ? "mil" : miles ? `${apocopar(menorQueMil(miles))} mil` : "";
  return unir(textoMiles, menorQueMil(numero % 1000));
}

function numeroEnPalabras(numero: number): string {
  const millones = Math.floor(numero / 1e6);
  const textoMillones =
    millones === 1 ? "un millón" : millones ? `${apocopar(menorQueUnMillon(millones))} millones` : "";
  return unir(textoMillones, menorQueUnMillon(numero % 1e6));
}

export function montoEnPalabras({ monto }: { monto: number }): Resultado {
  if (!(Number.isInteger(monto) && monto >= 1 && monto < 1e12)) {
    throw new ErrorCalculo("Ingresa un monto entre 1 y 999.999.999.999.");
  }
  const texto = `${apocopar(numeroEnPalabras(monto))}${monto % 1e6 === 0 ? " de" : ""}${monto === 1 ? " peso" : " pesos"}`;
  return {
    titulo: "Monto en palabras",
    filas: [fila("Monto", "", pesos(monto))],
    etiqueta: "Se escribe",
    valor: texto.charAt(0).toUpperCase() + texto.slice(1),
    fuente: "Cálculo local",
    enlace: FUENTES.chileMcp,
    nota: "Revisa el texto antes de usarlo en un cheque o contrato.",
  };
}
