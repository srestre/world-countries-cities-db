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
(234, 'United States Minor Outlying Islands', 'Islas Ultramarinas Menores de Estados Unidos', 'UM', 'UMI', 'Americas', 'América', 'Northern America', 'Norteamérica', NULL, 'USD', 19.3, 166.633333, '🇺🇲');

INSERT INTO states (id, name, native, country_id, country_code, state_code, type, type_es, latitude, longitude) VALUES
(5212, 'Baker Island', 'Baker Island', 234, 'UM', '81', 'island', 'isla', 0.1936266, -176.476908),
(5213, 'Howland Island', 'Howland Island', 234, 'UM', '84', 'island', 'isla', 0.8113219, -176.6182736),
(5214, 'Jarvis Island', 'Jarvis Island', 234, 'UM', '86', 'island', 'isla', -0.3743503, -159.9967206),
(5215, 'Johnston Atoll', 'Johnston Atoll', 234, 'UM', '67', 'island', 'isla', 16.7295035, -169.5336477),
(5216, 'Kingman Reef', 'Kingman Reef', 234, 'UM', '89', 'island', 'isla', 6.383333, -162.416667),
(5217, 'Midway Islands', 'Midway Islands', 234, 'UM', '71', 'island', 'isla', 28.2072168, -177.3734926),
(5218, 'Navassa Island', 'Navassa Island', 234, 'UM', '76', 'island', 'isla', 18.4100689, -75.0114612),
(5219, 'Palmyra Atoll', 'Palmyra atoll', 234, 'UM', '95', 'island', 'isla', 5.8885026, -162.0786656),
(5220, 'Wake Island', 'Wake Island', 234, 'UM', '79', 'island', 'isla', 19.279619, 166.6499348);

