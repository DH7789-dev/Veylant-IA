-- Migration 000002: Routing policies — rollback
DROP TABLE IF EXISTS routing_policies;
DROP FUNCTION IF EXISTS set_updated_at() CASCADE;
