import { FUENTES } from "../datos/fuentes.ts";
import { miles } from "./formato.ts";
import { ErrorCalculo, fila, type Resultado } from "./tipos.ts";

export function digitoVerificador(numero: number): string {
  let suma = 0;
  let factor = 2;
  for (let resto = numero; resto > 0; resto = Math.floor(resto / 10)) {
    suma += (resto % 10) * factor;
    factor = factor === 7 ? 2 : factor + 1;
  }
  const digito = 11 - (suma % 11);
  if (digito === 11) return "0";
  return digito === 10 ? "K" : String(digito);
}

export function leerRut(texto: string): { numero: number; digito: string } {
  const limpio = texto.trim().replace(/\./g, "").toUpperCase();
  if (!limpio) throw new ErrorCalculo("Escribe un RUT.");
  const partes = /^(\d+)-?([\dK])$/.exec(limpio);
  const numero = Number(partes?.[1]);
  const digito = partes?.[2];
  if (!digito || !(numero >= 1 && numero <= 99999999)) {
    throw new ErrorCalculo("El RUT no tiene un formato reconocible. Ejemplo: 12.345.678-5.");
  }
  return { numero, digito };
}

export function validarRut({ rut }: { rut: string }): Resultado {
  const { numero, digito } = leerRut(rut);
  const esperado = digitoVerificador(numero);
  const valido = digito === esperado;
  return {
    titulo: "Validación de RUT",
    filas: [
      fila("RUT ingresado", "", `${miles(String(numero))}-${digito}`),
      fila("Dígito calculado", "módulo 11", esperado),
      fila("Sin puntos", "", `${numero}-${digito}`),
    ],
    etiqueta: "Resultado",
    valor: valido ? "RUT válido" : "RUT no válido",
    invalido: !valido,
    fuente: "Cálculo local, módulo 11",
    enlace: FUENTES.chileMcp,
    nota: valido
      ? "No confirma que el RUT exista ni a quién pertenece."
      : `El dígito no corresponde: debería ser ${esperado}. Revisa también los números.`,
  };
}
