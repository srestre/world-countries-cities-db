<div align="center">

# World Countries, States & Cities Database

Granular, **bilingual (EN/ES)** dataset of **countries, states and cities** in
**JSON, CSV, SQL and YAML**, split by country, region, subregion and bundle for
lightweight CDN calls. A lightweight open-data alternative to heavier sources like
GeoNames for country / state / city lookups and lists.

[![License](https://img.shields.io/badge/license-MIT_%2B_ODbL-blue?style=for-the-badge)](#license)
[![Stars](https://img.shields.io/github/stars/srestre/world-countries-cities-db?style=for-the-badge)](https://github.com/srestre/world-countries-cities-db/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/srestre/world-countries-cities-db?style=for-the-badge)](https://github.com/srestre/world-countries-cities-db/commits/main)
[![CDN requests per month](https://img.shields.io/jsdelivr/gh/hm/srestre/world-countries-cities-db?style=for-the-badge&label=CDN%20requests&color=e84d3d)](https://www.jsdelivr.com/package/gh/srestre/world-countries-cities-db)
[![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25588603-blue?style=for-the-badge)](https://doi.org/10.5281/zenodo.25588603)

![Countries](https://img.shields.io/badge/countries-250-brightgreen?style=for-the-badge)
![States](https://img.shields.io/badge/states-5%2C327-brightgreen?style=for-the-badge)
![Cities](https://img.shields.io/badge/cities-172%2C352-brightgreen?style=for-the-badge)
![Formats](https://img.shields.io/badge/formats-JSON_CSV_SQL_YAML-orange?style=for-the-badge)
![Postal codes](https://img.shields.io/badge/postal_codes-3%2C199%2C555-brightgreen?style=for-the-badge)
![Labels](https://img.shields.io/badge/labels-EN_%2F_ES-blueviolet?style=for-the-badge)
![Data updated](https://img.shields.io/badge/data_updated-2026--12--23-informational?style=for-the-badge)

| Regions | Subregions | Countries | States | Cities | Formats |
|:-:|:-:|:-:|:-:|:-:|:-:|
| 6 | 22 | 250 | 5,327 | 172,352 | 4 |

</div>

**Data refreshed on 2026-12-23** from every source (dates and totals per dataset in
[`metadata/data-info.json`](metadata/data-info.json)). Latest release: **v1.1.1**, see the
[changelog](CHANGELOG.md). Found something wrong? [Report it](#contributing): it takes a minute.

## See it in use

[codigospostales.co](https://codigospostales.co) is a postal code finder built on this dataset. For
Colombia it also offers a free [postal code table](https://codigospostales.co/co/tabla-codigos-postales)
to download as CSV or Excel, with the municipality, its DANE code and the neighborhoods of each code.

## Where this is going

Which countries exist, what their states and cities are called, which postal code belongs to
which place: all of it is public knowledge. Yet every project still gathers it again from a
different source, in a different format and under a different license, and cleans it once more.

The aim of this repo is simple to say: **one open, well-organized place for the basic
geographic data of the world**. Already split into small files, documented, dated and clearly
licensed, so that anyone can load just the piece they need and count on the path staying where
it is (see the [stability promise](#stability-promise)).

It is not there yet, and it does not replace its sources. It stands on the work of dr5hn,
GeoNames, 4-72 and OurAirports, credits them, and points the errors reported here back to
them. It is also a small project, and it only gets better when people who know a place help:

- **Tell us what is wrong** in the country you know.
  [A report](https://github.com/srestre/world-countries-cities-db/issues/new?template=data-error.yml)
  takes a minute, in English or in Spanish.
- **Point us to open official data.** Colombia has the neighborhoods and boundaries of every
  postal code here because its postal operator publishes them under an open license. If your
  country does too, [tell us where](https://github.com/srestre/world-countries-cities-db/issues/new?template=data-request.yml).
- **Tell us how you use it.** Knowing which files real sites depend on decides what we take
  most care of.

## Bilingual data (English + Spanish)

Display labels are provided in both languages so a frontend can render either one:

| Field | English | Spanish |
|-------|---------|---------|
| Country name | `name` | `name_es` |
| Region name | `region` | `region_es` |
| Subregion name | `subregion` | `subregion_es` |
| State/division type | `type` | `type_es` |
| Bundle name | `name` | `name_es` |

Plus `native` (the local name) for countries and states. **City names are proper nouns
and have a single form** (the same in both languages). Structure, slugs, JSON keys and code
stay in English; only the human-facing labels are bilingual.

## Why it exists (the problem)

The full combined world file is **47MB**: impossible to load in a frontend or to request
whole every time. Here it is split into **~2250 files** across several granularity levels,
so each call fetches only its slice.

## Call levels (the point)

Every level is an independent file. Pick the smallest one that answers your need:

| You want... | Request this file |
|-------------|-------------------|
| One country (full hierarchy) | `/countries/CO.json`, `/countries/US.json` |
| One country's flat city list (for a dropdown) | `/flat-cities/CO.json` |
| A whole region | `/regions/europe.json`, `/regions/americas.json` |
| A subregion | `/subregions/south-america.json`, `/subregions/caribbean.json` |
| A curated business group | `/bundles/latam.json`, `/bundles/north-america.json` |
| One state of a large country | `/large-countries/US/states/california.json` |
| Metadata for every country | `/metadata/countries.json` |
| A richer, ready-to-use LATAM country/city set | `/latam/countries.json`, `/latam/cities/colombia.json` |
| One postal code, without downloading the country | `/postal-lookup/index.json`, then `/postal-lookup/DE/10.json` |
| Every postal code of a country | `/postal-codes/CO.json` |
| Colombian postal codes with neighborhoods and boundaries | `/postal-codes-detail/CO.json` |
| The outline of a Colombian postal code, for a map | `/postal-zones/co/05/050022.geojson` |
| Airports of the world | `/airports/airports.json` |
| How fresh each dataset is | `/metadata/data-info.json` |

## Structure

```
/metadata/
    countries.json|.csv|.yml   250 countries with metadata (bilingual names, ISO2/3, region/subregion, currency, flag, population...)
    index.json                 { iso2: { name, name_es, iso3, region, region_es, subregion, subregion_es } }
    regions.json               tree region -> subregion -> [iso2] + bilingual indexes with counts
    bundles.json               { slug: { name, name_es, countries: [iso2] } }
    data-info.json             { dataset: { source, license, updated, totals } }: how fresh each dataset is
/countries/<ISO2>.{json,csv,sql,yml}            hierarchical: country -> states -> cities (multi-format, bilingual)
/regions/<slug>.{json,csv,sql,yml}              every country in a region (multi-format)
/subregions/<slug>.{json,csv,sql,yml}           every country in a subregion (multi-format)
/bundles/<slug>.{json,csv,sql,yml}              curated groups (multi-format)
/flat-cities/<ISO2>.{json,csv}                  flat array of city names per country (dedup + locale sort)
/large-countries/<ISO2>/states/<slug>.{json,csv}   per-state drill-down (US, BR, MX, IN, CA, AU, RU, CN)
/latam/                                         richer, ready-to-use LATAM set for dropdowns (slug-keyed, bilingual, Colombia first)
    countries.json                              20 countries: { slug, name_en, name_es, iso2, iso3 }
    index.json                                  { slug: { name_en, name_es, iso2, iso3 } }
    cities/<slug>.json                          flat city array per country
    latam-cities.json                           consolidated { slug: [cities...] }
/postal-codes/                                  postal codes of 125 countries, one file per country (see below)
/postal-lookup/                                 the same postal codes in small files, to resolve one code (see below)
/postal-codes-detail/CO.{json,csv}              Colombian postal codes with neighborhoods, veredas and boundaries
/postal-zones/co/<DD>/<code>.geojson            outline of each Colombian postal code
/airports/airports.{json,csv}                   airports of the world
/scripts/                                       builders, validators and their helpers (see "Scripts")
/test/                                          unit tests of the helpers (npm test)
/package.json                                   npm scripts: build:*, validate:*, check:stability, test
```

## Formats per level

Every level is listed below with the formats it ships. JSON is always present; the richer
levels also ship CSV, SQL and YAML.

| Level | Path | JSON | CSV | SQL | YAML |
|-------|------|:----:|:---:|:---:|:----:|
| Countries | `/countries/<ISO2>` | yes | yes | yes | yes |
| Regions | `/regions/<slug>` | yes | yes | yes | yes |
| Subregions | `/subregions/<slug>` | yes | yes | yes | yes |
| Bundles | `/bundles/<slug>` | yes | yes | yes | yes |
| Metadata | `/metadata/*` | yes | yes | yes | yes |
| Flat cities | `/flat-cities/<ISO2>` | yes | yes | - | - |
| Large countries (per state) | `/large-countries/<ISO2>/states/<slug>` | yes | yes | - | - |
| LATAM set | `/latam/*` | yes | - | - | - |

## Data schema reference

**JSON (hierarchical, e.g. `/countries/CO.json`)** is an array of country objects:

```
country: name, name_es, native, iso2, iso3, numeric_code, phonecode, capital,
         currency, currency_name, currency_symbol, tld, region, region_es,
         subregion, subregion_es, latitude, longitude, emoji, states[]
  state: name, native, code, iso3166_2, type, type_es, latitude, longitude, cities[]
   city: name, latitude, longitude
```

**CSV (hierarchical)** is one row per city, header:

```
country_iso2, country_name, country_name_es, region, region_es, subregion, subregion_es,
state_code, state_name, state_type, state_type_es, city_name, latitude, longitude
```

**SQL** creates `countries`, `states`, `cities` (with the source `id`s for joins) and
inserts the scoped rows. Bilingual columns included:

```
countries(id, name, name_es, iso2, iso3, region, region_es, subregion, subregion_es,
          capital, currency, latitude, longitude, emoji)
states(id, name, native, country_id, country_code, state_code, type, type_es,
       latitude, longitude)
cities(id, name, state_id, country_id, latitude, longitude)
```

**YAML** mirrors the JSON hierarchy. **`/flat-cities`** is a plain array of city-name
strings (JSON) or a single `city` column (CSV). JSON is compact, UTF-8, non-ASCII unescaped.

## jsDelivr URLs

Every file is served over the jsDelivr CDN.

> Note: jsDelivr's website file browser and Statistics page do not list this repo because it
> is larger than jsDelivr's 50MB package-explorer limit. This does not affect delivery:
> individual files load normally over `cdn.jsdelivr.net/gh/...`. To browse all files, use the
> GitHub repository.

Pattern:

```
https://cdn.jsdelivr.net/gh/srestre/world-countries-cities-db@main/<path>
```

Examples across the different levels:

```
.../countries/CO.json
.../flat-cities/MX.json
.../regions/europe.json
.../subregions/south-america.json
.../bundles/latam.json
.../large-countries/US/states/california.json
.../latam/countries.json
```

For production, pin to a commit: replace `@main` with `@<commit-hash>`.

### Versioning and caching

- `@main` serves the latest commit, but jsDelivr caches it (about 12h on the CDN, up to
  7 days in the browser), so a push is not reflected instantly. Force a refresh with
  `https://purge.jsdelivr.net/gh/srestre/world-countries-cities-db@main/<path>`.
- `@<commit-hash>` and exact tags like `@1.1.0` are immutable and cached permanently. Pin a
  commit or a tag in production: your site then changes only when you decide.
- `@1` follows the newest `1.x` release: you get refreshed data and new files, never a
  removed one (see the promise below).
- Files are served with `Access-Control-Allow-Origin: *`, so you can `fetch` them directly
  from any browser or site.

### Stability promise

Sites load these files straight from the CDN, so a path that disappears breaks somebody's
page. Within a major version (`1.x`):

- **No published file is deleted or renamed.** When the source makes a file obsolete (a
  region renamed upstream), the old file stays where it was, frozen, and the
  [changelog](CHANGELOG.md) lists it as deprecated.
- **No field is removed or renamed**, and no field changes meaning. New fields and new
  files can appear.
- **The values do change**: the data is refreshed from the sources every few months, and a
  refresh adds, corrects and sometimes drops records (a city the source removed, a postal
  code that was retired). Pin a tag or a commit if you need frozen values.

Version numbers follow that promise: a **major** version is the only place where a file or
a field can go away; a **minor** version adds datasets, files or fields, or refreshes the
data; a **patch** fixes data or documentation. `npm run check:stability` enforces the first
point against the last release before anything is published.

## Regions

| Region | slug | name_es | Countries | Cities |
|--------|------|---------|----------:|-------:|
| Asia | asia | Asia | 50 | 25344 |
| Europe | europe | Europa | 53 | 75598 |
| Africa | africa | África | 60 | 4724 |
| Oceania | oceania | Oceanía | 27 | 4740 |
| Americas | americas | América | 57 | 45619 |
| Polar | polar | Regiones polares | 1 | 0 |

## American subregions

| Subregion | slug | name_es | Countries |
|-----------|------|---------|----------:|
| Caribbean | caribbean | Caribe | 28 |
| South America | south-america | Sudamérica | 15 |
| Central America | central-america | Centroamérica | 7 |
| Northern America | northern-america | Norteamérica | 7 |

> Taxonomy note: the upstream source places **Mexico in "Northern America"**, not Central
> America. That is why the curated **bundles** exist (LATAM is not a region/subregion in the
> source).

## Curated bundles

Bundle files carry `name` and `name_es`.

| Bundle slug | name | name_es | Countries | ISO2 |
|-------------|------|---------|----------:|------|
| latam | Latin America | América Latina | 20 | CO, AR, BO, BR, CL, CR, CU, EC, SV, GT, HN, MX, NI, PA, PY, PE, PR, DO, UY, VE |
| north-america | North America | Norteamérica | 3 | US, CA, MX |
| central-america | Central America | Centroamérica | 7 | BZ, CR, SV, GT, HN, NI, PA |
| south-america | South America | Sudamérica | 12 | AR, BO, BR, CL, CO, EC, GY, PY, PE, SR, UY, VE |
| caribbean | Caribbean | Caribe | 14 | CU, DO, PR, HT, JM, TT, BS, BB, DM, GD, KN, LC, VC, AG |

Edit the `BUNDLES` object in `scripts/build.js` to add or change groups.

## Totals

- **250** countries, **5327** states, **172352** cities (data of 2026-12-23).
- **~2250** files, ~228MB total. Largest single file is about 10MB (well within GitHub limits).
- These totals cover the country/state/city data only. Postal codes (see below) add their own
  `/postal-codes` and `/postal-lookup` trees.
- The date and the totals of every dataset are also in [`metadata/data-info.json`](metadata/data-info.json),
  written by the builders themselves.

## Postal codes (GeoNames, CC BY 4.0)

Worldwide postal codes live under `/postal-codes`, one file per country. **125 countries,
3,199,555 postal codes** (~1.3 GB across ~785 files; every file stays under 15 MB). To resolve
a single code use the light files of [`/postal-lookup`](#postal-code-lookup-light-files) instead.

- `postal-codes/<ISO2>.json` and `postal-codes/<ISO2>.csv` - all postal codes for one country.
- `postal-codes/<ISO2>/<admin1-slug>.{json,csv}` - for large countries (over 15MB, and always CA / NL) the data is split by first-level admin region.
- `postal-codes/bundles/<region>.json` - lightweight regional manifests (member countries, record counts and file paths). Bundles are indexes, not data concatenations.
- `postal-codes/index.json` - per-country coverage (record count, split flag).
- `postal-codes/files.json` - the current files of every country, `{ ISO2: [paths] }`. For a
  split country this is the list to read: do not guess the region file names, they follow the
  source. Split today: AE, CA, FR, ID, IN, JP, MX, NL, PE, PL, PT, SG.

Each record: `country_code`, `country_name`, `country_name_es`, `postal_code`, `place`, `admin1` (+ `admin1_code`), `admin2` (+ `admin2_code`), `admin3` (+ `admin3_code`), `latitude`, `longitude`, `accuracy`, `slug`.

Example (jsDelivr): `https://cdn.jsdelivr.net/gh/srestre/world-countries-cities-db@main/postal-codes/CO.json`

Source: GeoNames (https://www.geonames.org/), CC BY 4.0. Coverage is limited to the countries
GeoNames publishes; some are partial (AR, BR, CL, CN, IE, MT, GB) and CA / NL use the fuller
`*_full` dumps. The data is served as-is. See [`LICENSE-DATA-POSTAL`](LICENSE-DATA-POSTAL) for
attribution and the full coverage notes.

**Deprecated files:** GeoNames now gives Indonesia its provinces, so `postal-codes/ID/` holds
one file per province. The four files it had before (`ID/unknown-1` and `ID/unknown-2`, JSON
and CSV) are kept frozen with the June 2026 data so their URLs keep answering; they are not in
`files.json` and will go away in the next major version.

**Colombia coordinates:** every Colombian postal code's `latitude`/`longitude` is the real
per-zone centroid from the official 4-72 postal shapefile (not the GeoNames municipality
centroid), so the codes of a city no longer share one point. This adds a CC BY-SA 4.0
obligation - see the license section and [`LICENSE-DATA-POSTAL`](LICENSE-DATA-POSTAL).

## Postal code lookup (light files)

`/postal-lookup` holds the same records as `/postal-codes`, cut by the first characters of the
postal code: **13,619 files, none above 300 KB** (the country files reach 14 MB). Use it when
you need one code, for example to fill the city and the state of a form from the postal code.

- `postal-lookup/index.json` - `{ ISO2: { country_name, country_name_es, prefix_length, files, records } }`.
- `postal-lookup/<ISO2>/<PREFIX>.json` - every record whose code starts with `PREFIX`:
  `{ country_code, country_name, country_name_es, prefix, fields, rows }`.
- `postal-lookup/<ISO2>/_index.json` - the prefixes of the country with their record counts.

How to find the file: take the code, uppercase it, drop everything that is not a letter or a
digit, and keep the first `prefix_length` characters (it is 1 for most countries, 2 for
Germany, the United Kingdom or the United States, 3 for Mexico or Canada). A code shorter than
that uses the whole code. `rows` are arrays in the order given by `fields`, which is the record
of `/postal-codes` without the three country fields:

```javascript
const BASE = 'https://cdn.jsdelivr.net/gh/srestre/world-countries-cities-db@1/postal-lookup';
const clean = (code) => String(code).toUpperCase().replace(/[^A-Z0-9]/g, '');

async function lookupPostalCode(iso2, code) {
  const index = await (await fetch(`${BASE}/index.json`)).json(); // small: fetch once and keep it
  const country = index[iso2];
  if (!country) return []; // country not covered
  const wanted = clean(code);
  const res = await fetch(`${BASE}/${iso2}/${wanted.slice(0, country.prefix_length)}.json`);
  if (!res.ok) return []; // no code starts like that
  const { fields, rows } = await res.json();
  return rows
    .filter((row) => clean(row[0]) === wanted)
    .map((row) => Object.fromEntries(fields.map((field, i) => [field, row[i]])));
}

// await lookupPostalCode('DE', '10115')
// -> [{ postal_code: '10115', place: 'Berlin', admin1: 'Land Berlin', latitude: 52.5323, longitude: 13.3846, ... }]
```

A code can have several records (one per place it serves). The `prefix_length` of a country
never changes within a major version, and a prefix that loses all its codes keeps an empty
file, so a URL that worked keeps working. Same sources and licenses as `/postal-codes`.
`scripts/validate-postal-lookup.js` checks on every build that each record of `/postal-codes`
is in exactly one lookup file, with the same values.

## Postal code detail (Colombia, 4-72, CC BY-SA 4.0)

`/postal-codes-detail/CO.json` and `CO.csv` hold one row for each of the **3,681** Colombian
postal codes with what the official source says about it, which `/postal-codes/CO` does not
have:

| Field | Content |
|-------|---------|
| `postal_code` | the six-digit code |
| `department`, `department_code` | department name and its DANE code (first two digits of the postal code) |
| `municipality`, `municipality_code` | municipality name and its five-digit DANE code |
| `zone_type` | `Urbano` or `Rural`, as the source classifies the zone |
| `neighborhoods`, `veredas` | names inside the zone (arrays in JSON; joined with `; ` in CSV) |
| `boundary_north`, `boundary_south`, `boundary_east`, `boundary_west` | the limits of the zone, as text |
| `lists_truncated` | `true` when the source cut the lists at 255 characters: they are partial (484 codes) |
| `latitude`, `longitude` | centroid of the zone |

Names carry their accents and capitals (the source writes them in capitals and mostly without
accents) and road abbreviations are spelled out. No name is added or merged. Regenerate with
`scripts/build-postal-detail-co.py`, which explains each cleanup rule.

Example (jsDelivr): `https://cdn.jsdelivr.net/gh/srestre/world-countries-cities-db@main/postal-codes-detail/CO.json`

Source: Servicios Postales Nacionales 4-72, open data, CC BY-SA 4.0.

## Postal zones (Colombia, 4-72, CC BY-SA 4.0)

The boundary polygon of each Colombian postal code lives under `/postal-zones/co`, one
simplified GeoJSON per code, nested by department:

- `postal-zones/co/<DD>/<code>.geojson` - a `FeatureCollection` with the single zone polygon
  (`properties.code`), simplified for the web (most urban zones are a few KB).

Example (jsDelivr): `https://cdn.jsdelivr.net/gh/srestre/world-countries-cities-db@main/postal-zones/co/05/050022.geojson`

Source: Servicios Postales Nacionales 4-72, CC BY-SA 4.0. Regenerate with
`scripts/build-postal-zones-co.py`; the per-zone centroids in `/postal-codes/CO.*` come from
`scripts/derive-postal-zones-4-72.py`.

## Airports (OurAirports, public domain)

Worldwide airports live under `/airports`, filtered from the OurAirports public
dataset to large and medium airports plus any airport with an IATA code.

- `airports/airports.json` and `airports/airports.csv` - one record per airport:
  `ident`, `type`, `name`, `iata`, `icao`, `iso_country` (ISO2), `municipality`,
  `lat`, `lng` (coordinates rounded to 5 decimals).

Example (jsDelivr): `https://cdn.jsdelivr.net/gh/srestre/world-countries-cities-db@main/airports/airports.json`

Source: OurAirports (https://ourairports.com/), public domain. Regenerate with
`scripts/derive-airports.py` (downloads the OurAirports `airports.csv` and filters
it). No attribution is legally required; we credit OurAirports as a courtesy.

## Note on source noise

The data can carry some noise (misclassified names, entries that are neighborhoods, or
cities that appear in the wrong country due to upstream errors). It is served as-is; if you
need a curated list for a country, filter on your application side. If you find an error,
[report it](#contributing): we check it and take it to the source.

**Territories without cities.** The source lists no cities for 27 small territories. For 22 of
them `/flat-cities/<ISO2>.json` falls back to the capital the source gives, so a dropdown is
never empty (Anguilla, Gibraltar, Macau, Vatican City, the Falkland Islands...). Five have no
capital either and stay empty: Antarctica (AQ), Bouvet Island (BV), Heard Island and McDonald
Islands (HM), Tokelau (TK) and the United States Minor Outlying Islands (UM). Their
`/countries/<ISO2>.json` keeps exactly what the source has.

## Usage examples

Framework-agnostic vanilla JavaScript. Everything is plain `fetch` over static JSON, so it
works in any stack.

**Load a whole region, subregion or bundle (one request):**

```js
const BASE = 'https://cdn.jsdelivr.net/gh/srestre/world-countries-cities-db@main';
const europe = await (await fetch(BASE + '/regions/europe.json')).json();        // 53 countries
const latam  = await (await fetch(BASE + '/bundles/latam.json')).json();          // 20 countries
const sa     = await (await fetch(BASE + '/subregions/south-america.json')).json();
```

**Chained Country -> City select (worldwide, keyed by ISO2 code):**

```js
const BASE = 'https://cdn.jsdelivr.net/gh/srestre/world-countries-cities-db@main';
// 1) country list from metadata (name + name_es), 2) cities from /flat-cities/<ISO2>.json
const countries = await (await fetch(BASE + '/metadata/countries.json')).json();
const cities = await (await fetch(BASE + '/flat-cities/CO.json')).json();
```

**Chained Country -> City select (LATAM, richer list, slug-keyed):**

```html
<select id="country"></select>
<select id="city"></select>
<script>
(function () {
  var BASE = 'https://cdn.jsdelivr.net/gh/srestre/world-countries-cities-db@main/latam';
  var selCountry = document.querySelector('#country');
  var selCity = document.querySelector('#city');
  if (!selCountry || !selCity) return;
  fetch(BASE + '/countries.json').then(function (r) { return r.json(); }).then(function (countries) {
    selCountry.innerHTML = '<option value="">Country</option>';
    countries.forEach(function (c) {
      var o = document.createElement('option'); o.value = c.slug; o.textContent = c.name_es; selCountry.appendChild(o);
    });
  });
  selCountry.addEventListener('change', function () {
    var slug = selCountry.value; selCity.innerHTML = '<option value="">City</option>'; if (!slug) return;
    fetch(BASE + '/cities/' + slug + '.json').then(function (r) { return r.json(); }).then(function (cities) {
      cities.forEach(function (c) { var o = document.createElement('option'); o.value = c; o.textContent = c; selCity.appendChild(o); });
    });
  });
})();
</script>
```

Switch `name_es` to `name_en` (LATAM) or `name` (worldwide metadata) for English labels.

## Scripts (optional, only to regenerate or validate the data)

The data files in this repo are **pre-generated and committed**. To *use* the data you do
**not** need the scripts at all: just fetch the JSON/CSV/SQL/YAML (via the CDN, a clone, or
the GitHub API). The scripts exist only to **(re)generate, update and validate** the data and
to document, reproducibly, how it is derived.

| Script | Purpose | Reads from |
|--------|---------|-----------|
| `scripts/build.js` | the worldwide dataset: `/countries`, `/regions`, `/subregions`, `/bundles`, `/flat-cities`, `/large-countries`, `/metadata` (all four formats) | the upstream combined world file (~47MB) |
| `scripts/build-latam.js` | the richer `/latam` set (20 countries, slug-keyed) | the 20 LATAM country files |
| `scripts/build-postal.js` | `/postal-codes` | the GeoNames postal dumps |
| `scripts/build-postal-lookup.js` | `/postal-lookup` | the files already in `/postal-codes` |
| `scripts/build-postal-detail-co.py` | `/postal-codes-detail/CO.*` | the 4-72 open data API and `/postal-codes/CO.csv` |
| `scripts/build-postal-zones-co.py`, `scripts/derive-postal-zones-4-72.py` | `/postal-zones/co` and the Colombian centroids | the 4-72 shapefile (downloaded by hand) |
| `scripts/derive-airports.py` | `/airports` | the OurAirports CSV |
| `scripts/validate.js` | integrity of the generated output: JSON/CSV/SQL/YAML parse, format consistency, slug collisions, bilingual completeness, file sizes | the files in the repo |
| `scripts/validate-postal.js` | `/postal-codes`: safe paths, required fields, sizes, index and file list in agreement | the files in the repo |
| `scripts/validate-postal-lookup.js` | `/postal-lookup` holds every record of `/postal-codes`, once, in the right file | the files in the repo |
| `scripts/check-stability.js` | no published file deleted or renamed since the last release | git |

The Node scripts need Node.js v20+ and have **zero dependencies**; the Python ones use the
standard library, except the two that read the shapefile (`pyshp`, `shapely`). All are
re-runnable. Every builder stamps its date and totals in `metadata/data-info.json`.

```bash
npm run build            # worldwide data          (scripts/build.js)
npm run build:latam      # LATAM set               (scripts/build-latam.js)
npm run build:postal     # postal codes            (scripts/build-postal.js)
npm run build:lookup     # light postal lookup     (scripts/build-postal-lookup.js)
npm run build:all        # the four above, in order
npm run validate:all     # the three validators
npm run check:stability  # nothing published was deleted or renamed
npm test                 # unit tests
```

The steps to refresh the data and publish a release are in
[`docs/refreshing-the-data.md`](docs/refreshing-the-data.md).

## Contributing

**Found wrong data?** A city in the wrong country, a misspelled name, a postal code that does
not exist: [open a data error report](https://github.com/srestre/world-countries-cities-db/issues/new?template=data-error.yml).
You only need to say which file and which value, and where the right value can be checked. It
can be written in English or in Spanish.

To change the data or the scripts yourself, read [`CONTRIBUTING.md`](CONTRIBUTING.md) first.
In short: the data files are generated, so do not hand-edit them; change the builder and
re-run it, then run `npm test`, `npm run validate:all` and `npm run check:stability` before
you send the change. Good first changes: add or adjust a bundle (the `BUNDLES` object), add a
large country for per-state drill-down (`LARGE_COUNTRIES`), or refine a Spanish translation
(`REGION_ES` / `SUBREGION_ES` / `STATE_TYPE_ES`).

## Resumen (español)

Base de datos mundial de **países, estados y ciudades** (JSON, CSV, SQL, YAML), dividida en
piezas granulares por país, región, subregión y grupo (bundle) para hacer llamadas ligeras
por CDN sin descargar todo. Nombres **bilingües inglés/español**. Incluye una sección LATAM
lista para un **select encadenado país -> ciudad** (con Colombia primero).

Además trae **códigos postales de 125 países** (`/postal-codes`), los mismos códigos en
**archivos livianos para buscar un solo código** sin descargar el país entero
(`/postal-lookup`), la **tabla detallada de Colombia** con barrios, veredas y límites de cada
código (`/postal-codes-detail`), el contorno de cada código postal de Colombia para mapas
(`/postal-zones`) y los aeropuertos del mundo (`/airports`).

**Hacia dónde va.** La idea es sencilla: un lugar abierto y bien organizado para los datos
geográficos básicos del mundo, ya dividido en archivos pequeños, documentado, con fecha y con
licencia clara. Todavía no lo es, y no reemplaza a sus fuentes: se apoya en ellas y les da el
crédito. Es un proyecto pequeño que mejora cuando ayuda quien conoce un lugar, reportando un
dato malo o avisando de una fuente oficial abierta de su país.

Los datos se actualizan desde las fuentes cada pocos meses; la fecha de cada conjunto está en
`metadata/data-info.json`. Dentro de una misma versión mayor no se borra ni se renombra
ningún archivo publicado. **¿Encontró un dato malo?** Repórtelo en el
[formulario de errores](https://github.com/srestre/world-countries-cities-db/issues/new?template=data-error.yml),
en español o en inglés: basta decir el archivo, el valor y dónde se puede comprobar el correcto.

**Cómo citarlo.** Cada versión queda archivada en Zenodo con un DOI. El de todas las versiones
es [10.5281/zenodo.25588603](https://doi.org/10.5281/zenodo.25588603).

## Sources, license and acknowledgements

### Sources

This is a derivative database built from open sources. The country / state / city data comes
from two sources, one under the **Open Database License (ODbL) v1.0** and one derived from it; the postal codes come from
**GeoNames** under **CC BY 4.0**:

- **[dr5hn/countries-states-cities-database](https://github.com/dr5hn/countries-states-cities-database)**
  (Darshan Gada): the worldwide data (250 countries) and everything outside `/latam`. ODbL.
- **[Yerikmiller/Countries-States-Cities-JSON](https://github.com/Yerikmiller/Countries-States-Cities-JSON)**
  (a dr5hn derivative): the richer LATAM city lists under `/latam`. Published under MIT
  ([notice](LICENSE-LATAM-SOURCE)); as it derives from dr5hn, `/latam` is distributed here under ODbL.
- **[GeoNames](https://www.geonames.org/)**: the worldwide postal codes under `/postal-codes`. CC BY 4.0.
- **[Servicios Postales Nacionales 4-72](https://www.datos.gov.co/Ordenamiento-Territorial/C-digos-Postales-Nacionales/ixig-z8b5)**: the official Colombian postal-zone polygons (`/postal-zones/co`), the neighborhoods, veredas and boundaries of each code (`/postal-codes-detail`) and the per-zone centroids used for Colombian coordinates in `/postal-codes`. CC BY-SA 4.0.
- **[OurAirports](https://ourairports.com/)**: the airports under `/airports`. Public domain.

For the 20 LATAM countries you therefore have two interchangeable options in this same repo:

| Path | Source | Keyed by | Shape | Cities (Colombia) |
|------|--------|----------|-------|------------------:|
| `/latam/cities/<slug>.json` | Yerikmiller | slug (`colombia`) | flat names | 1220 |
| `/flat-cities/<ISO2>.json` | dr5hn | ISO2 (`CO`) | flat names | 1038 |
| `/bundles/latam.json` | dr5hn | ISO2 | full hierarchy | - |

Use `/latam/...` for the richer dropdown; use the dr5hn paths when you want a single source
consistent with the rest of the world data. Note: the `/latam` files use `name_en` for the
English key, while the rest of the repo uses `name`. Both use `name_es` for Spanish.

### License

This project is **licensed by area**:

- **City data** (`/countries`, `/regions`, `/subregions`, `/bundles`, `/flat-cities`,
  `/large-countries`, `/latam`, `/metadata`): **Open Database License (ODbL) v1.0**, see
  [`LICENSE`](LICENSE). The data is a derivative of the two sources above;
  attribution to both is required and any adapted database must stay under ODbL.
- **Postal data** (`/postal-codes`, `/postal-lookup`): **Creative Commons Attribution 4.0 (CC BY 4.0)**, see
  [`LICENSE-DATA-POSTAL`](LICENSE-DATA-POSTAL); attribution to GeoNames (link to
  www.geonames.org) is required.
- **Colombian postal coordinates, zones and detail** (`/postal-zones/co`,
  `/postal-codes-detail`, and the `latitude`/`longitude` of Colombia in `/postal-codes/CO.*`
  and `/postal-lookup/CO`): **CC BY-SA 4.0**, derived from the 4-72 open data.
  Attribution to Servicios Postales Nacionales 4-72 is required and any adapted data must
  stay under CC BY-SA 4.0.
- **Airports** (`/airports`): public domain (OurAirports).
- **Code** (`/scripts`, `/test`): **MIT License**, Copyright (c) 2026 srestre, see
  [`LICENSE-CODE`](LICENSE-CODE).

### Acknowledgements

Huge thanks to the authors whose open data makes this project possible:

- **Darshan Gada (dr5hn)** for [countries-states-cities-database](https://github.com/dr5hn/countries-states-cities-database),
  the comprehensive worldwide dataset that powers everything outside `/latam`.
- **Yerikmiller** for [Countries-States-Cities-JSON](https://github.com/Yerikmiller/Countries-States-Cities-JSON),
  the richer LATAM city lists used in `/latam`.
- **GeoNames** for the worldwide [postal code data](https://www.geonames.org/) under `/postal-codes`.
- **OurAirports** for the worldwide [airport data](https://ourairports.com/) under `/airports` (public domain).

The dr5hn dataset is released under the Open Database License (ODbL) v1.0; Yerikmiller's under MIT;
the GeoNames postal data under CC BY 4.0. Thank you for keeping this data open and well
maintained. This repository would not exist without your work.

### How to cite

Every release since 1.1.1 is archived in [Zenodo](https://doi.org/10.5281/zenodo.25588603),
which keeps a permanent copy and gives it a DOI:

- **All versions**: [10.5281/zenodo.25588603](https://doi.org/10.5281/zenodo.25588603). It
  always opens the latest one.
- **One exact version**: each has its own DOI, listed on that page. Use it when the result
  depends on the data of a given release.

The **Cite this repository** button on the GitHub page of the repo gives the reference in APA
and BibTeX, taken from [`CITATION.cff`](CITATION.cff). Credit the sources listed above too, as
their licenses require.

> Built with AI assistance (tooling, scripts and docs). The data itself comes from the cited sources, not generated by AI.
>
> Hecho con asistencia de IA (herramientas, scripts y documentación). Los datos provienen de las fuentes citadas, no fueron generados por IA.