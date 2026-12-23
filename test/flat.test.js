'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { flatCities } = require('../scripts/lib/flat.js');

test('flatCities deduplicates across states and sorts with Spanish collation', () => {
  const c = { capital: 'Bogotá', states: [
    { cities: [{ name: 'Zipaquirá' }, { name: 'Ábrego' }] },
    { cities: [{ name: 'zipaquirá' }, { name: ' Medellín ' }, { name: '' }] },
  ] };
  assert.deepStrictEqual(flatCities(c), ['Ábrego', 'Medellín', 'Zipaquirá']);
});

test('flatCities falls back to the capital when the source has no cities', () => {
  assert.deepStrictEqual(flatCities({ capital: 'Gibraltar', states: [] }), ['Gibraltar']);
  assert.deepStrictEqual(flatCities({ capital: 'The Valley', states: [{ cities: [] }] }), ['The Valley']);
});

test('flatCities stays empty without cities and without a capital', () => {
  assert.deepStrictEqual(flatCities({ capital: null, states: [] }), []);
  assert.deepStrictEqual(flatCities({}), []);
});

test('flatCities does not add the capital when there are cities', () => {
  const c = { capital: 'Capital', states: [{ cities: [{ name: 'Other' }] }] };
  assert.deepStrictEqual(flatCities(c), ['Other']);
});
