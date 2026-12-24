# Datito

Sitio gratuito de cálculos y datos de Chile. Todo se escribe en español de Chile: código, textos, commits y PR.

## Base técnica

- Next.js 16 con App Router, TypeScript estricto y Tailwind v4.
- Exportación estática (`output: "export"`). Nada depende de un servidor de Next.js.
- Hosting previsto: Cloudflare Pages.
- Indicadores: webhook de n8n que consulta chile-mcp.
- Sin base de datos ni cuentas de usuario.

## Antes de trabajar

- Leer `referencia/cuenta-clara-demo`: es el diseño y el comportamiento aprobados. Es una carpeta local, fuera del repo. Donde diga "Cuenta Clara", el sitio usa "Datito".
- Leer `CLAUDE.local.md` si existe: tiene las rutas y notas locales.

## Reglas

1. Conservar el diseño de la demo: azul cobalto, boleta de papel, Space Grotesk e Inter, tema claro y oscuro.
2. No cambiar reglas de cálculo ni textos legales sin aprobación del autor.
3. Los montos, sueldos, fechas de contrato y RUT nunca salen del navegador: ni en la URL, ni en analítica, ni en registros.
4. Todo dato con vigencia lleva fecha, fuente y enlace. Si no hay un valor vigente, se muestra un error claro; nunca se estima.
5. Justificar cada dependencia antes de agregarla.
6. Sin comentarios en el código.
7. El repo es público: sin secretos, URL de webhooks o deploy hooks, correos, rutas locales ni datos reales de personas. Tampoco en código que llegue al navegador, pruebas o capturas.
8. Vacaciones y finiquito quedan fuera del menú, del sitemap y del build de producción mientras `PUBLICAR_LABORAL_EXPERIMENTAL` no sea `si`.
9. No mostrar propietarios ni multas por patente: solo enlazar a fuentes oficiales.
10. No borrar `referencia/` hasta la etapa 7.

## Flujo de trabajo

- Una rama y un PR por etapa, contra `main` y partiendo de `main` actualizado.
- Ramas: `feature/CC-XX-descripcion` (también `bugfix`, `hotfix` o `release`).
- Commits y títulos de PR: `feat(CC-XX): descripción`.
- Agregar archivos uno a uno; nunca `git add .` ni `git add -A`.
- Antes de cada push, buscar secretos y datos personales en el diff.
- Mostrar el diff y esperar aprobación. No hacer commit, push ni PR sin autorización.
- Los merges los hace el autor, con merge commit.

## Al cerrar cada etapa

Ejecutar ESLint, `tsc`, pruebas y build. Entregar los resultados y lo que no se pudo comprobar.
