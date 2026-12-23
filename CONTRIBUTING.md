# Contributing

Thank you for helping. This dataset is used by sites in many countries, so a single corrected
name reaches a lot of people. [Versión en español más abajo](#contribuir-en-español).

## Report wrong data (the most useful contribution)

You do not need to know git or to run anything.

1. Open a [data error report](https://github.com/srestre/world-countries-cities-db/issues/new?template=data-error.yml).
2. Say **which file** and **which value** is wrong (a link or a pasted line is enough).
3. Say **what it should be** and **where it can be checked**: an official site, a government
   list, a postal operator. Without a source we cannot tell which of the two values is right.

What happens next: we confirm the error and find where it comes from. Almost all data here is
generated from other open projects, so the lasting fix is in the source:

| Data | Source | Where its errors are fixed |
|------|--------|----------------------------|
| Countries, states, cities | [dr5hn/countries-states-cities-database](https://github.com/dr5hn/countries-states-cities-database) | its issue tracker |
| `/latam` | [Yerikmiller/Countries-States-Cities-JSON](https://github.com/Yerikmiller/Countries-States-Cities-JSON) | its issue tracker |
| Postal codes | [GeoNames](https://www.geonames.org/) | the GeoNames forum |
| Colombian postal detail and zones | Servicios Postales Nacionales 4-72 (datos.gov.co) | the publisher |
| Airports | [OurAirports](https://ourairports.com/) | the airport page on their site |

We keep your report open until the fix arrives here with a data refresh. When the source takes
long and the error is clear, we can correct it in our builder, with a comment that says what
was changed and why.

Things that are **ours** and that we fix directly: Spanish names (`name_es`, regions,
subregions, state types), the way files are split, the scripts, the documentation and the
cleanup of Colombian names in `/postal-codes-detail`.

## Suggest new data

Use the [data request form](https://github.com/srestre/world-countries-cities-db/issues/new?template=data-request.yml).
A dataset can only be added if its license allows redistribution (public domain, CC0, CC BY,
CC BY-SA, ODbL or similar). Please link the license. Data that somebody copied from a
commercial product cannot be accepted, however useful: for example the full United Kingdom
postcode list is left out on purpose because it contains Royal Mail data.

## Change the scripts or the structure

Requirements: Node.js 20 or newer. There are no packages to install. Python 3.8 or newer only
for the Colombian and airport scripts.

```bash
npm test                 # unit tests of the helpers
npm run validate:all     # the three validators over the files in the repo
npm run check:stability  # nothing published was deleted or renamed
```

Rules that keep the sites using this data working:

- **Do not hand-edit generated files.** Change the builder in `/scripts` and run it. A manual
  edit is lost in the next refresh.
- **Never delete or rename a published file, and never remove or rename a field.** People load
  these paths from the CDN. If a file must stop being updated, leave it in place and list it
  as deprecated in `CHANGELOG.md`. `npm run check:stability` checks it.
- **New data goes in new files or new folders.** Do not change the shape of an existing file.
- **Do not invent data.** Every value must come from a source that can be cited. If a builder
  cleans a value (capitals, accents), the rule goes in a comment next to it.
- **Keep the Node scripts without dependencies.**
- **Every script starts with a comment** that says what it is for and how to run it. Comments
  explain why, not what.
- **Add a line to `CHANGELOG.md`** under the next version for anything a user would notice.

Pull requests: one topic per request, with a description of what changes and why. A commit
message has a short imperative title ("Add ...", "Fix ...") and a body that explains the
reason.

## Licenses of what you contribute

By contributing you agree that code is published under the MIT license and data under the
license of the dataset it belongs to (ODbL for countries, states and cities; CC BY 4.0 for
postal codes; CC BY-SA 4.0 for the Colombian 4-72 data). See the README for the full list.

---

## Contribuir (en español)

Gracias por ayudar. Este conjunto de datos lo usan sitios de muchos países: un nombre
corregido le llega a mucha gente.

### Reportar un dato malo (el aporte más útil)

No hace falta saber git ni ejecutar nada.

1. Abra un [reporte de error en los datos](https://github.com/srestre/world-countries-cities-db/issues/new?template=data-error.yml).
2. Diga **qué archivo** y **qué valor** está mal (basta un enlace o la línea pegada).
3. Diga **cuál es el valor correcto** y **dónde se puede comprobar**: un sitio oficial, una
   lista del gobierno, el operador postal. Sin una fuente no podemos saber cuál de los dos
   valores es el correcto.

Qué pasa después: confirmamos el error y buscamos de dónde viene. Casi todos los datos se
generan a partir de otros proyectos abiertos (la tabla de arriba dice cuál), así que el arreglo
duradero se hace en la fuente. Dejamos su reporte abierto hasta que la corrección llegue aquí
con una actualización de datos. Si la fuente se demora y el error es claro, lo corregimos en
nuestro generador, con un comentario que dice qué se cambió y por qué.

Lo que sí es **nuestro** y arreglamos directamente: los nombres en español (`name_es`,
regiones, subregiones, tipos de estado), la forma de dividir los archivos, los scripts, la
documentación y la limpieza de nombres de Colombia en `/postal-codes-detail`.

### Proponer datos nuevos

Use el [formulario de solicitud de datos](https://github.com/srestre/world-countries-cities-db/issues/new?template=data-request.yml).
Solo se puede agregar un conjunto de datos si su licencia permite redistribuirlo (dominio
público, CC0, CC BY, CC BY-SA, ODbL o similar). Por favor enlace la licencia.

### Cambiar los scripts o la estructura

Requisitos: Node.js 20 o superior, sin paquetes que instalar. Python 3.8 o superior solo para
los scripts de Colombia y de aeropuertos. Antes de enviar un cambio:

```bash
npm test                 # pruebas unitarias
npm run validate:all     # los tres validadores
npm run check:stability  # no se borró ni se renombró nada publicado
```

Reglas que mantienen funcionando los sitios que usan estos datos:

- **No edite a mano los archivos generados.** Cambie el generador en `/scripts` y ejecútelo.
- **Nunca borre ni renombre un archivo publicado, ni quite o renombre un campo.** Si un archivo
  deja de actualizarse, se queda en su lugar y se anota como obsoleto en `CHANGELOG.md`.
- **Los datos nuevos van en archivos o carpetas nuevas.** No cambie la forma de un archivo que
  ya existe.
- **No invente datos.** Cada valor viene de una fuente que se puede citar.
- **Los scripts de Node no llevan dependencias.**
- **Agregue una línea en `CHANGELOG.md`** por cada cambio que un usuario pueda notar.

Al contribuir acepta que el código se publica bajo licencia MIT y los datos bajo la licencia
del conjunto al que pertenecen (ver el README).
