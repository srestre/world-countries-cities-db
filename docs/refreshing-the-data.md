# Refreshing the data and publishing a release

The data is refreshed from the sources every three to six months. This is the procedure
followed for 1.1.0 (December 2026). It takes about an hour, most of it reading the comparison.

The rule behind every step: **sites load these files from the CDN, many of them from `@main`**.
A refresh may change values, but it must not delete or rename a file, and it must not ship a
loss of data that nobody looked at.

## 1. Rebuild

```bash
git pull
npm run build:all                           # cities, LATAM, postal codes, postal lookup
python3 scripts/derive-airports.py          # airports
python3 scripts/build-postal-detail-co.py   # Colombian detail table
```

Each builder downloads its source, rewrites its folder and stamps its date in
`metadata/data-info.json`. Builders never delete: a file the source no longer produces stays
on disk.

Not part of a normal refresh: `scripts/build-postal-zones-co.py` and
`scripts/derive-postal-zones-4-72.py` need the 4-72 shapefile downloaded by hand, and only
change when 4-72 publishes new zones.

## 2. Compare before accepting

Do not commit the result on trust. Look at what changed:

```bash
git status --short | cut -c1-2 | sort | uniq -c    # how many files modified, added, deleted
git diff --stat -- metadata/data-info.json
git diff -- metadata/data-info.json                # totals before and after
```

Then, country by country, for the cities (`flat-cities/<ISO2>.json`) and the postal codes
(`postal-codes/index.json`):

- **A country lost more than a few percent of its records.** Open the list of what
  disappeared. In December 2026 Romania lost a third of its entries: they were "Comuna ..."
  administrative units and names respelled with the right letters, so the loss was a cleanup.
  If real cities are gone, do not ship that country: keep the previous files and report it to
  the source.
- **The capital and the main cities of the countries that changed are still there.**
- **A country disappeared from `postal-codes/index.json`.** Its files stay on disk, but find
  out why before publishing.
- **A split country changed its region names** (as Indonesia did). The old files become
  frozen: list them under "Deprecated" in `CHANGELOG.md`.

## 3. Validate

```bash
npm test
npm run validate:all       # formats, indexes, and every postal record present in the lookup files
npm run check:stability    # no published file deleted or renamed since the last release
```

All three must pass. `validate:postal` prints the frozen files it finds: each one must be in
the changelog.

If the Colombian detail script stops with "Codes do not match", 4-72 changed its list and
`/postal-codes/CO` no longer agrees with it. Do not force it: the Colombian coordinates come
from the shapefile, so the zones have to be regenerated first.

## 4. Document

- `CHANGELOG.md`: a new version with what was added, what changed (totals before and after,
  and any loss a user could notice) and what was deprecated.
- `README.md`: the badges, the totals, the "Data refreshed on" line and the counts of the
  postal sections.
- `package.json`: the version.
- `CITATION.cff`: `version` and `date-released`, the same as the new changelog entry.
- `.zenodo.json`: the counts in `description` (countries, and the rounded totals) if they
  changed. Do not add `version` or a date there: Zenodo takes them from the tag.

`npm test` fails if these files disagree with each other or with `metadata/data-info.json`.

A refresh is a **minor** version. See the top of the changelog for when it is a major one.

## 5. Publish

```bash
git push
```

Check that the new files answer from the CDN at the commit just pushed (replace the hash):

```
https://cdn.jsdelivr.net/gh/srestre/world-countries-cities-db@<commit>/metadata/data-info.json
```

Then create the release with the tag `vX.Y.Z` and the changelog section as its notes. The tag
is what `@1` and `@X.Y.Z` resolve to on the CDN, so do not create it before the checks pass,
and never move a tag that was already published.

Publishing the release also archives it in Zenodo for good, with its own DOI (the repo is
enabled there since 1.1.1). It takes about a minute; check that the new version shows at
`https://doi.org/10.5281/zenodo.25588603`. Zenodo reads `.zenodo.json` from the tag and rejects the release if that file is
not valid, so `npm test` has to pass on the commit that gets tagged. Saving a draft release
archives nothing; publishing it does.

## What is safe to rerun

Everything in steps 1 and 3 can be run again at any time. Two traps:

- `POSTAL_ONLY=CO npm run build:postal` rebuilds only some countries, but it rewrites
  `postal-codes/index.json` and `files.json` with **only those countries**. Use it to try
  something, then run the full build or discard the two files with `git checkout`.
- `postal-lookup/index.json` is read back by the lookup builder to keep the prefix length of
  each country. Deleting it makes the builder choose again, which can rename every file of a
  country. Only do that for a major version.
