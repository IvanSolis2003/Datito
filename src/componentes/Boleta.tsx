import type { Resultado } from "../calculos/tipos.ts";

export function Boleta({ resultado, enVivo = false }: { resultado: Resultado; enVivo?: boolean }) {
  const { titulo, filas, etiqueta, valor, invalido, nota, enlace, fuente } = resultado;
  return (
    <div className="sombra-boleta">
      <div className="boleta" aria-live={enVivo ? "polite" : undefined}>
        <p className="border-b-2 border-dashed border-[#b9c2da] pb-3 font-titulo text-lg leading-[1.08] font-bold">
          {titulo}
        </p>
        {filas.map((fila) => (
          <div key={fila.concepto} className="flex justify-between gap-4 border-b border-[#e3e8f5] py-[9px]">
            <span>
              {fila.concepto}
              {fila.detalle && <small className="block text-[13px] text-papel-suave">{fila.detalle}</small>}
            </span>
            {fila.valor && (
              <strong className="max-w-[58%] flex-none text-right font-semibold tabular-nums">{fila.valor}</strong>
            )}
          </div>
        ))}
        <div className="pt-4 pb-2.5">
          <span className="block font-medium">{etiqueta}</span>
          <span
            className={`block font-titulo font-bold tabular-nums ${
              valor.length > 13 ? "text-[28px] leading-[1.15]" : "text-[clamp(34px,6vw,48px)] leading-[1.08]"
            } ${invalido ? "text-papel-error" : "text-papel-enlace"}`}
          >
            {valor}
          </span>
        </div>
        <p className="text-[13px] text-papel-suave">
          {nota}
          <br />
          Fuente: <a href={enlace}>{fuente}</a>
        </p>
      </div>
    </div>
  );
}
