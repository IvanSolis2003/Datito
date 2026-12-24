import type { ChangeEvent } from "react";
import { pesos } from "../calculos/formato.ts";

const LARGO_MAXIMO = 10;
const contarDigitos = (texto: string) => texto.replace(/\D/g, "").length;

function posicionConDigitosDespues(texto: string, digitos: number): number {
  let posicion = texto.length;
  for (let vistos = 0; posicion > 1 && vistos < digitos; posicion--) {
    if (/\d/.test(texto[posicion - 1]!)) vistos++;
  }
  return posicion;
}

export function CampoPesos({
  id,
  valor,
  descripcion,
  alCambiar,
}: {
  id: string;
  valor: string;
  descripcion?: string;
  alCambiar: (valor: string) => void;
}) {
  const cambiar = ({ target }: ChangeEvent<HTMLInputElement>) => {
    const digitosDespues = contarDigitos(target.value.slice(target.selectionStart ?? target.value.length));
    const digitos = target.value.replace(/\D/g, "").slice(0, LARGO_MAXIMO);
    target.value = digitos && pesos(Number(digitos));
    const posicion = posicionConDigitosDespues(target.value, digitosDespues);
    target.setSelectionRange(posicion, posicion);
    alCambiar(digitos && String(Number(digitos)));
  };
  return (
    <input
      id={id}
      className="control"
      inputMode="numeric"
      autoComplete="off"
      aria-describedby={descripcion}
      value={valor && pesos(Number(valor))}
      onChange={cambiar}
    />
  );
}
