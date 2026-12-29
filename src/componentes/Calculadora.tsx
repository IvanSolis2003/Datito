"use client";

import { useRef, useState, type ReactNode } from "react";
import { registrar } from "../analitica/registrar.ts";
import { ErrorCalculo, type Resultado } from "../calculos/tipos.ts";
import type { Definicion, Valores } from "../herramientas/tipos.ts";
import { descargar, descargarEvento, resultadoComoTexto } from "../utilidades/descargas.ts";
import { Boleta } from "./Boleta.tsx";
import { CampoFormulario } from "./CampoFormulario.tsx";
import { ReportarError } from "./ReportarError.tsx";

function resolver(
  definicion: Definicion,
  valores: Valores,
  hoy: string,
): { resultado: Resultado; error: null } | { resultado: null; error: string } {
  try {
    return { resultado: definicion.calcular(valores, hoy), error: null };
  } catch (error) {
    return {
      resultado: null,
      error: error instanceof ErrorCalculo ? error.message : "No se pudo calcular. Revisa los datos.",
    };
  }
}

export function Calculadora({
  definicion,
  hoy,
  trasFormulario,
  children,
}: {
  definicion: Definicion;
  hoy: string;
  trasFormulario?: ReactNode;
  children: ReactNode;
}) {
  const [valores, setValores] = useState<Valores>(() =>
    Object.fromEntries(definicion.campos.map(({ id, inicial }) => [id, inicial])),
  );
  const [mensaje, setMensaje] = useState("");
  const { resultado, error } = resolver(definicion, valores, hoy);
  const { Complemento, evento, accion } = definicion;

  const usada = useRef(false);

  const actualizar = (siguientes: (anteriores: Valores) => Valores) => {
    setValores(siguientes);
    setMensaje("");
    if (!usada.current) registrar("herramienta");
    usada.current = true;
  };

  const cambiar = (id: string, valor: string) =>
    actualizar((anteriores) => ({ ...anteriores, [id]: valor }));

  const intentar = async (accion: () => void | Promise<void>, exito: string, falla: string) => {
    try {
      await accion();
      setMensaje(exito);
    } catch {
      setMensaje(falla);
    }
  };

  const guardarPdf = (datos: Resultado) =>
    intentar(
      async () => {
        const { crearPdf } = await import("../utilidades/pdf.ts");
        descargar(crearPdf(datos), `${definicion.id}.pdf`);
        registrar("pdf");
      },
      "Archivo listo.",
      "No se pudo crear el PDF. Copia el detalle.",
    );

  const copiar = (datos: Resultado) =>
    intentar(
      () => navigator.clipboard.writeText(resultadoComoTexto(datos)),
      "Copiado.",
      "No se pudo copiar en este navegador.",
    );

  return (
    <>
      <div className="banda cobalto">
        <div className="interior dos-columnas items-start!">
          <div>
            {children}
            <form className="formulario" method="dialog" onSubmit={(e) => e.preventDefault()}>
              {definicion.campos.map((campo) => (
                <CampoFormulario key={campo.id} campo={campo} valores={valores} alCambiar={cambiar} />
              ))}
              {accion && (
                <div>
                  <button
                    className="boton boton-alterno"
                    type="button"
                    onClick={() => actualizar(accion.aplicar)}
                  >
                    {accion.texto}
                  </button>
                </div>
              )}
              {definicion.nota && <small className="text-sm">{definicion.nota}</small>}
            </form>
            {trasFormulario}
            <noscript>
              <p className="mt-5 font-semibold">
                La boleta muestra un ejemplo ya calculado. Para usar tus datos, activa JavaScript.
              </p>
            </noscript>
          </div>
          <div className="grid justify-items-center gap-[22px]">
            {resultado && (
              <>
                <Boleta resultado={resultado} enVivo />
                <div className="flex flex-wrap justify-center gap-3">
                  <button className="boton" type="button" onClick={() => guardarPdf(resultado)}>
                    Descargar PDF
                  </button>
                  <button className="boton boton-alterno" type="button" onClick={() => copiar(resultado)}>
                    Copiar detalle
                  </button>
                  {evento && resultado.fecha && (
                    <button
                      className="boton boton-alterno"
                      type="button"
                      onClick={() =>
                        intentar(
                          () => {
                            descargarEvento(evento(resultado), resultado.fecha!);
                            registrar("recordatorio");
                          },
                          "Archivo listo.",
                          "No se guardó el archivo.",
                        )
                      }
                    >
                      Guardar en mi calendario
                    </button>
                  )}
                </div>
              </>
            )}
            <div role="alert">
              {error && (
                <p className="rounded-md bg-white px-4 py-3 font-semibold text-papel-error">{error}</p>
              )}
            </div>
            <p role="status">{mensaje}</p>
            <ReportarError ruta={definicion.ruta} />
          </div>
        </div>
      </div>
      {Complemento && resultado && (
        <div className="banda pb-0!">
          <div className="interior">
            <Complemento valores={valores} />
          </div>
        </div>
      )}
    </>
  );
}
