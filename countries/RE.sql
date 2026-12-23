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
(180, 'Reunion', 'Reunión', 'RE', 'REU', 'Africa', 'África', 'Eastern Africa', 'África Oriental', 'Saint-Denis', 'EUR', -21.15, 55.5, '🇷🇪');

INSERT INTO states (id, name, native, country_id, country_code, state_code, type, type_es, latitude, longitude) VALUES
(5436, 'Saint-Benoît', 'Saint-Benoît', 180, 'RE', '01', 'district', 'distrito', -21.0810433, 55.6028127),
(5437, 'Saint-Denis', 'Saint-Denis', 180, 'RE', '02', 'district', 'distrito', -20.8799889, 55.448137),
(5438, 'Saint-Paul', 'Saint-Paul', 180, 'RE', '03', 'district', 'distrito', -21.0006099, 55.2771585),
(5439, 'Saint-Pierre', 'Saint-Pierre', 180, 'RE', '04', 'district', 'distrito', -21.2377437, 55.4899764);

INSERT INTO cities (id, name, state_id, country_id, latitude, longitude) VALUES
(155014, 'Bras-Panon', 5436, 180, -21.0315816, 55.5441634),
(155015, 'La Plaine-des-Palmistes', 5436, 180, -21.135, 55.62555556),
(155016, 'Saint-André', 5436, 180, -20.96055556, 55.65055556),
(155017, 'Saint-Benoît', 5436, 180, -21.03388889, 55.71277778),
(155018, 'Sainte-Rose', 5436, 180, -21.12722222, 55.79222222),
(155019, 'Salazie', 5436, 180, -21.0275, 55.54),
(155020, 'Saint-Denis', 5437, 180, -20.9645672, 55.418353),
(155021, 'Sainte-Marie', 5437, 180, -20.89694444, 55.54916667),
(155022, 'Sainte-Suzanne', 5437, 180, -20.90555556, 55.60722222),
(155024, 'La Possession', 5438, 180, -20.92638889, 55.33583333),
(155023, 'Le Port', 5438, 180, -20.9459981, 55.2625839),
(155027, 'Les Trois-Bassins', 5438, 180, -21.1138065, 55.2553467),
(155025, 'Saint-Leu', 5438, 180, -21.1815374, 55.2607553),
(155026, 'Saint-Paul', 5438, 180, -21.00972222, 55.26972222),
(155029, 'Cilaos', 5439, 180, -21.13527778, 55.47111111),
(155030, 'Entre-Deux', 5439, 180, -21.2107387, 55.4112594),
(155031, 'L''Étang-Salé', 5439, 180, -21.2347408, 55.3163686),
(155037, 'Le Tampon', 5439, 180, -21.27805556, 55.51527778),
(155028, 'Les Avirons', 5439, 180, -21.2018683, 55.3216609),
(155032, 'Petite-Île', 5439, 180, -21.3329678, 55.5294205),
(155033, 'Saint-Joseph', 5439, 180, -21.37861111, 55.61916667),
(155034, 'Saint-Louis', 5439, 180, -21.28666667, 55.40916667),
(155035, 'Saint-Philippe', 5439, 180, -21.35944444, 55.76777778),
(155036, 'Saint-Pierre', 5439, 180, -21.34194444, 55.47777778);
