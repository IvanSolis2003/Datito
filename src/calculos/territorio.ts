export interface Territorio {
  regiones: readonly { codigo: string; nombre: string }[];
  provincias: readonly { codigo: string; nombre: string; region: string }[];
  comunas: readonly Comuna[];
}

export interface Comuna {
  codigo: string;
  nombre: string;
  provincia: string;
  alias: readonly string[];
  lat: number | null;
  lng: number | null;
}

export interface FichaComuna {
  codigo: string;
  nombre: string;
  provincia: string;
  region: string;
  codigoRegion: string;
  lat: number | null;
  lng: number | null;
}

export interface CoincidenciaComuna extends FichaComuna {
  cercania: number;
}

const SIN_COINCIDENCIA = 9;

export function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .replace(/ñ/g, "n")
    .normalize("NFD")
    .replace(/[\u0300-\u036f'’.]/g, "")
    .replace(/-/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .join(" ");
}

function difierenEnUnaLetra(a: string, b: string): boolean {
  const [corta, larga] = a.length > b.length ? [b, a] : [a, b];
  if (larga.length - corta.length > 1) return false;
  let i = 0;
  while (i < corta.length && corta[i] === larga[i]) i++;
  return corta.slice(i + (corta.length === larga.length ? 1 : 0)) === larga.slice(i + 1);
}

function cercania(nombre: string, consulta: string): number {
  if (nombre === consulta) return 0;
  if (consulta.length < 3) return SIN_COINCIDENCIA;
  if (difierenEnUnaLetra(nombre, consulta)) return 1;
  return ` ${nombre} `.includes(` ${consulta} `) ? 2 : SIN_COINCIDENCIA;
}

function ficha(comuna: Comuna, territorio: Territorio): FichaComuna {
  const provincia = territorio.provincias.find((p) => p.codigo === comuna.provincia)!;
  const region = territorio.regiones.find((r) => r.codigo === provincia.region)!;
  return {
    codigo: comuna.codigo,
    nombre: comuna.nombre,
    provincia: provincia.nombre,
    region: region.nombre,
    codigoRegion: region.codigo,
    lat: comuna.lat,
    lng: comuna.lng,
  };
}

export function buscarComuna({ texto }: { texto: string }, territorio: Territorio): CoincidenciaComuna[] {
  const consulta = normalizar(texto);
  return territorio.comunas
    .map((comuna) => ({
      comuna,
      cercania: Math.min(
        ...[comuna.nombre, ...comuna.alias].map((nombre) => cercania(normalizar(nombre), consulta)),
      ),
    }))
    .filter((c) => c.cercania < SIN_COINCIDENCIA)
    .map((c) => ({ ...ficha(c.comuna, territorio), cercania: c.cercania }))
    .sort((a, b) => a.cercania - b.cercania || (a.nombre < b.nombre ? -1 : 1));
}

export function listarComunas({ region }: { region: string }, territorio: Territorio): FichaComuna[] {
  return territorio.comunas
    .map((comuna) => ficha(comuna, territorio))
    .filter((comuna) => comuna.codigoRegion === region);
}
