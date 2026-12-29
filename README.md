# Datito

Cálculos y datos de Chile, gratis y sin registro. Los montos se procesan en el navegador y no se envían.

Un proyecto de [iasmtech](https://iasmtech.com).

## Herramientas

| Sección | Herramientas |
| --- | --- |
| Trabajo | Boleta de honorarios, horas extras |
| Dinero | Indicadores, conversor de UF, UTM, dólar y euro, reajuste por IPC |
| Fechas | Feriados, días hábiles |

Cada resultado muestra su fuente. Si no hay un valor vigente para la fecha elegida, el sitio lo avisa y no estima.

## Cómo funciona

- Sitio estático con Next.js, TypeScript y Tailwind, publicado en Cloudflare Pages.
- Los indicadores del Banco Central llegan por [chile-mcp](https://github.com/IvanSolis2003/chile-mcp) y un flujo de n8n. Se guardan en las páginas durante el build.
- Dos funciones de Cloudflare: `/api/indicadores` consulta otra fecha y `/api/eventos` cuenta el uso, sin cookies.
- No hay base de datos ni cuentas de usuario.

| Carpeta | Contenido |
| --- | --- |
| `src/calculos` | Reglas de cálculo, sin dependencias de la interfaz |
| `src/datos` | Valores legales, feriados e IPC, con fecha y fuente |
| `src/herramientas` | Una definición por herramienta |
| `src/app`, `src/componentes` | Páginas e interfaz |
| `functions` | Funciones de Cloudflare Pages |
| `n8n` | Flujos sin credenciales |
| `casos`, `pruebas` | Casos de cálculo y pruebas |

## Desarrollo

Requiere Node.js 24.

```bash
npm ci
npm run dev
```

En desarrollo se usan indicadores de ejemplo, marcados como tales. Para usar los reales, copia `.env.example` como `.env.local` y completa las variables. Ese archivo no se sube al repo.

Antes de abrir un PR:

```bash
npm run lint
npm run tipos
npm test
npm run build
```

El build falla si no puede obtener la UF. Para compilar sin n8n, define `INDICADORES_DE_EJEMPLO=si`.

## Variables

| Variable | Uso | Producción | Vista previa |
| --- | --- | --- | --- |
| `N8N_INDICADORES_URL` | Dirección del webhook de indicadores | Sí, cifrada | Sí, cifrada |
| `N8N_INDICADORES_SECRETO` | Valor de la cabecera `X-Datito-Secret` | Sí, cifrada | Sí, cifrada |
| `SITIO_URL` | Dominio del sitio, con `https://`. Sin ella, el sitio pide no ser indexado | Sí | No |
| `INDICADORES_DE_EJEMPLO` | Compilar con datos de ejemplo | No | No |

La función de eventos usa además la conexión `ANALITICA`, de tipo Analytics Engine. Sin ella, el sitio funciona y no guarda mediciones.

## Publicación en Cloudflare Pages

1. Crea un proyecto de Pages conectado a este repo, con `main` como rama de producción.
2. Usa `npm run build` como comando y `out` como carpeta de salida. La versión de Node se lee de `.node-version`.
3. Define las variables de la tabla en **Settings > Variables and Secrets**, por separado para Producción y Vista previa.
4. Agrega `ANALITICA` en **Settings > Bindings**, con el conjunto de datos `datito_eventos`.
5. Vuelve a desplegar para que los cambios se apliquen.

Mientras falten las variables de Producción, el build de `main` falla y no se publica nada. Cada PR genera una vista previa que los buscadores no indexan.

Con el dominio en Cloudflare, agrega una regla que limite las solicitudes por IP a `/api/`.

### Actualización diaria

1. Crea un deploy hook para `main` en **Settings > Build**.
2. Importa `n8n/datito-actualizacion-diaria.workflow.json` en n8n y pega ahí la dirección del hook.
3. Ejecuta el flujo una vez y actívalo.

La dirección del hook permite lanzar builds: no la subas al repo ni compartas el flujo con ella. Si un build falla, sigue publicada la versión anterior, con la fecha de sus datos.

## Volver a la versión anterior

1. Pausa el flujo de actualización diaria en n8n. Si sigue activo, volverá a publicar `main` con el error.
2. En Cloudflare, abre el proyecto y entra en **Deployments**.
3. En el menú del despliegue anterior, elige **Rollback to this deployment** y confirma.
4. Revierte en GitHub el PR que causó el problema y espera el nuevo despliegue.
5. Revisa el sitio y vuelve a activar el flujo.

La versión anterior conserva los indicadores del día en que se construyó.

## Reglas y correcciones

Las reglas de cálculo, sus fuentes y el historial de correcciones están en la página Metodología del sitio. Para reportar un error, [abre un issue](https://github.com/IvanSolis2003/Datito/issues/new) sin incluir datos personales.

Los resultados son orientativos y no reemplazan asesoría laboral, legal ni tributaria.
