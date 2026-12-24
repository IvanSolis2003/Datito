export function TituloHerramienta({ titulo, bajada }: { titulo: string; bajada: string }) {
  return (
    <>
      <h1>{titulo}</h1>
      <p className="mt-[18px] text-lg">{bajada}</p>
    </>
  );
}
