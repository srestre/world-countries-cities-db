#!/usr/bin/env node
'use strict';
/*
 * check-stability.js - enforces the promise made in the README: inside a major
 * version no published data file is deleted or renamed, because people load
 * these paths straight from the CDN and a missing file breaks their site.
 *
 * It compares the working tree with the last release tag (or the ref given as
 * argument) and fails if any file under the data folders is gone. A rename
 * counts as a deletion: the old URL stops answering all the same.
 *
 * Usage: npm run check:stability            compare with the latest tag
 *        node scripts/check-stability.js v1.0.0
 *
 * Needs git and the release tags (a shallow clone without tags cannot check).
 * When a file must really go, that is a new major version: say so in
 * CHANGELOG.md and run the check against the new baseline.
 *
 * SPDX-License-Identifier: MIT
 */

const { execFileSync } = require('child_process');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DATA_DIRS = [
  'airports', 'bundles', 'countries', 'flat-cities', 'large-countries', 'latam', 'metadata',
  'postal-codes', 'postal-codes-detail', 'postal-lookup', 'postal-zones', 'regions', 'subregions',
];

function git(args) {
  return execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 256 * 1024 * 1024 });
}

function main() {
  let base = process.argv[2];
  if (!base) {
    try { base = git(['describe', '--tags', '--abbrev=0']).trim(); } catch (e) {
      console.error('ERROR: no release tag found. Fetch the tags (git fetch --tags) or pass a ref.');
      process.exit(2);
    }
  }
  // Folders that did not exist at the baseline cannot have lost anything.
  const tracked = new Set(git(['ls-tree', '--name-only', base]).split('\n').filter(Boolean));
  const dirs = DATA_DIRS.filter((d) => tracked.has(d));
  // --no-renames: a moved file must show up as a deletion of the old path.
  const out = git(['diff', '--name-only', '--no-renames', '--diff-filter=D', base, '--', ...dirs]);
  const gone = out.split('\n').filter(Boolean);
  if (gone.length) {
    console.error('FAIL: ' + gone.length + ' published file(s) deleted or renamed since ' + base + ':');
    for (const f of gone.slice(0, 50)) console.error('  ' + f);
    if (gone.length > 50) console.error('  ... and ' + (gone.length - 50) + ' more');
    console.error('\nKeep the old file (frozen) and list it as deprecated in CHANGELOG.md, or release a new major version.');
    process.exit(1);
  }
  console.log('check-stability: no published file deleted or renamed since ' + base + '.');
}

main();
