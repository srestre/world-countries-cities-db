'use strict';
/*
 * flat.js - builds the flat city list of one country (/flat-cities/<ISO2>),
 * the file meant for a country -> city dropdown: names only, deduplicated and
 * sorted with Spanish collation.
 *
 * SPDX-License-Identifier: MIT
 */

const collator = new Intl.Collator('es', { sensitivity: 'accent' });

function flatCities(rawCountry) {
  const seen = new Map();
  for (const s of (rawCountry.states || [])) {
    for (const ci of (s.cities || [])) {
      const name = String(ci.name || '').trim();
      if (!name) continue;
      const key = name.toLocaleLowerCase('es');
      if (!seen.has(key)) seen.set(key, name);
    }
  }
  // The source lists no cities at all for 27 small territories (Gibraltar,
  // Macau, Vatican City...). An empty list leaves a dropdown with nothing to
  // pick, so the list falls back to the capital the same source gives for that
  // territory. The few without a capital (Antarctica...) stay empty.
  if (!seen.size) {
    const capital = String(rawCountry.capital || '').trim();
    return capital ? [capital] : [];
  }
  return Array.from(seen.values()).sort((a, b) => collator.compare(a, b));
}

module.exports = { flatCities };
