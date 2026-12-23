# BACKLOG - world-countries-cities-db

Lo que falta. Lo que se cierra pasa a `HISTORIAL.md` en el mismo commit.

## Próximo

- **Actualizar los datos entre marzo y junio de 2027.** Procedimiento en
  `docs/refreshing-the-data.md`. Publicar como 1.2.0.
- **Atender los reportes de datos** que lleguen por el formulario: confirmar, ubicar la fuente
  y llevar el error allá.

## Mejoras de datos

- **Tildes en los nombres de Colombia de `/postal-codes/CO`.** GeoNames trae "Medellin" e
  "Ibague"; solo 18 de 1.051 lugares llevan tilde. La tabla de `/postal-codes-detail` ya las
  tiene. Corregirlas en `/postal-codes/CO` cambia valores que hay sitios guardando: evaluar
  hacerlo en un campo nuevo (`place_es`) en vez de tocar `place`.
- **396 filas duplicadas exactas en la fuente de códigos postales** (Japón 380, India 12 y una
  en Australia, Bielorrusia, Francia y Suiza; conteo del 2026-12-23). Vienen así de GeoNames;
  reportarlas allá. No se quitan aquí para no apartarse de la fuente sin decirlo.
- **Cinco territorios siguen sin ninguna ciudad** (AQ, BV, HM, TK, UM): la fuente no les da
  ciudades ni capital. Solo se llenan si aparece una fuente abierta que se pueda citar.
- **Detalle postal de otros países** con fuente oficial abierta, en `/postal-codes-detail`,
  igual que Colombia.

## Mejoras de uso

- **Paquete en npm** para quien prefiera instalar en vez de usar el CDN. El repo pesa 2 GB: el
  paquete tendría que llevar solo los datos de ciudades.
- **Copia citable con DOI** (Zenodo) de cada versión, para quien use los datos en
  investigación.
- **Ejemplos listos para copiar**: select encadenado país, estado y ciudad, y autocompletar
  ciudad a partir del código postal con `/postal-lookup`.

## Para la versión 2.0.0 (cuando haya que romper algo)

- Borrar `postal-codes/ID/unknown-1.*` y `unknown-2.*` (congelados desde 1.1.0).
- Revisar el largo de prefijo de `/postal-lookup` si algún archivo creció demasiado.
