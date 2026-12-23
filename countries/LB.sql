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
(121, 'Lebanon', 'Líbano', 'LB', 'LBN', 'Asia', 'Asia', 'Western Asia', 'Asia Occidental', 'Beirut', 'LBP', 33.83333333, 35.83333333, '🇱🇧');

INSERT INTO states (id, name, native, country_id, country_code, state_code, type, type_es, latitude, longitude) VALUES
(2285, 'Akkar', 'الحبار', 121, 'LB', 'AK', 'governorate', 'gobernación', 34.5555009, 36.2016453),
(2283, 'Baalbek-Hermel', 'بيل هيرميل', 121, 'LB', 'BH', 'governorate', 'gobernación', 34.168333, 36.3134617),
(2286, 'Beirut', 'بير', 121, 'LB', 'BA', 'governorate', 'gobernación', 33.8886106, 35.4954772),
(2287, 'Beqaa', 'البقاع', 121, 'LB', 'BI', 'governorate', 'gobernación', 33.6746204, 35.8333757),
(2282, 'Mount Lebanon', 'جبل لبنان', 121, 'LB', 'JL', 'governorate', 'gobernación', 34.29, 36.092),
(2288, 'Nabatieh', 'ناباتيه', 121, 'LB', 'NA', 'governorate', 'gobernación', 33.3771693, 35.4838293),
(2284, 'North', 'شمال', 121, 'LB', 'AS', 'governorate', 'gobernación', 34.29, 36.092),
(2281, 'South', 'جنوب', 121, 'LB', 'JA', 'governorate', 'gobernación', 33.55, 35.38333333);

INSERT INTO cities (id, name, state_id, country_id, latitude, longitude) VALUES
(65939, 'Caza de Aakkar', 2285, 121, 34.53333, 36.16667),
(165166, 'Aarsâl', 2283, 121, 34.17944, 36.42083),
(65933, 'Baalbek', 2283, 121, 34.00583, 36.21806),
(65941, 'Caza de Baalbek', 2283, 121, 34.09822, 36.27157),
(165167, 'Chmistâr', 2283, 121, 33.96472, 36.0175),
(165168, 'El Hermel', 2283, 121, 34.39417, 36.38472),
(65936, 'Beirut', 2286, 121, 33.89332, 35.50157),
(65951, 'Ra’s Bayrūt', 2286, 121, 33.9, 35.48333),
(65930, 'Aanjar', 2287, 121, 33.72778, 35.93111),
(65955, 'Zahlé', 2287, 121, 33.84675, 35.90203),
(165165, 'Aley', 2282, 121, 33.80528, 35.6),
(65932, 'Baabda', 2282, 121, 33.83389, 35.54417),
(165170, 'Beït ed Dîne', 2282, 121, 33.69417, 35.58083),
(65937, 'Bhamdoun', 2282, 121, 33.795, 35.65111),
(65938, 'Bhamdoûn el Mhatta', 2282, 121, 33.80861, 35.65972),
(65947, 'Byblos', 2282, 121, 34.12111, 35.64806),
(65940, 'Caza de Baabda', 2282, 121, 33.84592, 35.66791),
(65948, 'Jounieh', 2282, 121, 33.98083, 35.61778),
(65931, 'Ain Ebel', 2288, 121, 33.11023, 35.40251),
(65942, 'Caza de Bent Jbaïl', 2288, 121, 33.15964, 35.41137),
(65943, 'Caza de Nabatîyé', 2288, 121, 33.39435, 35.44483),
(65946, 'Habboûch', 2288, 121, 33.40729, 35.48169),
(165171, 'Hasbaya', 2288, 121, 33.39778, 35.685),
(65949, 'Marjayoun', 2288, 121, 33.36028, 35.59111),
(65950, 'Nabatîyé et Tahta', 2288, 121, 33.37889, 35.48389),
(165169, 'Amioûn', 2284, 121, 34.3, 35.80889),
(65934, 'Batroûn', 2284, 121, 34.25528, 35.65806),
(65935, 'Bsharri', 2284, 121, 34.25083, 36.01056),
(65953, 'Tripoli', 2284, 121, 34.43352, 35.84415),
(165173, 'Zghartā', 2284, 121, 34.39739, 35.89493),
(65944, 'En Nâqoûra', 2281, 121, 33.11806, 35.13972),
(65945, 'Ghazieh', 2281, 121, 33.5175, 35.36889),
(165172, 'Jezzine', 2281, 121, 33.54167, 35.58444),
(65952, 'Sidon', 2281, 121, 33.55751, 35.37148),
(65954, 'Tyre', 2281, 121, 33.27333, 35.19389);
