'use strict';
/*
 * postal-lookup.js - pure helpers for /postal-lookup, the light way to resolve
 * ONE postal code. The country files under /postal-codes weigh up to 14 MB; a
 * page that only needs "what is 110111?" should not download them. Here every
 * country is cut by the first characters of the code, so a lookup fetches a
 * file of a few hundred KB at most.
 *
 * Rows are positional arrays (see LOOKUP_FIELDS) instead of objects: repeating
 * the 12 key names in 3.2 million records would more than double the size.
 *
 * SPDX-License-Identifier: MIT
 */

const { POSTAL_COLS } = require('./postal.js');

// Constant inside a country: they go once in the file header, not in each row.
const COUNTRY_FIELDS = ['country_code', 'country_name', 'country_name_es'];
const LOOKUP_FIELDS = POSTAL_COLS.filter((c) => !COUNTRY_FIELDS.includes(c));

// Size aimed at for the heaviest file of a country when its prefix length is
// chosen. Measured on the December 2026 data: 300 KB gives about 13,600 files
// in total; 200 KB gives 23,700 files and 400 KB only saves a third of them.
const TARGET_BYTES = 300 * 1000;

// Names Windows refuses to create whatever the extension: a clone would fail.
const RESERVED = /^(CON|PRN|AUX|NUL|COM[0-9]|LPT[0-9])$/;

// "sw1a 1aa", "SW1A-1AA" and "SW1A1AA" are the same code for a lookup. File
// names are built from this form, so they only contain A-Z and 0-9.
function normalizeCode(code) {
  return String(code == null ? '' : code).toUpperCase().replace(/[^A-Z0-9]/g, '');
}

function isReservedName(name) {
  return RESERVED.test(name);
}

function toRow(record) {
  return LOOKUP_FIELDS.map((f) => (record[f] === undefined ? null : record[f]));
}

function rowBytes(row) {
  return Buffer.byteLength(JSON.stringify(row)) + 1; // +1 for the comma
}

// Smallest prefix length whose heaviest file stays within targetBytes. When
// even the full code is not enough (one code with thousands of places) the
// full length is the best that can be done.
function choosePrefixLength(rows, targetBytes) {
  const target = targetBytes || TARGET_BYTES;
  const codes = rows.map((r) => normalizeCode(r[0]));
  const sizes = rows.map(rowBytes);
  let maxLen = 1;
  for (const c of codes) if (c.length > maxLen) maxLen = c.length;
  for (let len = 1; len <= maxLen; len++) {
    const weight = new Map();
    let heaviest = 0;
    for (let i = 0; i < codes.length; i++) {
      const key = codes[i].slice(0, len);
      const w = (weight.get(key) || 0) + sizes[i];
      weight.set(key, w);
      if (w > heaviest) heaviest = w;
    }
    if (heaviest <= target) return len;
  }
  return maxLen;
}

// Plain code-unit comparison: the same order on every machine and locale, so a
// rebuild without data changes produces no diff.
function cmp(a, b) {
  return a < b ? -1 : a > b ? 1 : 0;
}

// Group rows by the first prefixLength characters of the normalized code. A
// code shorter than the prefix gets a file named after the whole code.
// Returns a Map ordered by prefix; rows inside are ordered by code, then place.
function bucketize(rows, prefixLength) {
  const keyed = rows.map((row) => {
    const code = normalizeCode(row[0]);
    if (!code) throw new Error('postal code without letters or digits: ' + JSON.stringify(row[0]));
    return { code, row, tie: JSON.stringify(row) };
  });
  keyed.sort((a, b) => cmp(a.code, b.code) || cmp(String(a.row[1]), String(b.row[1])) || cmp(a.tie, b.tie));
  const buckets = new Map();
  for (const k of keyed) {
    const prefix = k.code.slice(0, prefixLength);
    if (!buckets.has(prefix)) buckets.set(prefix, []);
    buckets.get(prefix).push(k.row);
  }
  return new Map([...buckets.entries()].sort((a, b) => cmp(a[0], b[0])));
}

module.exports = {
  LOOKUP_FIELDS, COUNTRY_FIELDS, TARGET_BYTES,
  normalizeCode, isReservedName, toRow, rowBytes, choosePrefixLength, bucketize,
};
