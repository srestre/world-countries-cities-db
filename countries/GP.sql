CREATE TABLE IF NOT EXISTS countries (
  id INTEGER PRIMARY KEY, name VARCHAR(100), name_es VARCHAR(100), iso2 CHAR(2), iso3 CHAR(3),
  region VARCHAR(100), region_es VARCHAR(100), subregion VARCHAR(100), subregion_es VARCHAR(100),
  capital VARCHAR(100), currency VARCHAR(255), latitude DECIMAL(10,8), longitude DECIMAL(11,8), emoji VARCHAR(16)
);
CREATE TABLE IF NOT EXISTS states (
  id INTEGER PRIMARY KEY, name VARCHAR(255), native VARCHAR(255), country_id INTEGER, country_code CHAR(2),
  state_code VARCHAR(10), type VARCHAR(191), type_es VARCHAR(191), latitude DECIMAL(10,8), longitude DECIMAL(11,8)
);
CREATE TABLE IF NOT EXISTS cities (
  id INTEGER PRIMARY KEY, name VARCHAR(255), state_id INTEGER, country_id INTEGER,
  latitude DECIMAL(10,8), longitude DECIMAL(11,8)
);

INSERT INTO countries (id, name, name_es, iso2, iso3, region, region_es, subregion, subregion_es, capital, currency, latitude, longitude, emoji) VALUES
(88, 'Guadeloupe', 'Guadalupe', 'GP', 'GLP', 'Americas', 'América', 'Caribbean', 'Caribe', 'Basse-Terre', 'EUR', 16.25, -61.583333, '🇬🇵');

INSERT INTO states (id, name, native, country_id, country_code, state_code, type, type_es, latitude, longitude) VALUES
(5384, 'Basse-Terre', 'Basse-Terre', 88, 'GP', '01', 'district', 'distrito', 16.0000778, -61.7333373),
(5385, 'Pointe-à-Pitre', 'Pointe-à-Pitre', 88, 'GP', '02', 'district', 'distrito', 16.2408636, -61.5334077);

INSERT INTO cities (id, name, state_id, country_id, latitude, longitude) VALUES
(154948, 'Baie-Mahault', 5384, 88, 16.2675, -61.58694444),
(154949, 'Baillif', 5384, 88, 16.0497331, -61.7570591),
(154950, 'Basse-Terre', 5384, 88, 15.9991631, -61.749981),
(154951, 'Bouillante', 5384, 88, 16.1386937, -61.7989897),
(154952, 'Capesterre-Belle-Eau', 5384, 88, 16.0425, -61.56472222),
(154953, 'Deshaies', 5384, 88, 16.3193605, -61.8242578),
(154954, 'Gourbeyre', 5384, 88, 16.0056595, -61.7302387),
(154955, 'Goyave', 5384, 88, 16.13333333, -61.57166667),
(154956, 'Lamentin', 5384, 88, 16.27166667, -61.63277778),
(154957, 'Petit-Bourg', 5384, 88, 16.19138889, -61.59027778),
(154958, 'Pointe-Noire', 5384, 88, 16.2270277, -61.8063122),
(154959, 'Saint-Claude', 5384, 88, 16.0405744, -61.7364873),
(154960, 'Sainte-Rose', 5384, 88, 16.2937252, -61.7659576),
(154961, 'Terre-de-Bas', 5384, 88, 15.8554196, -61.653292),
(154962, 'Terre-de-Haut', 5384, 88, 15.8580376, -61.6096098),
(154963, 'Trois-Rivières', 5384, 88, 15.97638889, -61.64472222),
(154964, 'Vieux-Fort', 5384, 88, 15.9607038, -61.7135177),
(154965, 'Vieux-Habitants', 5384, 88, 16.0846618, -61.7993923),
(154967, 'Anse-Bertrand', 5385, 88, 16.4668181, -61.5521768),
(154968, 'Capesterre-de-Marie-Galante', 5385, 88, 15.9176399, -61.2707786),
(154971, 'Grand-Bourg', 5385, 88, 15.908538, -61.3340618),
(154969, 'La Désirade', 5385, 88, 16.2584545, -61.1490279),
(154970, 'Le Gosier', 5385, 88, 16.20555556, -61.49194444),
(154973, 'Le Moule', 5385, 88, 16.33111111, -61.34361111),
(154966, 'Les Abymes', 5385, 88, 16.27055556, -61.50472222),
(154972, 'Morne-à-l''Eau', 5385, 88, 16.33194444, -61.45694444),
(154974, 'Petit-Canal', 5385, 88, 16.37888889, -61.49),
(154975, 'Pointe-à-Pitre', 5385, 88, 16.2331304, -61.5623485),
(154976, 'Port-Louis', 5385, 88, 16.4201282, -61.5703989),
(154977, 'Saint-François', 5385, 88, 16.2783495, -61.3362498),
(154978, 'Saint-Louis', 5385, 88, 15.9653589, -61.355625),
(154979, 'Sainte-Anne', 5385, 88, 16.22555556, -61.38611111);
