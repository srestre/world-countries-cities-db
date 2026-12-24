# HISTORIAL - world-countries-cities-db

The history log: what was done, with date, commit and how to revert it. Most recent first.
What users of the data notice is in `CHANGELOG.md`; the detail of each change is in its commit
message.

## 2026-12-23 - Release 1.1.1 published and archived in Zenodo, with a DOI

Who: srestre. The owner turned on the repo in Zenodo and the draft release was published
(04:28 UTC of 2026-12-24, tag `v1.1.1` on commit `e3880cc`). Zenodo archived it within a
minute. This closes the "citable copy with a DOI" item of the backlog.

| What | Value |
|------|-------|
| Zenodo record of 1.1.1 | `https://zenodo.org/records/25588604`, DOI `10.5281/zenodo.25588604` |
| DOI of all versions | `10.5281/zenodo.25588603` (always opens the latest) |
| Archived file | `world-countries-cities-db-v1.1.1.zip`, 171 MB |
| Webhook on the repo | Added by Zenodo, event `release` |

Checked after publishing: the record came out as written in `.zenodo.json` (title, type
dataset, author, ODbL, keywords, the seven related links and the description); both DOIs
resolve; the CDN answers with 1.1.1 at `@1.1.1`, `@1` and `@main`.

After the archive, on `main` only (not part of the 1.1.1 tag): the DOI badge and "How to
cite" with the DOI in the README, and `doi:` in `CITATION.cff`.

Notes for the next release:

- GitHub sends Zenodo two notices for one release, `published` and `released`. This time the
  first answered 500 and the second 202, and a single record was created. Do not resend the
  failed one: look for the record first.
- Zenodo dates the record with the UTC day of the release (2026-12-24 here), which can be a
  day after the date of the changelog entry.

How to revert: the README and `CITATION.cff` with `git revert`. The Zenodo record and the tag
stay: neither can be removed.

## 2026-12-23 - Version 1.1.1: citation metadata, ready for the first Zenodo archive

Who: srestre. Why: the repo is used in other people's work and had no way to be cited, and
the owner opened a Zenodo account to keep a permanent copy of each release with a DOI. This
version only adds documentation; no data file changed.

| What | Before | After | How to revert |
|------|--------|-------|---------------|
| `.zenodo.json` | Did not exist: Zenodo would have described the record as software, titled it with the release name, used the release notes as description and guessed the author and the license | Title, type `dataset`, author, license, keywords, a description with the license of each folder, and links to the repo and to the five sources | `git revert` of the commit |
| `CITATION.cff` | Did not exist | GitHub shows "Cite this repository" | `git revert` of the commit |
| `test/citation.test.js` | Did not exist | Fails if `.zenodo.json` is not what Zenodo accepts, or if the citation files, `package.json`, the changelog and the country counts disagree | `git revert` of the commit |
| README | No citation section | "How to cite" | `git revert` of the commit |
| Version | 1.1.0 | 1.1.1 (patch: documentation only) | Not reverted: a published version is kept |

Decisions:

- **One license in the record, ODbL.** The file takes a single license id. The description
  lists the license of every folder, and the LICENSE files travel inside the archive.
- **Author as `srestre`**, the name already given as copyright holder in `LICENSE-CODE`. It
  can be edited in the Zenodo record later; the archived files cannot.
- **No `version` or date in `.zenodo.json`**: Zenodo takes them from the tag, so there is
  nothing to forget on the next release.
- **The repo URL is listed among the related identifiers.** Giving that list replaces the
  link to the repo that Zenodo adds by default.
- **Rounded totals in the description**, exact only for the number of countries (checked by
  the test). The exact totals of each version are in `metadata/data-info.json`.

Checked on 2026-12-23 against Zenodo's own code (`zenodo/zenodo-rdm`, `site/zenodo_rdm/vcs/`
and `site/zenodo_rdm/legacy/deserializers/`) and its vocabularies API: the file is read from
the release tag; if it is not valid the release is rejected; `odbl-1.0` and the relations
`isSupplementTo`, `isDerivedFrom` and `isSourceOf` exist; when `.zenodo.json` is present,
`CITATION.cff` is ignored. The zip of the repo that Zenodo downloads weighs 170 MB.

Changes outside the code (on GitHub): the release `v1.1.1` saved as a **draft**, with the
changelog entry as notes. A draft creates no tag and is not archived. To undo it:
`gh release delete v1.1.1` while it is still a draft.

Still to do, in `BACKLOG.md`: the owner turns on the repo in Zenodo, the release is published
and the DOI goes into the README. A published Zenodo record cannot be removed.

## 2026-12-23 - Working files translated to English

Who: srestre. Why: this is a public repo with users around the world, and `CLAUDE.md`,
`BACKLOG.md`, this file and the note in `.env.example` had been added in Spanish only (commit
`42e30ad`). They are now in English, like the rest of the repo. The file names stay, and
`CLAUDE.md` now states the language rule. No data and no code changed. To revert:
`git revert` of this commit.

## 2026-12-23 - Where the repo is going, and description and topics on GitHub

Who: srestre. Why: the repo already carries postal codes and airports, but its GitHub page
only mentioned countries and cities, and nowhere did it say what it exists for or how to help.

| What | Before | After | How to revert |
|------|--------|-------|---------------|
| Repo description on GitHub | "World countries, states & cities database (JSON, CSV, SQL, YAML), split by country/region/subregion/bundle for granular CDN calls. Bilingual EN/ES names + ready-to-use LATAM country-city dataset. Data from dr5hn & Yerikmiller (ODbL)." | Also mentions the postal codes of 125 countries, the light files, the airports and the four sources | `gh repo edit --description` with the earlier text |
| Repo topics | Had `odbl`, `yaml`, `sql` and `countries-database` | In their place: `postal-codes`, `zip-codes`, `codigos-postales` and `airports` (GitHub allows 20 topics and there were already 20) | `gh repo edit --add-topic` and `--remove-topic` |
| README: "Where this is going" section | Did not exist | States the goal (an open, well organized place for basic geographic data), admits it is not there yet and that it depends on its sources, and asks for three concrete kinds of help | `git revert` of the commit |
| README: CDN badge | Static, said only "jsDelivr" | Shows the requests of the last month and updates itself | `git revert` of the commit |

Decision: the goal is stated as a purpose and an invitation, not as an achievement. The repo
derives from dr5hn, GeoNames, 4-72 and OurAirports and very few people maintain it; presenting
it as "the world repo" would have been false and discourteous to those sources.

## 2026-12-23 - Version 1.1.0: fresh data, light files and stability rules

Who: srestre. First release since June 2026 (1.0.0 predates the postal codes). Why: the repo
is used far more than it was maintained. In the last month jsDelivr served 3.6 million
requests and 2,847 GB, and sites were downloading whole countries of 8 MB to resolve a single
postal code.

| What | Before | After | Commit |
|------|--------|-------|--------|
| Internal planning documents (`docs/superpowers`) | In the public repo | Removed | `94b9761` |
| Date of the data | Could only be inferred from the history | `metadata/data-info.json`, written by each generator | `35de484` |
| List of current files per country in postal codes | Did not exist | `postal-codes/files.json` | `35de484` |
| Territories with no city in `/flat-cities` | 27 | 5 (22 take the capital the source gives) | `35de484`, `2802f29` |
| Countries, states and cities | 250 / 5,308 / 156,025 (June) | 250 / 5,327 / 172,352 | `2802f29` |
| Postal codes | 121 countries, 3,190,093 records | 125 countries, 3,199,555 records | `2db4eec` |
| Airports | 9,768 | 9,764 | `2db4eec` |
| Looking up a postal code | Download the country (up to 14 MB) | `/postal-lookup`: 13,619 files of at most 300 KB | `623c2c7` |
| Detailed table of Colombia (neighborhoods, veredas, boundaries, DANE codes) | Only on the site codigospostales.co | `/postal-codes-detail/CO.json` and `CO.csv`, with its generator | `8c537a8` |
| Check against deleting or renaming published files | Did not exist | `npm run check:stability` | `667fa73` |
| Changelog, contributing guide, code of conduct, report forms, refresh guide and base files of the repo | Did not exist | `CHANGELOG.md`, `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `.github/ISSUE_TEMPLATE/`, `.github/pull_request_template.md`, `docs/refreshing-the-data.md`, `CLAUDE.md`, `BACKLOG.md`, `HISTORIAL.md` | `548bdc0`, `5de65bf`, `42e30ad`, `248c310` |

Checks before publishing:

- Country by country comparison of the new data against the published data. The cities that
  disappear are cleanup at the source (administrative units that were listed as cities in
  Romania, Thailand, Hungary, Slovakia, Japan and the United States, and Romanian names
  respelled with the correct letters); the capitals and main cities reviewed are still
  present.
- No published file was deleted or renamed, neither against the `v1.0.0` tag nor against
  commit `ab77d11`, the one most sites have pinned on the CDN.
- The 3,199,555 records of `/postal-codes` are, exactly once and with the same values, in the
  files of `/postal-lookup` (`npm run validate:lookup`).
- The Colombia table generated here matches, row by row, the one codigospostales.co publishes
  (3,681 codes, 0 differences).
- `postal-codes/CO.json` and `CO.csv` did not change by a single byte.
- 30 unit tests and the three validators pass.

Decisions worth remembering:

- **Indonesia.** The source now gives the province of each code and the country moves to one
  file per province. The four earlier files (`postal-codes/ID/unknown-1` and `unknown-2`, in
  JSON and CSV) were left frozen with the June data so as not to break whoever loads them.
  They are deleted in version 2.0.0.
- **Version number.** 1.1.0 and not 2.0.0: since 1.0.0 files were only added and values
  updated; nothing was removed or renamed.
- **Format of `/postal-lookup`.** Rows as arrays with a `fields` header, not objects: as
  objects the folder weighed 761 MB; this way it weighs 342 MB. The 300 KB cap per file was
  chosen by measuring: 200 KB gave 23,700 files and 400 KB saved only a third.

Changes outside the code (on GitHub): the issue label `data error` and the release `v1.1.0`
(on commit `42e30ad`) were created, with the changelog as release notes.

Checked after publishing: the new files respond from the CDN at `@1.1.0`, `@1` and `@main`;
`@1.0.0` and `@ab77d11` still serve the June data; both report forms open correctly on GitHub;
the community profile of the repo went from 42% to 71%.

How to revert:

- A single change: `git revert <commit>` with the commit from the table. History is not
  rewritten.
- The fresh data: `git revert 2802f29 2db4eec` takes cities, postal codes and airports back to
  June. `/postal-lookup` then has to be regenerated (`npm run build:lookup`), because it is
  derived from `/postal-codes`.
- The release: a published tag is not moved or deleted (the CDN keeps it forever). If 1.1.0
  turned out wrong, it gets fixed and released as 1.1.1.
- Whoever needs the earlier data has it at `@1.0.0` or at `@ab77d11`.

## 2026-12-23 - License notice of the LATAM source and link to the site

Who: srestre.

- `879b496`: added `LICENSE-LATAM-SOURCE` with Yerikmiller's MIT notice and corrected the text
  of README, `LICENSE` and `LICENSE-DATA-POSTAL`: that source is MIT and `/latam` is
  distributed here under ODbL because it derives from dr5hn. The README used to say it was
  ODbL. Revert: `git revert 879b496`.
- `ba84476`: "See it in use" section of the README with the link to codigospostales.co, the
  site built on this data. Revert: `git revert ba84476`.
- On GitHub: secret scanning and push protection were turned on, plus a rule that prevents
  deleting `main` or force pushing to it. Revert: in the repo settings (Settings, Code
  security and Rules).

## Before December 2026

This file did not exist. The history is in `git log`; the main points:

- 2026-06-26, `ab77d11`: airports from OurAirports.
- 2026-06-24, `3d1335f` and `080b165`: zones and centroids of the Colombian postal codes
  (4-72).
- 2026-06-22: world postal codes from GeoNames.
- 2026-06-05, `v1.0.0`: first release, with countries, states, cities and the LATAM set.
