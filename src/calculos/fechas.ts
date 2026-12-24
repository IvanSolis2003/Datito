import { FUENTES } from "../datos/fuentes.ts";
import { plural } from "./formato.ts";
import { ErrorCalculo, fila, type Resultado } from "./tipos.ts";

export interface Feriado {
  fecha: string;
  nombre: string;
  tipo: "civil" | "religioso";
  irrenunciable: boolean;
  norma: string;
}

export interface Calendario {
  anios: readonly number[];
  feriados: readonly Feriado[];
}

const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const MESES = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];
const FUENTE_FERIADOS = "chile-mcp, datos propios";
const LIMITE_FERIADOS =
  "Feriados contrastados entre fuentes no oficiales. Solo nacionales: no incluye regionales ni comunales.";
const MS_POR_DIA = 864e5;

export const nombreDia = (fecha: Date): string => DIAS[fecha.getUTCDay()]!;
export const nombreMes = (indice: number): string => MESES[indice]!;
export const aIso = (fecha: Date): string => fecha.toISOString().slice(0, 10);
export const sumarDias = (fecha: Date, dias: number): Date => new Date(fecha.getTime() + dias * MS_POR_DIA);
export const fechaCorta = (fecha: Date): string => aIso(fecha).split("-").reverse().join("-");
export const fechaLarga = (fecha: Date): string =>
  `${nombreDia(fecha)} ${fecha.getUTCDate()} de ${nombreMes(fecha.getUTCMonth())} de ${fecha.getUTCFullYear()}`;

export function leerFecha(texto: string): Date {
  const partes = /^(\d{4})-(\d\d)-(\d\d)$/.exec(texto);
  const fecha = partes && new Date(Date.UTC(Number(partes[1]), Number(partes[2]) - 1, Number(partes[3])));
  if (!fecha || aIso(fecha) !== texto) throw new ErrorCalculo("Elige una fecha válida.");
  return fecha;
}

export function buscarFeriado(fecha: Date, calendario: Calendario): Feriado | undefined {
  const anio = fecha.getUTCFullYear();
  if (!calendario.anios.includes(anio)) {
    throw new ErrorCalculo(
      `No hay feriados cargados para ${anio}. Hay datos de ${calendario.anios.join(" y ")}.`,
    );
  }
  const iso = aIso(fecha);
  return calendario.feriados.find((feriado) => feriado.fecha === iso);
}

export function motivoInhabil(
  fecha: Date,
  sabadoHabil: boolean,
  calendario: Calendario,
): "feriado" | "fin de semana" | null {
  if (buscarFeriado(fecha, calendario)) return "feriado";
  const dia = fecha.getUTCDay();
  return dia === 0 || (dia === 6 && !sabadoHabil) ? "fin de semana" : null;
}

export function sumarHabiles(
  inicio: Date,
  dias: number,
  sabadoHabil: boolean,
  calendario: Calendario,
): { fecha: Date; saltados: Feriado[] } {
  motivoInhabil(inicio, sabadoHabil, calendario);
  const saltados: Feriado[] = [];
  let fecha = inicio;
  let pendientes = Math.abs(dias);
  while (pendientes > 0) {
    fecha = sumarDias(fecha, dias > 0 ? 1 : -1);
    const motivo = motivoInhabil(fecha, sabadoHabil, calendario);
    if (!motivo) {
      pendientes--;
    } else if (motivo === "feriado") {
      saltados.push(buscarFeriado(fecha, calendario)!);
    }
  }
  return { fecha, saltados };
}

export function consultarFeriado({ fecha }: { fecha: string }, calendario: Calendario): Resultado {
  const dia = leerFecha(fecha);
  const feriado = buscarFeriado(dia, calendario);
  return {
    titulo: "Consulta de feriado",
    filas: [
      fila("Fecha", "", fechaCorta(dia)),
      fila("Día", "", nombreDia(dia)),
      ...(feriado
        ? [
            fila("Tipo", "", feriado.tipo),
            fila("Irrenunciable", "", feriado.irrenunciable ? "Sí" : "No"),
            fila("Norma", feriado.norma, ""),
          ]
        : []),
    ],
    etiqueta: feriado ? "Es feriado" : "Resultado",
    valor: feriado ? feriado.nombre : "No es feriado",
    fuente: FUENTE_FERIADOS,
    enlace: FUENTES.chileMcp,
    nota: LIMITE_FERIADOS,
    fecha,
  };
}

export function consultarDiaHabil(
  { fecha, sabadoHabil }: { fecha: string; sabadoHabil: boolean },
  calendario: Calendario,
): Resultado {
  const dia = leerFecha(fecha);
  const motivo = motivoInhabil(dia, sabadoHabil, calendario);
  const feriado = buscarFeriado(dia, calendario);
  const siguiente = motivo ? sumarHabiles(dia, 1, sabadoHabil, calendario).fecha : null;
  return {
    titulo: "¿Es día hábil?",
    filas: [
      fila("Fecha", "", fechaCorta(dia)),
      fila("Calendario", "", sabadoHabil ? "Lunes a sábado" : "Lunes a viernes"),
      ...(motivo ? [fila("Motivo", feriado?.nombre ?? "", motivo)] : []),
      ...(siguiente ? [fila("Siguiente día hábil", nombreDia(siguiente), fechaCorta(siguiente))] : []),
    ],
    etiqueta: fechaLarga(dia),
    valor: motivo ? "No es hábil" : "Es día hábil",
    fuente: FUENTE_FERIADOS,
    enlace: FUENTES.chileMcp,
    nota: `${LIMITE_FERIADOS} No es asesoría legal.`,
    fecha: aIso(siguiente ?? dia),
  };
}

export function sumarDiasHabiles(
  { fecha, dias, sabadoHabil }: { fecha: string; dias: number; sabadoHabil: boolean },
  calendario: Calendario,
): Resultado {
  if (!Number.isInteger(dias) || Math.abs(dias) > 500) {
    throw new ErrorCalculo("Ingresa un número entero entre -500 y 500.");
  }
  const inicio = leerFecha(fecha);
  const { fecha: fin, saltados } = sumarHabiles(inicio, dias, sabadoHabil, calendario);
  return {
    titulo: "Suma de días hábiles",
    filas: [
      fila("Fecha inicial", nombreDia(inicio), fechaCorta(inicio)),
      fila("Días hábiles", sabadoHabil ? "lunes a sábado" : "lunes a viernes", String(dias)),
      fila("Feriados en el tramo", saltados.map((f) => f.nombre).join(", "), String(saltados.length)),
    ],
    etiqueta: "Fecha resultante",
    valor: fechaLarga(fin),
    fuente: FUENTE_FERIADOS,
    enlace: FUENTES.chileMcp,
    nota: `${LIMITE_FERIADOS} El día inicial no se cuenta. No es asesoría legal.`,
    fecha: aIso(fin),
  };
}

export function crearRecordatorio(
  { texto, fecha, diasAntes, ajuste }: { texto: string; fecha: string; diasAntes: number; ajuste: -1 | 0 | 1 },
  calendario: Calendario,
): Resultado & { fecha: string } {
  if (!texto) throw new ErrorCalculo("Escribe qué quieres recordar.");
  const original = leerFecha(fecha);
  const motivo = ajuste === 0 ? null : motivoInhabil(original, false, calendario);
  const evento = motivo ? sumarHabiles(original, ajuste, false, calendario).fecha : original;
  return {
    titulo: "Recordatorio",
    filas: [
      fila("Qué recordar", texto, ""),
      fila("Fecha original", nombreDia(original), fechaCorta(original)),
      fila("Ajuste", "", motivo ? `por ${motivo}` : "sin cambios"),
      fila("Aviso", "", diasAntes ? plural(diasAntes, "día antes", "días antes") : "el mismo día"),
    ],
    etiqueta: "Fecha del evento",
    valor: fechaLarga(evento),
    fuente: FUENTE_FERIADOS,
    enlace: FUENTES.chileMcp,
    nota: LIMITE_FERIADOS,
    fecha: aIso(evento),
  };
}

export function archivoCalendario({
  texto,
  fecha,
  diasAntes,
  identificador,
  creado,
}: {
  texto: string;
  fecha: string;
  diasAntes: number;
  identificador: string;
  creado: Date;
}): string {
  const inicio = leerFecha(fecha);
  const compacta = (dia: Date) => aIso(dia).replace(/-/g, "");
  const seguro = texto
    .replace(/\\/g, "\\\\")
    .replace(/\r?\n/g, "\\n")
    .replace(/([,;])/g, "\\$1");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Datito//ES",
    "BEGIN:VEVENT",
    `UID:${identificador}`,
    `DTSTAMP:${creado.toISOString().replace(/[-:]|\.\d+/g, "")}`,
    `DTSTART;VALUE=DATE:${compacta(inicio)}`,
    `DTEND;VALUE=DATE:${compacta(sumarDias(inicio, 1))}`,
    `SUMMARY:${seguro}`,
    "BEGIN:VALARM",
    "ACTION:DISPLAY",
    `DESCRIPTION:${seguro}`,
    `TRIGGER:${diasAntes ? `-P${diasAntes}D` : "PT0S"}`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}
