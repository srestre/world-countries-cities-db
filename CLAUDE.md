# CLAUDE.md - world-countries-cities-db

Repo **público** de datos abiertos: países, estados, ciudades, códigos postales y aeropuertos,
servidos por jsDelivr. Lo que se sube aquí lo ve todo el mundo: nunca van secretos, datos de
clientes, datos personales ni notas internas. Un push a `main` es una publicación: los sitios
que cargan `@main` reciben el cambio en unas horas.

## Reglas que rompen sitios ajenos si se incumplen

- **No se borra ni se renombra ningún archivo publicado, ni se quita o renombra un campo.**
  Hay sitios que piden estas rutas al CDN desde `@main`, desde `@1` y desde commits fijos. Un
  archivo que la fuente deja de producir se queda congelado y se anota como obsoleto en
  `CHANGELOG.md`. Lo comprueba `npm run check:stability`.
- **Los datos nuevos van en archivos o carpetas nuevas.** No se cambia la forma de un archivo
  que ya existe.
- **No se editan a mano los archivos generados**: se cambia el generador en `scripts/` y se
  ejecuta. **No se inventan datos**: todo valor viene de una fuente que se puede citar.
- **Antes de aceptar datos regenerados se comparan con los publicados**, país por país. El
  procedimiento está en `docs/refreshing-the-data.md`.

## Comandos

```bash
npm test                 # pruebas de los helpers (node --test, sin dependencias)
npm run validate:all     # formatos, índices y cada código postal presente en /postal-lookup
npm run check:stability  # nada publicado se borró ni se renombró desde la última versión
npm run build:all        # regenera ciudades, LATAM, códigos postales y archivos livianos
```

Los tres primeros pasan en verde antes de cada push. Node 20 o superior, cero dependencias.
Python solo para Colombia y aeropuertos.

## Trampas

- `POSTAL_ONLY=CO npm run build:postal` reescribe `postal-codes/index.json` y `files.json` solo
  con esos países. Sirve para probar; después se corre el generador completo o se descartan
  esos dos archivos.
- `postal-lookup/index.json` guarda el largo de prefijo de cada país y el generador lo lee
  para no cambiarlo. Si se borra, el generador vuelve a elegir y puede renombrar todos los
  archivos de un país.
- La tabla de Colombia (`scripts/build-postal-detail-co.py`) se detiene si la lista oficial de
  4-72 y `postal-codes/CO.csv` no tienen los mismos códigos. No se fuerza: primero se
  regeneran las zonas desde el shapefile.
- Las coordenadas de Colombia en `/postal-codes` salen de `data/co-postal-zones-4-72.json`
  (centroides del shapefile de 4-72), no de GeoNames.
- `Shapefile_Codigo_Postal.zip` (68 MB) es la fuente cruda de las zonas: se descarga a mano, se
  queda en local y está en `.gitignore`. El validador avisa de su tamaño; es normal.
- `postal-codes/ID/unknown-*` son archivos congelados (datos de junio de 2026). No se borran
  hasta la versión 2.0.0.
- Los nombres de los archivos de `/postal-lookup` solo llevan A-Z y 0-9. El generador falla si
  un prefijo coincide con un nombre reservado de Windows (CON, AUX, NUL...).
- Sin GitHub Actions: las pruebas corren en la máquina antes del push.

## Versiones

Semver sobre la promesa de estabilidad (README y cabecera de `CHANGELOG.md`): mayor si se
quita algo, menor si se agregan datos o se actualizan, parche si se corrige. La etiqueta
`vX.Y.Z` se crea después de publicar y comprobar, y una etiqueta publicada no se mueve.

## Licencias

Cada carpeta tiene la licencia de su fuente (ver README): ODbL para ciudades, CC BY 4.0 para
códigos postales de GeoNames, CC BY-SA 4.0 para lo de 4-72, dominio público para aeropuertos y
MIT para el código. Una fuente nueva solo entra si su licencia permite redistribuir.

## Dónde se anota cada cosa

- Lo que nota un usuario: `CHANGELOG.md` (en inglés).
- Lo hecho, con fecha, commit y cómo revertir: `HISTORIAL.md`.
- Lo pendiente: `BACKLOG.md`.
