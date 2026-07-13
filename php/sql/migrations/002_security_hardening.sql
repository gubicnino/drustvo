-- Migracija: doda zaščito pred grobo silo (rate limiting) in preklic žetonov
-- ob spremembi gesla. Zaženi na OBSTOJEČI bazi (nove namestitve dobijo to že
-- v schema.sql):
--   mysql -u UPORABNIK -p IME_BAZE < sql/migrations/002_security_hardening.sql

ALTER TABLE users
  ADD COLUMN password_changed_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP AFTER role;

CREATE TABLE IF NOT EXISTS login_attempts (
  id           INT UNSIGNED NOT NULL AUTO_INCREMENT,
  ip_hash      CHAR(64)     NOT NULL,
  username     VARCHAR(60)  NOT NULL,
  attempted_at DATETIME     NOT NULL,
  PRIMARY KEY (id),
  KEY idx_lookup (ip_hash, attempted_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
