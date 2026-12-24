export interface Fila {
  concepto: string;
  detalle: string;
  valor: string;
}

export interface Resultado {
  titulo: string;
  filas: Fila[];
  etiqueta: string;
  valor: string;
  fuente: string;
  enlace: string;
  nota: string;
  invalido?: boolean;
  fecha?: string;
}

export class ErrorCalculo extends Error {
  override name = "ErrorCalculo";
}

export function fila(concepto: string, detalle: string, valor: string): Fila {
  return { concepto, detalle, valor };
}

export function exigirPositivo(numero: number, nombre: string): void {
  if (!(numero > 0)) throw new ErrorCalculo(`Ingresa ${nombre} mayor que cero.`);
}
