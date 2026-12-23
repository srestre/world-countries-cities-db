#!/usr/bin/env node
'use strict';
/*
 * validate-postal-lookup.js - proves that /postal-lookup is a faithful cut of
 * /postal-codes: every record of every country file is in exactly one lookup
 * file, with the same values, under the prefix its code dictates. Also checks
 * the indexes, the file names and the sizes. Exits 1 on any failure.
 *
 * Usage: npm run validate:lookup   (LOOKUP_ONLY=CO,MX to check some countries)
 *
 * SPDX-License-Identifier: MIT
 */

const fs = require('fs');
const path = require('path');
const { LOOKUP_FIELDS, normalizeCode, isReservedName, toRow } = require('./lib/postal-lookup.js');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'postal-codes');
const OUT = path.join(ROOT, 'postal-lookup');
const MAX_FILE = 15 * 1024 * 1024; // same hard ceiling as /postal-codes

let errors = 0;
function check(cond, msg) {
  if (!cond) { if (errors < 40) console.error('FAIL:', msg); errors++; }
  return cond;
}
const readJSON = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));

function main() {
  if (!check(fs.existsSync(path.join(OUT, 'index.json')), 'postal-lookup/index.json exists')) process.exit(1);
  const only = process.env.LOOKUP_ONLY ? new Set(process.env.LOOKUP_ONLY.split(',')) : null;
  const srcIndex = readJSON(path.join(SRC, 'index.json'));
  const manifest = readJSON(path.join(SRC, 'files.json'));
  const index = readJSON(path.join(OUT, 'index.json'));

  check(Object.keys(index).sort().join() === Object.keys(srcIndex).sort().join(),
    'postal-lookup/index.json lists the same countries as postal-codes/index.json');
  const dirs = fs.readdirSync(OUT).filter((n) => fs.statSync(path.join(OUT, n)).isDirectory());
  for (const d of dirs) check(/^[A-Z]{2}$/.test(d) && index[d], 'country directory is in the index: ' + d);

  let files = 0, records = 0, heaviest = { size: 0, file: '' };
  for (const iso2 of Object.keys(index).sort()) {
    if (only && !only.has(iso2)) continue;
    const entry = index[iso2];
    const dir = path.join(OUT, iso2);
    if (!check(fs.existsSync(dir), iso2 + ': directory exists')) continue;

    // Every source record, counted: lookup rows must cancel them out exactly.
    const pending = new Map();
    let srcCount = 0;
    for (const rel of manifest[iso2] || []) {
      if (!rel.endsWith('.json')) continue;
      for (const r of readJSON(path.join(ROOT, rel))) {
        const key = JSON.stringify(toRow(r));
        pending.set(key, (pending.get(key) || 0) + 1);
        srcCount++;
      }
    }

    const countryIndex = readJSON(path.join(dir, '_index.json'));
    check(countryIndex.prefix_length === entry.prefix_length, iso2 + ': prefix_length agrees in both indexes');
    check(countryIndex.records === entry.records, iso2 + ': records agree in both indexes');
    check(entry.records === srcCount && srcIndex[iso2] && srcIndex[iso2].records === srcCount,
      iso2 + ': ' + entry.records + ' records in the lookup index, ' + srcCount + ' in /postal-codes');

    const names = fs.readdirSync(dir).filter((n) => n !== '_index.json');
    check(names.length === entry.files, iso2 + ': index says ' + entry.files + ' files, found ' + names.length);
    check(names.map((n) => n.slice(0, -5)).sort().join() === Object.keys(countryIndex.prefixes).sort().join(),
      iso2 + ': _index.json lists exactly the prefix files on disk');

    let rowCount = 0;
    for (const name of names) {
      const file = path.join(dir, name);
      const prefix = name.slice(0, -5);
      if (!check(/^[A-Z0-9]+\.json$/.test(name) && !isReservedName(prefix), iso2 + ': safe file name ' + name)) continue;
      const size = fs.statSync(file).size;
      check(size <= MAX_FILE, iso2 + '/' + name + ' is over 15MB');
      if (size > heaviest.size) heaviest = { size, file: iso2 + '/' + name };
      const data = readJSON(file);
      check(data.country_code === iso2 && data.prefix === prefix, iso2 + '/' + name + ': header matches its path');
      check(JSON.stringify(data.fields) === JSON.stringify(LOOKUP_FIELDS), iso2 + '/' + name + ': fields are the documented ones');
      check(countryIndex.prefixes[prefix] === data.rows.length, iso2 + '/' + name + ': row count matches _index.json');
      for (const row of data.rows) {
        if (normalizeCode(row[0]).slice(0, entry.prefix_length) !== prefix) {
          check(false, iso2 + '/' + name + ': code ' + row[0] + ' is in the wrong file');
          break;
        }
        const key = JSON.stringify(row);
        const left = pending.get(key);
        if (!left) { check(false, iso2 + '/' + name + ': row not in /postal-codes: ' + key.slice(0, 120)); break; }
        if (left === 1) pending.delete(key); else pending.set(key, left - 1);
        rowCount++;
      }
      files++;
    }
    check(rowCount === srcCount, iso2 + ': ' + rowCount + ' rows in lookup files, ' + srcCount + ' records in /postal-codes');
    check(pending.size === 0, iso2 + ': ' + pending.size + ' record(s) of /postal-codes missing from the lookup files');
    records += rowCount;
  }

  if (errors) { console.error('\n' + errors + ' check(s) failed.'); process.exit(1); }
  console.log('validate-postal-lookup: ' + records + ' records in ' + files + ' files match /postal-codes. Heaviest file: '
    + heaviest.file + ' (' + Math.round(heaviest.size / 1000) + ' KB).');
}

main();
