#!/usr/bin/env node
'use strict';
/*
 * build-postal-lookup.js - builds /postal-lookup from the files already in
 * /postal-codes (no download): the same records, cut by the first characters
 * of the postal code so that one lookup costs one small file.
 *
 *   postal-lookup/index.json                { ISO2: { country_name, country_name_es, prefix_length, files, records } }
 *   postal-lookup/<ISO2>/_index.json        prefixes of the country with their record counts
 *   postal-lookup/<ISO2>/<PREFIX>.json      { country_code, country_name, country_name_es, prefix, fields, rows }
 *
 * Usage: npm run build:lookup   (after npm run build:postal)
 *        LOOKUP_ONLY=CO,MX npm run build:lookup   to rebuild some countries
 *
 * Two rules keep published URLs alive between data refreshes:
 *   1. The prefix length of a country is read back from the existing
 *      index.json and reused. Recomputing it could rename every file of the
 *      country because one bucket grew. Only a new country gets a fresh one.
 *   2. A prefix whose codes disappeared from the source is not deleted: its
 *      file is rewritten with no rows, so the URL answers "no such code"
 *      instead of 404.
 *
 * SPDX-License-Identifier: MIT (code). Data: CC BY 4.0 (see LICENSE-DATA-POSTAL).
 */

const fs = require('fs');
const path = require('path');
const { ensureDir } = require('./lib/format.js');
const { updateDataInfo } = require('./lib/data-info.js');
const {
  LOOKUP_FIELDS, TARGET_BYTES, toRow, isReservedName, choosePrefixLength, bucketize,
} = require('./lib/postal-lookup.js');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'postal-codes');
const OUT = path.join(ROOT, 'postal-lookup');

function readJSON(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function writeFile(file, obj) {
  fs.writeFileSync(file, JSON.stringify(obj), 'utf8');
}

// Current records of a country: only the files listed in files.json. The
// country directory can also hold frozen files from older builds.
function loadCountry(manifest, iso2) {
  const records = [];
  for (const rel of manifest[iso2]) {
    if (!rel.endsWith('.json')) continue;
    for (const r of readJSON(path.join(ROOT, rel))) records.push(r);
  }
  return records;
}

function buildCountry(iso2, records, previous) {
  const head = {
    country_code: iso2,
    country_name: records[0].country_name,
    country_name_es: records[0].country_name_es,
  };
  const rows = records.map(toRow);
  const prefixLength = (previous && previous.prefix_length) || choosePrefixLength(rows, TARGET_BYTES);
  const buckets = bucketize(rows, prefixLength);

  const dir = path.join(OUT, iso2);
  ensureDir(dir);
  const prefixes = {};
  for (const [prefix, bucketRows] of buckets) {
    if (isReservedName(prefix)) {
      throw new Error(iso2 + ': prefix "' + prefix + '" is a reserved file name on Windows');
    }
    writeFile(path.join(dir, prefix + '.json'), Object.assign({}, head, { prefix, fields: LOOKUP_FIELDS, rows: bucketRows }));
    prefixes[prefix] = bucketRows.length;
  }

  // Rule 2: prefixes published before whose codes are gone keep an empty file.
  let emptied = 0;
  for (const name of fs.readdirSync(dir)) {
    if (name === '_index.json' || !name.endsWith('.json')) continue;
    const prefix = name.slice(0, -5);
    if (prefix in prefixes) continue;
    writeFile(path.join(dir, name), Object.assign({}, head, { prefix, fields: LOOKUP_FIELDS, rows: [] }));
    prefixes[prefix] = 0;
    emptied++;
  }

  const sortedPrefixes = {};
  for (const p of Object.keys(prefixes).sort()) sortedPrefixes[p] = prefixes[p];
  writeFile(path.join(dir, '_index.json'), Object.assign({}, head, {
    prefix_length: prefixLength, records: rows.length, prefixes: sortedPrefixes,
  }));

  return {
    entry: {
      country_name: head.country_name, country_name_es: head.country_name_es,
      prefix_length: prefixLength, files: Object.keys(sortedPrefixes).length, records: rows.length,
    },
    emptied,
  };
}

function main() {
  const only = process.env.LOOKUP_ONLY ? new Set(process.env.LOOKUP_ONLY.split(',')) : null;
  const manifestPath = path.join(SRC, 'files.json');
  if (!fs.existsSync(manifestPath)) throw new Error('postal-codes/files.json missing - run build:postal first');
  const manifest = readJSON(manifestPath);
  ensureDir(OUT);
  const indexPath = path.join(OUT, 'index.json');
  const previous = fs.existsSync(indexPath) ? readJSON(indexPath) : {};

  // Start from the published index so a partial run keeps the other countries.
  const index = Object.assign({}, previous);
  let emptied = 0;
  for (const iso2 of Object.keys(manifest).sort()) {
    if (only && !only.has(iso2)) continue;
    if (!/^[A-Z]{2}$/.test(iso2)) throw new Error('unsafe country code: ' + iso2); // path-safety
    const records = loadCountry(manifest, iso2);
    if (!records.length) continue;
    const res = buildCountry(iso2, records, previous[iso2]);
    index[iso2] = res.entry;
    emptied += res.emptied;
  }

  const sorted = {};
  for (const k of Object.keys(index).sort()) sorted[k] = index[k];
  writeFile(indexPath, sorted);

  const countries = Object.keys(sorted).length;
  const files = Object.values(sorted).reduce((a, e) => a + e.files, 0);
  const records = Object.values(sorted).reduce((a, e) => a + e.records, 0);
  updateDataInfo(ROOT, 'postal_lookup', {
    source: 'derived from /postal-codes', license: 'CC-BY-4.0', countries, files, records,
  });
  console.log('Done: ' + countries + ' countries, ' + files + ' lookup files, ' + records + ' records'
    + (emptied ? ' (' + emptied + ' prefix file(s) emptied)' : '') + '.');
}

try { main(); } catch (e) { console.error('ERROR:', e.message); process.exit(1); }
