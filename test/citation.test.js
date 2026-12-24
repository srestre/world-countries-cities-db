'use strict';
// Guards the two citation files of the repo: .zenodo.json (the description Zenodo reads when
// it archives a release) and CITATION.cff (the "Cite this repository" button on GitHub).
//
// Why a test: Zenodo reads .zenodo.json from the release tag and rejects the release if the
// file is not valid. A tag is never moved once published, so a mistake found after tagging
// costs a whole new version. The accepted values below were checked on 2026-12-23 against
// Zenodo's own loader (zenodo/zenodo-rdm, site/zenodo_rdm/legacy/deserializers) and its
// vocabularies API (/api/vocabularies/licenses and /relationtypes).
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

const zenodo = JSON.parse(read('.zenodo.json'));
const cff = read('CITATION.cff');
const pkg = JSON.parse(read('package.json'));
const dataInfo = JSON.parse(read('metadata/data-info.json'));

// Value of a top level `key: value` line of the CFF file, without its quotes.
function cffValue(key) {
  const match = cff.match(new RegExp(`^${key}:\\s*"?([^"\\n]+?)"?\\s*$`, 'm'));
  return match ? match[1] : null;
}

// Version and date of the newest entry of the changelog ("## 1.1.1 - 2026-12-23").
function latestChangelogEntry() {
  const match = read('CHANGELOG.md').match(/^## (\d+\.\d+\.\d+) - (\d{4}-\d{2}-\d{2})$/m);
  assert.ok(match, 'CHANGELOG.md has no "## X.Y.Z - YYYY-MM-DD" entry');
  return { version: match[1], date: match[2] };
}

test('.zenodo.json describes a dataset with the fields Zenodo needs', () => {
  assert.equal(zenodo.upload_type, 'dataset');
  assert.equal(zenodo.access_right, 'open');
  assert.equal(zenodo.language, 'eng');
  assert.ok(zenodo.title && zenodo.title.trim(), 'title is empty');
  assert.ok(zenodo.description && zenodo.description.trim(), 'description is empty');
  assert.ok(Array.isArray(zenodo.creators) && zenodo.creators.length > 0, 'no creators');
  for (const creator of zenodo.creators) {
    assert.ok(creator.name && creator.name.trim(), 'a creator has no name');
  }
  assert.ok(Array.isArray(zenodo.keywords) && zenodo.keywords.length > 0, 'no keywords');
});

test('.zenodo.json uses a license id that Zenodo knows', () => {
  // One id only: the file format takes a single license. The licenses of the other folders
  // are listed in the description.
  assert.equal(zenodo.license, 'odbl-1.0');
  for (const name of ['ODbL', 'CC BY 4.0', 'CC BY-SA 4.0', 'public domain', 'MIT']) {
    assert.ok(zenodo.description.includes(name), `description does not mention ${name}`);
  }
});

test('.zenodo.json leaves version and date to the release tag', () => {
  // Zenodo fills both from the tag and the release date. Written here they would have to be
  // bumped by hand on every release, and a forgotten bump would be archived for good.
  assert.equal(zenodo.version, undefined);
  assert.equal(zenodo.publication_date, undefined);
});

test('.zenodo.json related identifiers are complete and use known relations', () => {
  const known = new Set(['isSupplementTo', 'isDerivedFrom', 'isSourceOf']);
  assert.ok(Array.isArray(zenodo.related_identifiers));
  for (const related of zenodo.related_identifiers) {
    // Zenodo's loader reads `relation` without a default: a missing one breaks the release.
    assert.ok(known.has(related.relation), `unknown relation: ${related.relation}`);
    assert.match(related.identifier, /^https:\/\/\S+$/);
  }
  // Giving this list replaces the link to the repo that Zenodo adds by default, so the repo
  // has to be in it.
  assert.ok(
    zenodo.related_identifiers.some(
      (r) => r.identifier === 'https://github.com/srestre/world-countries-cities-db',
    ),
    'the repo itself is not among the related identifiers',
  );
});

test('.zenodo.json description gives the current country counts', () => {
  const { countries } = dataInfo.cities;
  const postalCountries = dataInfo.postal_codes.countries;
  assert.ok(
    zenodo.description.includes(`${countries} countries`),
    `description should say "${countries} countries" (metadata/data-info.json)`,
  );
  assert.ok(
    zenodo.description.includes(`postal codes of ${postalCountries} countries`),
    `description should say "postal codes of ${postalCountries} countries"`,
  );
});

test('CITATION.cff matches .zenodo.json, package.json and the changelog', () => {
  const latest = latestChangelogEntry();
  assert.equal(cffValue('cff-version'), '1.2.0');
  assert.equal(cffValue('type'), 'dataset');
  assert.equal(cffValue('title'), zenodo.title);
  assert.equal(cffValue('version'), pkg.version);
  assert.equal(cffValue('version'), latest.version);
  assert.equal(cffValue('date-released'), latest.date);
});
