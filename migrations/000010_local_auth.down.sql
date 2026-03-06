-- Rollback 000010
ALTER TABLE users DROP COLUMN IF EXISTS password_hash;
