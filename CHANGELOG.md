# Changelog

All notable changes to this dataset are recorded here, newest first.

Version numbers say what can break for you:

- **Major** (`2.0.0`): a published file is removed or renamed, or a field is removed, renamed
  or changes meaning. Nothing of that happens in any other release.
- **Minor** (`1.1.0`): new datasets, files or fields, or the data refreshed from the sources.
- **Patch** (`1.1.1`): corrections to data or documentation.

Data values change in minor and patch releases (that is what a refresh is). If you need the
values frozen, pin an exact tag or a commit hash in the CDN URL. See the stability promise in
the [README](README.md#stability-promise).

## 1.1.1 - 2026-12-23

Documentation only. No data file changed, so there is nothing to update on your side.

### Added

- **Citation metadata.** `CITATION.cff` gives the repo its "Cite this repository" button on
  GitHub, and `.zenodo.json` is the description Zenodo reads when it archives a release. See
  "How to cite" in the README.
- **"Where this is going"** in the README: what the repo aims to be, what it is not yet, and
  three ways to help.
- A pull request template, in English and Spanish.

### Changed

- The working files of the repo (`CLAUDE.md`, `BACKLOG.md`, `HISTORIAL.md`) are now in
  English, like the rest of it.

## 1.1.0 - 2026-12-23

First release since June. It gathers everything added to `main` after 1.0.0 and refreshes
every dataset from its source. Nothing published was deleted or renamed, so `@1`, `@main` and
any pinned commit keep working.

### Added

- **`/postal-lookup`**: the postal codes of `/postal-codes` cut by the first characters of the
  code, to resolve one code without downloading a whole country. 13,619 files, none above
  300 KB (country files reach 14 MB). `postal-lookup/index.json` gives the prefix length of
  each country. See "Postal code lookup" in the README.
- **`/postal-codes-detail/CO.json` and `CO.csv`**: the 3,681 Colombian postal codes with their
  neighborhoods, veredas, boundaries, urban or rural type and DANE codes, from the official
  4-72 open data (CC BY-SA 4.0). Names with accents; partial lists are flagged.
- **`postal-codes/files.json`**: the current files of every country. Read it instead of
  guessing the region file names of the countries that are split.
- **`metadata/data-info.json`**: source, license, date and totals of every dataset, written
  by the builders.
- **Postal codes for four more countries**: Armenia (AM), Mongolia (MN), Paraguay (PY) and
  Vietnam (VN).
- **Indonesia by province**: `postal-codes/ID/<province>.json` and `.csv`, now that the source
  carries the province of each code.
- **A city for 22 territories that had none** in `/flat-cities` (Gibraltar, Macau, Vatican
  City, Anguilla...): the capital given by the source, so a dropdown is not empty.
- `CONTRIBUTING.md`, a code of conduct and issue forms to report wrong data, in English and
  Spanish.
- `scripts/check-stability.js`, which fails if a published file is deleted or renamed.

On `main` since June 2026 and released here for the first time:

- **`/postal-codes`** (2026-06-22): worldwide postal codes from GeoNames, CC BY 4.0.
- **Colombian coordinates and `/postal-zones/co`** (2026-06-24): the centroid and the outline
  of each Colombian postal code, from the 4-72 shapefile, CC BY-SA 4.0.
- **`/airports`** (2026-06-26): airports of the world from OurAirports, public domain.

### Changed

- **Countries, states and cities refreshed** from the sources: 250 countries, 5,327 states
  (was 5,308) and 172,352 cities (was 156,025).
  - More real places: United States (+3,028), Nigeria (+600), Taiwan (+327), Mexico, Italy,
    Poland, Brazil, India, Venezuela.
  - Fewer entries where the source removed administrative units that were listed as cities:
    Romania ("Comuna ..."), Thailand ("Amphoe ..."), Hungary ("... Járás"), Slovakia
    ("Okres ..."), Japan ("-shi" doubles) and United States counties. Romanian names now use
    the correct comma-below letters (ș, ț). If your site stores a city name from these
    countries, check it still matches.
  - Wallis and Futuna: "Mata Utu" is now "Mata-Utu".
- **Postal codes refreshed** from GeoNames: 125 countries (was 121) and 3,199,555 records
  (was 3,190,093). Small corrections in Poland, Austria, Sweden, Switzerland, Belgium,
  Australia and Bermuda. Colombia is unchanged.
- **Airports refreshed** from OurAirports: 9,764 (was 9,768).
- The LATAM set was rebuilt and is identical.

### Deprecated

- `postal-codes/ID/unknown-1.json`, `unknown-1.csv`, `unknown-2.json` and `unknown-2.csv`.
  They hold the Indonesian codes as of June 2026, from when the source had no provinces. They
  stay in place so their URLs keep answering, but they are no longer updated and are not in
  `postal-codes/files.json`. Use the province files, or `/postal-lookup/ID`. They will be
  removed in 2.0.0.

### Removed

- Two internal planning documents under `docs/superpowers`. They were not data and nothing
  loaded them.

## 1.0.0 - 2026-06-05

First release.

- Countries, states and cities of the world in JSON, CSV, SQL and YAML, split by country,
  region, subregion and curated bundle, with names in English and Spanish.
- `/flat-cities` for dropdowns, `/large-countries` per state for eight large countries and
  `/metadata` for country lists.
- `/latam`: a richer country and city set for 20 Latin American countries.
