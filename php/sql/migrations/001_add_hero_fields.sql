-- Migracija: doda urejevalna polja za hero sekcijo domače strani.
-- Zaženi samo, če imaš OBSTOJEČO bazo (nove namestitve dobijo ta polja že v schema.sql).
--   mysql -u UPORABNIK -p IME_BAZE < sql/migrations/001_add_hero_fields.sql

-- Opomba: MySQL (za razliko od MariaDB) ne pozna ADD COLUMN IF NOT EXISTS.
-- Če stolpci že obstajajo, ALTER spodaj vrne napako "Duplicate column name" — to je varno prezreti.
ALTER TABLE society
  ADD COLUMN hero_eyebrow VARCHAR(160) NOT NULL DEFAULT '' AFTER facebook,
  ADD COLUMN hero_title   VARCHAR(255) NOT NULL DEFAULT '' AFTER hero_eyebrow,
  ADD COLUMN hero_lead    VARCHAR(500) NOT NULL DEFAULT '' AFTER hero_title;

UPDATE society SET
  hero_eyebrow = 'Planinsko društvo na tromeji treh dežel',
  hero_title   = 'Skupaj odkrivamo lepote gora in narave.',
  hero_lead    = 'Vodeni pohodi, izleti in družabni dogodki za vse generacije – od lahkih sprehodov po gričevnatem Goričkem do vzponov na najvišje slovenske vrhove.'
WHERE id = 1 AND hero_title = '';
