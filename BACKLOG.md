# BACKLOG - world-countries-cities-db

What is left to do. What gets closed moves to `HISTORIAL.md` in the same commit.

## Next

- **Refresh the data between March and June 2027.** Procedure in
  `docs/refreshing-the-data.md`. Release as 1.2.0.
- **Handle the data reports** that arrive through the issue form: confirm, find the source and
  take the error there.

## Data improvements

Gaps measured on the published data on 2026-12-23. Countries are complete (250: the 249 of
ISO 3166-1 plus Kosovo) and Colombia has its 1,122 municipalities. What is missing is below.

Suggested order: the full United Kingdom postcodes first (the source already publishes the
file), then the reports to dr5hn for Ecuador and Madagascar, then one national postal source
at a time, starting with Spanish-speaking America.

- **Ecuador lacks about 100 cantons.** `/countries/EC` has 139 cities; the postal data of
  this same repo lists 220 cantons, and 98 of them match no city by name (Durán, Girón,
  Chordeleg, Guamote...). It is the source that is short: report it to dr5hn with the official
  list, and do not fill it by hand.
- **Madagascar has 9 cities, all around Toamasina.** The capital, Antananarivo, is missing,
  and so are Antsirabe, Mahajanga, Fianarantsoa and Toliara. Report to dr5hn.
- **Few towns in very populous countries.** 23 countries above 20 million people have fewer
  than 4 cities per million (the median is 8.7): Bangladesh 80, DR Congo 83, Egypt 203,
  Pakistan 491, Indonesia 710, China 4,104, India 4,335. Their large cities are present (spot
  check of 8 to 15 per country); small and medium towns are not. A second open source with
  population (GeoNames cities, CC BY 4.0) could cover it as a new dataset, in new files.
- **Shanghai, Tianjin and Jakarta are not listed as a city**: the source gives them as a
  state with its districts. A dropdown that expects the city name does not find it.
- **Full United Kingdom postcodes.** `/postal-codes/GB` only has the first half of each code
  (3,002 distinct). GeoNames publishes the full ones in `GB_full.csv.zip` and the builder only
  takes `CA_full` and `NL_full`. Before adding it: read the Royal Mail and Ordnance Survey
  terms that GeoNames cites for that file, and put the full codes in new files so that
  `postal-codes/GB.*` keeps its shape.
- **Postal codes cut short at the source**, as GeoNames says in its readme: Chile (346, first
  digits), China (2,352, only codes ending in 00), Ireland (139) and Malta (73, first letters),
  Argentina (old 4 digit codes) and Brazil (5,525, only codes ending in -000). Nearly empty:
  Vietnam (14) and Honduras (38). Each needs an open national source.
- **125 countries have no postal codes here**, 1.9 billion people. Many have no postal code
  system at all. Among those that do have one, to look for an open source with a license that
  allows redistribution: Nigeria, Egypt, Iran, Saudi Arabia, Taiwan, Kazakhstan, Greece,
  Israel, and in Spanish-speaking America Venezuela, Cuba, Nicaragua and El Salvador. Confirm
  each system and license before starting.
- **Airports: more fields, in a new file.** The 9,764 airports are the large and medium ones
  plus every one with an IATA code, so no commercial airport is left out; small airfields and
  heliports without IATA are excluded on purpose. OurAirports also has the elevation, the
  region and whether there is scheduled service, which are not carried. 398 airports have no
  municipality.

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
