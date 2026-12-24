import type { CodigoIndicador, Indicador, Indicadores } from "../calculos/dinero.ts";
import { fechaCorta, leerFecha, nombreMes } from "../calculos/fechas.ts";
import { decimal, porcentaje } from "../calculos/formato.ts";
import { CODIGOS, NOMBRES } from "../indicadores/normalizar.ts";

function valorVisible(codigo: CodigoIndicador, valor: number): string {
  if (codigo === "IPC") return porcentaje(valor, 1);
  return `$${decimal(valor, codigo === "UTM" ? 0 : 2)}`;
}

function vigencia(codigo: CodigoIndicador, fecha: string): string {
  const dia = leerFecha(fecha);
  return codigo === "UTM" || codigo === "IPC"
    ? `${nombreMes(dia.getUTCMonth())} de ${dia.getUTCFullYear()}`
    : fechaCorta(dia);
}

function Dato({ codigo, indicador }: { codigo: CodigoIndicador; indicador?: Indicador }) {
  return (
    <li>
      <strong>{NOMBRES[codigo]}</strong>
      <span className="my-1 block font-titulo text-[clamp(22px,2.6vw,30px)] leading-[1.08] font-bold text-enlace tabular-nums">
        {indicador ? valorVisible(codigo, indicador.valor) : "Sin dato"}
      </span>
      {indicador && <span className="block text-sm text-suave">{vigencia(codigo, indicador.fecha)}</span>}
      {indicador?.aviso && <span className="block text-sm text-suave">{indicador.aviso}</span>}
    </li>
  );
}

export function PanelIndicadores({
  indicadores,
  sonDeEjemplo,
}: {
  indicadores: Indicadores;
  sonDeEjemplo: boolean;
}) {
  return (
    <div className="banda bg-zona py-[30px]!">
      <div className="interior">
        {sonDeEjemplo && <p className="mb-4 font-semibold">Datos de ejemplo: no son valores actualizados.</p>}
        <ul className="panel-indicadores">
          {CODIGOS.map((codigo) => (
            <Dato key={codigo} codigo={codigo} indicador={indicadores[codigo]} />
          ))}
        </ul>
      </div>
    </div>
  );
}
