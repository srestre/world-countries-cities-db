# CLAUDE.md - world-countries-cities-db

**Public** open data repo: countries, states, cities, postal codes and airports, served by
jsDelivr. Everything pushed here is visible to everyone: never secrets, client data, personal
data or internal notes. A push to `main` is a release: sites that load `@main` get the change
within a few hours.

## Rules that break other people's sites if ignored

- **No published file is deleted or renamed, and no field is removed or renamed.** Sites
  request these paths from the CDN at `@main`, at `@1` and at pinned commits. A file the source
  stops producing stays frozen and is listed as deprecated in `CHANGELOG.md`.
  `npm run check:stability` checks it.
- **New data goes in new files or folders.** The shape of an existing file does not change.
- **Generated files are not edited by hand**: change the generator in `scripts/` and run it.
  **No data is invented**: every value comes from a source that can be cited.
- **Regenerated data is compared with the published data before it is accepted**, country by
  country. The procedure is in `docs/refreshing-the-data.md`.

## Language

Everything in this repo is written in English: code, comments, commit messages and documents.
The documents a contributor meets first also carry a Spanish version (`CONTRIBUTING.md`,
`CODE_OF_CONDUCT.md`, the issue forms and the pull request template), and the README has a
Spanish summary. `HISTORIAL.md` (the history log) and `BACKLOG.md` keep those file names.

## Commands

```bash
npm test                 # helper tests (node --test, no dependencies)
npm run validate:all     # formats, indexes and every postal code present in /postal-lookup
npm run check:stability  # nothing published was deleted or renamed since the last release
npm run build:all        # regenerates cities, LATAM, postal codes and light files
```

The first three pass before every push. Node 20 or later, zero dependencies. Python only for
Colombia and airports.

## Traps

- `POSTAL_ONLY=CO npm run build:postal` rewrites `postal-codes/index.json` and `files.json`
  with only those countries. Useful for testing; afterwards run the full generator or discard
  those two files.
- `postal-lookup/index.json` stores the prefix length of each country and the generator reads
  it so as not to change it. If it is deleted, the generator chooses again and may rename every
  file of a country.
- The Colombia table (`scripts/build-postal-detail-co.py`) stops if the official 4-72 list and
  `postal-codes/CO.csv` do not have the same codes. Do not force it: regenerate the zones from
  the shapefile first.
- The Colombian coordinates in `/postal-codes` come from `data/co-postal-zones-4-72.json`
  (centroids of the 4-72 shapefile), not from GeoNames.
- `Shapefile_Codigo_Postal.zip` (68 MB) is the raw source of the zones: it is downloaded by
  hand, stays local and is in `.gitignore`. The validator warns about its size; that is
  expected.
- `postal-codes/ID/unknown-*` are frozen files (data from June 2026). They are not deleted
  until version 2.0.0.
- File names in `/postal-lookup` only use A-Z and 0-9. The generator fails if a prefix matches
  a reserved Windows name (CON, AUX, NUL...).
- No GitHub Actions: the tests run on the maintainer's machine before the push.

## Versions

Semver over the stability promise (README and the header of `CHANGELOG.md`): major if
something is removed, minor if data is added or refreshed, patch for a fix. The `vX.Y.Z` tag is
created after publishing and checking, and a published tag is never moved.

The repo is enabled in Zenodo since 1.1.1: every published GitHub release is archived there
for good, with its own DOI (all versions: `10.5281/zenodo.25588603`). Zenodo reads `.zenodo.json` from the tag and rejects the release if the file is
not valid; `CITATION.cff` is only for GitHub's "Cite this repository" button.
`test/citation.test.js` keeps both in step with `package.json` and the changelog. What to bump
on a release is in `docs/refreshing-the-data.md`.

## Licenses

Each folder carries the license of its source (see README): ODbL for cities, CC BY 4.0 for
GeoNames postal codes, CC BY-SA 4.0 for the 4-72 data, public domain for airports and MIT for
the code. A new source only comes in if its license allows redistribution.

## Where each thing is noted

- What a user notices: `CHANGELOG.md`.
- What was done, with date, commit and how to revert: `HISTORIAL.md`.
- What is pending: `BACKLOG.md`.
