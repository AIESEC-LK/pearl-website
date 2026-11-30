-- PEARL 2027 registrations. Written for SQLite; see README for moving to another database.
-- Applied automatically when the app first opens the database.

CREATE TABLE IF NOT EXISTS registrations (
  id                INTEGER PRIMARY KEY AUTOINCREMENT,
  reference         TEXT    NOT NULL UNIQUE,
  access_token      TEXT    NOT NULL UNIQUE,

  full_name         TEXT    NOT NULL,
  email             TEXT    NOT NULL,
  phone             TEXT    NOT NULL,
  country           TEXT    NOT NULL,
  entity            TEXT    NOT NULL,
  role              TEXT    NOT NULL,

  dietary           TEXT    NOT NULL,
  dietary_notes     TEXT    NOT NULL DEFAULT '',
  access_notes      TEXT    NOT NULL DEFAULT '',
  emergency_name    TEXT    NOT NULL,
  emergency_phone   TEXT    NOT NULL,
  needs_invitation  INTEGER NOT NULL DEFAULT 0 CHECK (needs_invitation IN (0, 1)),
  consented_at      TEXT    NOT NULL,

  -- Fee at the time of registration, in the smallest currency unit
  amount_cents      INTEGER NOT NULL CHECK (amount_cents > 0),
  currency          TEXT    NOT NULL,

  status            TEXT    NOT NULL DEFAULT 'pending_payment'
                    CHECK (status IN ('pending_payment', 'confirmed', 'cancelled')),
  created_at        TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at        TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

-- Only one confirmed place per email address
CREATE UNIQUE INDEX IF NOT EXISTS registrations_confirmed_email
  ON registrations (email) WHERE status = 'confirmed';

-- One row per checkout attempt. No card data is ever stored.
CREATE TABLE IF NOT EXISTS payments (
  id                    INTEGER PRIMARY KEY AUTOINCREMENT,
  registration_id       INTEGER NOT NULL REFERENCES registrations (id),
  provider              TEXT    NOT NULL,
  provider_checkout_id  TEXT    NOT NULL UNIQUE,
  amount_cents          INTEGER NOT NULL,
  currency              TEXT    NOT NULL,
  status                TEXT    NOT NULL DEFAULT 'created'
                        CHECK (status IN ('created', 'succeeded', 'failed', 'cancelled')),
  created_at            TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  updated_at            TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE INDEX IF NOT EXISTS payments_registration ON payments (registration_id);

-- Gateways resend webhooks, so each event is applied once
CREATE TABLE IF NOT EXISTS webhook_events (
  id           TEXT PRIMARY KEY,
  type         TEXT NOT NULL,
  received_at  TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
