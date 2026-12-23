# HISTORIAL - world-countries-cities-db

Lo que se hizo, con fecha, commit y cómo revertirlo. Lo más reciente va primero. Lo que nota
quien usa los datos está, en inglés, en `CHANGELOG.md`; el detalle de cada cambio está en el
mensaje de su commit.

## 2026-12-23 - A dónde va el repo, y descripción y temas en GitHub

Quién: srestre. Motivo: el repo ya trae códigos postales y aeropuertos, pero su ficha en GitHub
solo hablaba de países y ciudades, y en ninguna parte decía para qué existe ni cómo ayudar.

| Qué | Antes | Después | Cómo revertir |
|-----|-------|---------|---------------|
| Descripción del repo en GitHub | "World countries, states & cities database (JSON, CSV, SQL, YAML), split by country/region/subregion/bundle for granular CDN calls. Bilingual EN/ES names + ready-to-use LATAM country-city dataset. Data from dr5hn & Yerikmiller (ODbL)." | Menciona también los códigos postales de 125 países, los archivos livianos, los aeropuertos y las cuatro fuentes | `gh repo edit --description` con el texto de antes |
| Temas del repo | Tenía `odbl`, `yaml`, `sql` y `countries-database` | En su lugar: `postal-codes`, `zip-codes`, `codigos-postales` y `airports` (GitHub admite 20 temas y ya había 20) | `gh repo edit --add-topic` y `--remove-topic` |
| README: sección "Where this is going" | No existía | Dice la meta (un lugar abierto y bien organizado para los datos geográficos básicos), reconoce que todavía no lo es y que depende de sus fuentes, y pide tres ayudas concretas | `git revert` del commit |
| README: insignia del CDN | Fija, decía solo "jsDelivr" | Muestra las peticiones del último mes y se actualiza sola | `git revert` del commit |

Decisión: la meta se dice como propósito y como invitación, no como logro. El repo deriva de
dr5hn, GeoNames, 4-72 y OurAirports y lo mantiene muy poca gente; presentarlo como "el repo
mundial" habría sido falso y descortés con esas fuentes.

## 2026-12-23 - Versión 1.1.0: datos frescos, archivos livianos y reglas de estabilidad

Quién: srestre. Primera versión desde junio de 2026 (la 1.0.0 es anterior a los códigos
postales). Motivo: el repo se usa mucho más de lo que se mantenía. En el último mes jsDelivr
sirvió 3,6 millones de peticiones y 2.847 GB, y había sitios descargando países enteros de
8 MB para resolver un solo código postal.

| Qué | Antes | Después | Commit |
|-----|-------|---------|--------|
| Documentos internos de planeación (`docs/superpowers`) | En el repo público | Quitados | `94b9761` |
| Fecha de los datos | Solo se deducía del historial | `metadata/data-info.json`, escrita por cada generador | `35de484` |
| Lista de archivos vigentes por país en códigos postales | No existía | `postal-codes/files.json` | `35de484` |
| Territorios sin ninguna ciudad en `/flat-cities` | 27 | 5 (22 toman la capital que da la fuente) | `35de484`, `2802f29` |
| Países, estados y ciudades | 250 / 5.308 / 156.025 (junio) | 250 / 5.327 / 172.352 | `2802f29` |
| Códigos postales | 121 países, 3.190.093 registros | 125 países, 3.199.555 registros | `2db4eec` |
| Aeropuertos | 9.768 | 9.764 | `2db4eec` |
| Buscar un código postal | Descargar el país (hasta 14 MB) | `/postal-lookup`: 13.619 archivos de máximo 300 KB | `623c2c7` |
| Tabla detallada de Colombia (barrios, veredas, límites, DANE) | Solo en el sitio codigospostales.co | `/postal-codes-detail/CO.json` y `CO.csv`, con su generador | `8c537a8` |
| Control contra borrar o renombrar archivos publicados | No existía | `npm run check:stability` | `667fa73` |
| Registro de cambios, guía para contribuir, código de conducta, formularios de reporte, guía de actualización y archivos base del repo | No existían | `CHANGELOG.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `.github/ISSUE_TEMPLATE/`, `.github/pull_request_template.md`, `docs/refreshing-the-data.md`, `CLAUDE.md`, `BACKLOG.md`, `HISTORIAL.md` | `548bdc0`, `5de65bf`, `42e30ad` y el de la plantilla de pull request |

Comprobaciones antes de publicar:

- Comparación país por país de los datos nuevos contra los publicados. Las ciudades que
  desaparecen son limpieza de la fuente (unidades administrativas que figuraban como ciudades
  en Rumania, Tailandia, Hungría, Eslovaquia, Japón y Estados Unidos, y nombres rumanos
  reescritos con las letras correctas); las capitales y ciudades principales revisadas siguen
  presentes.
- Ningún archivo publicado se borró ni se renombró, ni contra la etiqueta `v1.0.0` ni contra
  el commit `ab77d11`, que es el que más sitios tienen fijado en el CDN.
- Los 3.199.555 registros de `/postal-codes` están, una sola vez y con los mismos valores, en
  los archivos de `/postal-lookup` (`npm run validate:lookup`).
- La tabla de Colombia generada aquí coincide fila por fila con la que publica
  codigospostales.co (3.681 códigos, 0 diferencias).
- `postal-codes/CO.json` y `CO.csv` no cambiaron ni un byte.
- 30 pruebas unitarias y los tres validadores en verde.

Decisiones que conviene recordar:

- **Indonesia.** La fuente ahora trae la provincia de cada código y el país pasa a un archivo
  por provincia. Los cuatro archivos anteriores (`postal-codes/ID/unknown-1` y `unknown-2`, en
  JSON y CSV) se dejaron congelados con los datos de junio para no romper a quien los cargue.
  Se borran en la versión 2.0.0.
- **Número de versión.** 1.1.0 y no 2.0.0: desde la 1.0.0 solo se agregaron archivos y se
  actualizaron valores; no se quitó ni se renombró nada.
- **Formato de `/postal-lookup`.** Filas como arreglos con una cabecera `fields`, no objetos:
  en objetos la carpeta pesaba 761 MB; así pesa 342 MB. El tope de 300 KB por archivo se eligió
  midiendo: con 200 KB salían 23.700 archivos y con 400 KB solo se ahorraba un tercio.

Cambios fuera del código (en GitHub): se crearon la etiqueta de issues `data error` y la
versión `v1.1.0` (sobre el commit `42e30ad`) con el registro de cambios como notas.

Comprobado después de publicar: los archivos nuevos responden desde el CDN en `@1.1.0`, `@1` y
`@main`; `@1.0.0` y `@ab77d11` siguen sirviendo los datos de junio; los dos formularios de
reporte abren bien en GitHub; el perfil de comunidad del repo pasó de 42 % a 71 %.

Cómo revertir:

- Un cambio puntual: `git revert <commit>` del commit de la tabla. No se reescribe el
  historial.
- Los datos frescos: `git revert 2802f29 2db4eec` devuelve ciudades, códigos postales y
  aeropuertos a junio. Después hay que regenerar `/postal-lookup` (`npm run build:lookup`),
  porque se deriva de `/postal-codes`.
- La versión: una etiqueta publicada no se mueve ni se borra (el CDN la guarda para siempre).
  Si la 1.1.0 saliera mal, se corrige y se publica la 1.1.1.
- Quien necesite los datos anteriores los tiene en `@1.0.0` o en `@ab77d11`.

## 2026-12-23 - Aviso de licencia de la fuente LATAM y enlace al sitio

Quién: srestre.

- `879b496`: se agregó `LICENSE-LATAM-SOURCE` con el aviso MIT de Yerikmiller y se corrigió el
  texto de README, `LICENSE` y `LICENSE-DATA-POSTAL`: esa fuente es MIT y `/latam` se
  distribuye aquí bajo ODbL porque deriva de dr5hn. Antes el README decía que era ODbL.
  Revertir: `git revert 879b496`.
- `ba84476`: sección "See it in use" del README con el enlace a codigospostales.co, el sitio
  hecho sobre estos datos. Revertir: `git revert ba84476`.
- En GitHub: se activaron el escaneo de secretos y la protección de push, y una regla que
  impide borrar `main` o forzar un push sobre ella. Revertir: en la configuración del repo
  (Settings, Code security y Rules).

## Antes de diciembre de 2026

Sin este archivo. El historial está en `git log`; lo principal:

- 2026-06-26, `ab77d11`: aeropuertos de OurAirports.
- 2026-06-24, `3d1335f` y `080b165`: zonas y centroides de los códigos postales de Colombia
  (4-72).
- 2026-06-22: códigos postales del mundo desde GeoNames.
- 2026-06-05, `v1.0.0`: primera versión, con países, estados, ciudades y el conjunto LATAM.
