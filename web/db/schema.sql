-- ezShell : schéma Postgres. Idempotent.
-- On NE stocke PAS : query, context, commande générée. Seulement des compteurs.

CREATE TABLE IF NOT EXISTS devices (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  token_hash    text NOT NULL UNIQUE,            -- HMAC-SHA256(token, TOKEN_PEPPER)
  user_id       text NULL,                       -- renseigné quand l'appareil est lié à un compte
  ip_hash       text NOT NULL,                   -- limite d'enregistrements uniquement
  revoked_at    timestamptz NULL,
  created_at    timestamptz NOT NULL DEFAULT now(),
  last_seen_at  timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS devices_ip_created_idx ON devices (ip_hash, created_at);

-- Flux d'autorisation d'appareil pour lier le CLI à un compte.
CREATE TABLE IF NOT EXISTS device_codes (
  device_code_hash text PRIMARY KEY,
  user_code        text NOT NULL UNIQUE,
  device_id        uuid NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
  user_id          text NULL,
  status           text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','denied','expired')),
  expires_at       timestamptz NOT NULL
);

CREATE TABLE IF NOT EXISTS usage_daily (
  subject_type text NOT NULL CHECK (subject_type IN ('device','user','global')),
  subject_id   text NOT NULL,
  day          date NOT NULL,
  count        integer NOT NULL DEFAULT 0,
  PRIMARY KEY (subject_type, subject_id, day)
);

CREATE TABLE IF NOT EXISTS rate_hits (
  subject_id   text NOT NULL,
  window_start timestamptz NOT NULL,
  count        integer NOT NULL DEFAULT 0,
  PRIMARY KEY (subject_id, window_start)
);

CREATE TABLE IF NOT EXISTS settings (
  key   text PRIMARY KEY,
  value text NOT NULL
);

DELETE FROM settings
WHERE key IN ('limit.anonymous', 'limit.free', 'anonymous_limit', 'free_limit');

-- ---------------------------------------------------------------------------
-- v2 : comptes, authentification et mesure.
-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS users (
  id                   text PRIMARY KEY,                 -- uuid en texte (devices.user_id est de type text)
  email                text NULL,                        -- vérifié par OAuth ou lien magique
  github_id            text NULL,
  github_login         text NULL,
  role                 text NOT NULL DEFAULT 'user' CHECK (role IN ('user','admin')),
  plan                 text NOT NULL DEFAULT 'free' CHECK (plan = 'free'),
  status               text NOT NULL DEFAULT 'active' CHECK (status IN ('active','banned')),
  created_at           timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX IF NOT EXISTS users_email_idx ON users (lower(email)) WHERE email IS NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS users_github_idx ON users (github_id) WHERE github_id IS NOT NULL;

DO $$ BEGIN
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema=current_schema() AND table_name='users' AND column_name='plan') THEN
    ALTER TABLE users ADD COLUMN plan text NOT NULL DEFAULT 'free';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='users' AND column_name='role') THEN
    ALTER TABLE users ADD COLUMN role text NOT NULL DEFAULT 'user';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='users' AND column_name='newsletter_opt_in') THEN
    ALTER TABLE users ADD COLUMN newsletter_opt_in boolean NOT NULL DEFAULT false;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'devices_user_fk') THEN
    ALTER TABLE devices ADD CONSTRAINT devices_user_fk FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL;
  END IF;
END $$;

-- Les anciens comptes payants deviennent des comptes standards. Les compteurs de usage_daily restent inchangés.
ALTER TABLE users DROP CONSTRAINT IF EXISTS users_plan_check;
UPDATE users SET plan = 'free' WHERE plan IS DISTINCT FROM 'free';
ALTER TABLE users
  DROP COLUMN IF EXISTS plan_started_at,
  DROP COLUMN IF EXISTS plan_expires_at,
  DROP COLUMN IF EXISTS daily_used,
  DROP COLUMN IF EXISTS daily_reset_at,
  DROP COLUMN IF EXISTS daily_limit_override,
  DROP COLUMN IF EXISTS override_expires_at;
ALTER TABLE users ADD CONSTRAINT users_plan_check CHECK (plan = 'free');
ALTER TABLE devices
  DROP COLUMN IF EXISTS daily_used,
  DROP COLUMN IF EXISTS daily_reset_at;

CREATE TABLE IF NOT EXISTS waitlist (
  email       text PRIMARY KEY,
  source      text NOT NULL DEFAULT 'landing',
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- Journal d'audit pour la console admin (suspension, paramètres, interrupteur d'urgence)
CREATE TABLE IF NOT EXISTS audit_logs (
  id          bigserial PRIMARY KEY,
  at          timestamptz NOT NULL DEFAULT now(),
  actor_id    text NOT NULL,
  actor_email text NULL,
  action      text NOT NULL,
  target_id   text NULL,
  details     jsonb NOT NULL DEFAULT '{}'::jsonb
);
CREATE INDEX IF NOT EXISTS audit_logs_at_idx ON audit_logs (at);

-- ─── Hexclave (ex Stack Auth) ───────────────────────────────────────────────
-- L'identité (GitHub, Google, lien magique) et les sessions vivent chez Hexclave.
-- `users` reste la table de référence pour les appareils, quotas, rôle et suspension ;
-- auth_user_id relie une ligne à l'utilisateur Hexclave (renseigné à la première connexion :
-- les comptes existants sont rattachés par identifiant GitHub ou par e-mail vérifié).
ALTER TABLE users ADD COLUMN IF NOT EXISTS auth_user_id text UNIQUE;

-- Anciens systèmes d'auth (maison, puis Better Auth, remplacé par Hexclave) : sessions et liens éphémères uniquement.
-- Les utilisateurs se reconnectent une fois ; users.github_id suffit à retrouver les comptes GitHub.
DROP TABLE IF EXISTS session, account, verification, web_sessions, login_tokens;
ALTER TABLE users
  DROP COLUMN IF EXISTS name,
  DROP COLUMN IF EXISTS email_verified,
  DROP COLUMN IF EXISTS image,
  DROP COLUMN IF EXISTS updated_at;

-- Mesure d'usage. AUCUN contenu : ni requête, ni contexte, ni commande, ni réponse.
-- fingerprint = HMAC(pepper, forme normalisée de la demande) : sert uniquement à compter les doublons.
CREATE TABLE IF NOT EXISTS ask_metrics (
  id                bigserial PRIMARY KEY,
  at                timestamptz NOT NULL DEFAULT now(),
  tier              text NOT NULL CHECK (tier IN ('anonymous','free')),
  mode              text NOT NULL,
  outcome           text NOT NULL,
  prompt_tokens     integer NULL,
  completion_tokens integer NULL,
  latency_ms        integer NULL,
  fingerprint       text NULL
);
ALTER TABLE ask_metrics DROP CONSTRAINT IF EXISTS ask_metrics_tier_check;
UPDATE ask_metrics SET tier = 'free' WHERE tier NOT IN ('anonymous', 'free');
ALTER TABLE ask_metrics ADD CONSTRAINT ask_metrics_tier_check CHECK (tier IN ('anonymous','free'));
CREATE INDEX IF NOT EXISTS ask_metrics_at_idx ON ask_metrics (at);
