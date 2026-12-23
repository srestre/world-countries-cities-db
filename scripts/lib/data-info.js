'use strict';
/*
 * data-info.js - keeps metadata/data-info.json, the machine-readable answer to
 * "how fresh is this data?". Every builder stamps its own section (source,
 * license, date of the run and totals) right after writing its files, so the
 * dates cannot drift from the data. Other sections are left untouched.
 *
 * Usage: updateDataInfo(ROOT, 'postal_codes', { source, license, countries, records })
 *
 * SPDX-License-Identifier: MIT
 */

const fs = require('fs');
const path = require('path');

// UTC date (YYYY-MM-DD) so the stamp does not depend on the machine's time zone.
function today() {
  return new Date().toISOString().slice(0, 10);
}

function updateDataInfo(root, key, entry) {
  const file = path.join(root, 'metadata', 'data-info.json');
  // A broken file must stop the build: silently starting from {} would erase
  // the sections owned by the other builders.
  const info = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
  info[key] = Object.assign({}, entry, { updated: entry.updated || today() });
  const sorted = {};
  for (const k of Object.keys(info).sort()) sorted[k] = info[k];
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(sorted), 'utf8');
  return sorted;
}

module.exports = { updateDataInfo, today };
