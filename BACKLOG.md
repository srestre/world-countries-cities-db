# BACKLOG - world-countries-cities-db

What is left to do. What gets closed moves to `HISTORIAL.md` in the same commit.

## Next

- **First archive in Zenodo, with a DOI.** The metadata is ready since 1.1.1 (`.zenodo.json`
  and `CITATION.cff`). What is left, in this order:
  1. The owner turns on the repo in Zenodo (its GitHub page, switch of this repo). Zenodo
     only archives releases published after that.
  2. Publish the `v1.1.1` release on GitHub. It is saved as a draft with its notes; check
     first that the repo has the Zenodo webhook. Once archived it cannot be removed.
  3. When Zenodo gives the DOI, add the badge and the DOI to "How to cite" in the README and
     `doi:` to `CITATION.cff`, and move this item to `HISTORIAL.md`.
- **Refresh the data between March and June 2027.** Procedure in
  `docs/refreshing-the-data.md`. Release as 1.2.0.
- **Handle the data reports** that arrive through the issue form: confirm, find the source and
  take the error there.

## Data improvements

- **Accents in the Colombian names of `/postal-codes/CO`.** GeoNames has "Medellin" and
  "Ibague"; only 18 of 1,051 places carry an accent. The table in `/postal-codes-detail`
  already has them. Fixing them in `/postal-codes/CO` changes values that sites have stored:
  consider a new field (`place_es`) instead of touching `place`.
- **396 exact duplicate rows in the postal code source** (Japan 380, India 12 and one each in
  Australia, Belarus, France and Switzerland; counted on 2026-12-23). They come that way from
  GeoNames; report them there. They are not removed here, so as not to drift from the source
  without saying so.
- **Five territories still have no city** (AQ, BV, HM, TK, UM): the source gives them neither
  cities nor a capital. They get filled only if an open source that can be cited turns up.
- **Postal detail for other countries** with an open official source, in
  `/postal-codes-detail`, like Colombia.

## Usability improvements

- **npm package** for those who prefer installing over using the CDN. The repo weighs 2 GB:
  the package would have to carry only the city data.
- **Copy-and-paste examples**: a chained country, state and city select, and city autocomplete
  from a postal code with `/postal-lookup`.

## For version 2.0.0 (when something has to break)

- Delete `postal-codes/ID/unknown-1.*` and `unknown-2.*` (frozen since 1.1.0).
- Review the prefix length of `/postal-lookup` if a file grew too large.
