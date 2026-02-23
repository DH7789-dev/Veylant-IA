-- Migration 000009 rollback: remove the global module-level feature flag defaults.
DELETE FROM feature_flags
WHERE tenant_id IS NULL
  AND name IN ('pii_enabled', 'routing_enabled', 'billing_enabled');
