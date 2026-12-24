export interface Fuente {
  nombre: string;
  enlace: string;
}

export function Fuentes({ fuentes }: { fuentes: readonly Fuente[] }) {
  return (
    <div>
      <h3>{fuentes.length > 1 ? "Fuentes" : "Fuente"}</h3>
      <ul className="mt-2">
        {fuentes.map(({ nombre, enlace }) => (
          <li key={enlace}>
            <a href={enlace}>{nombre}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}
