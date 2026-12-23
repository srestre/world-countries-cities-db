'use strict';
const test = require('node:test');
const assert = require('node:assert');
const {
  LOOKUP_FIELDS, normalizeCode, isReservedName, toRow, rowBytes, choosePrefixLength, bucketize,
} = require('../scripts/lib/postal-lookup.js');

const rec = (postal_code, place) => ({
  country_code: 'XX', country_name: 'X', country_name_es: 'X', postal_code, place,
  admin1: null, admin1_code: null, admin2: null, admin2_code: null, admin3: null, admin3_code: null,
  latitude: 1.5, longitude: -2.5, accuracy: 4, slug: place.toLowerCase(),
});
const row = (code, place) => toRow(rec(code, place));

test('LOOKUP_FIELDS drops only the three country fields and starts with the code', () => {
  assert.strictEqual(LOOKUP_FIELDS.length, 12);
  assert.strictEqual(LOOKUP_FIELDS[0], 'postal_code');
  assert.strictEqual(LOOKUP_FIELDS[1], 'place');
  assert.ok(!LOOKUP_FIELDS.some((f) => f.startsWith('country_')));
});

test('normalizeCode ignores case, spaces and punctuation', () => {
  assert.strictEqual(normalizeCode('sw1a 1aa'), 'SW1A1AA');
  assert.strictEqual(normalizeCode('00-001'), '00001');
  assert.strictEqual(normalizeCode('1000-001'), '1000001');
  assert.strictEqual(normalizeCode(null), '');
});

test('toRow keeps every non-country value in LOOKUP_FIELDS order', () => {
  const r = rec('110111', 'Bogotá');
  const out = toRow(r);
  LOOKUP_FIELDS.forEach((f, i) => assert.strictEqual(out[i], r[f]));
});

test('isReservedName flags the names Windows cannot create', () => {
  for (const n of ['CON', 'PRN', 'AUX', 'NUL', 'COM1', 'LPT9']) assert.ok(isReservedName(n), n);
  for (const n of ['CO', 'CONS', 'COM', 'A1']) assert.ok(!isReservedName(n), n);
});

test('choosePrefixLength returns the shortest prefix that fits the target', () => {
  const rows = [];
  for (let i = 0; i < 100; i++) rows.push(row(String(10000 + i), 'Place ' + i));
  const one = rowBytes(rows[0]);
  assert.strictEqual(choosePrefixLength(rows, one * 200), 1); // everything in one file
  assert.strictEqual(choosePrefixLength(rows, one * 12), 4);  // ten rows per file
});

test('choosePrefixLength stops at the full code when one code is too heavy', () => {
  const rows = [];
  for (let i = 0; i < 50; i++) rows.push(row('999', 'Place ' + i));
  assert.strictEqual(choosePrefixLength(rows, 10), 3);
});

test('bucketize groups by normalized prefix and orders prefixes and rows', () => {
  const rows = [row('B2 2', 'Zeta'), row('a1-1', 'Uno'), row('A1 0', 'Cero'), row('A1 0', 'Antes'), row('B', 'Corto')];
  const buckets = bucketize(rows, 2);
  assert.deepStrictEqual([...buckets.keys()], ['A1', 'B', 'B2']);
  assert.deepStrictEqual(buckets.get('A1').map((r) => r[1]), ['Antes', 'Cero', 'Uno']);
  assert.deepStrictEqual(buckets.get('B').map((r) => r[0]), ['B']); // shorter than the prefix: own file
});

test('bucketize keeps every row exactly once', () => {
  const rows = [];
  for (let i = 0; i < 500; i++) rows.push(row(String(1000 + (i % 97)), 'P' + i));
  let total = 0;
  for (const b of bucketize(rows, 3).values()) total += b.length;
  assert.strictEqual(total, rows.length);
});

test('bucketize rejects a code with nothing to build a file name from', () => {
  assert.throws(() => bucketize([row('--', 'Nada')], 2), /without letters or digits/);
});
