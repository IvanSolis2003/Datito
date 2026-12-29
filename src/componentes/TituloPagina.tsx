import Link from "next/link";

export function TituloPagina({
  nombre,
  encabezado,
  bajada,
}: {
  nombre: string;
  encabezado: string;
  bajada: string;
}) {
  return (
    <>
      <nav aria-label="Ruta de navegación" className="mb-3 text-sm">
        <ol className="flex flex-wrap gap-x-2">
          <li>
            <Link href="/">Inicio</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{nombre}</li>
        </ol>
      </nav>
      <h1>{encabezado}</h1>
      <p className="mt-[18px] text-lg">{bajada}</p>
    </>
  );
}
