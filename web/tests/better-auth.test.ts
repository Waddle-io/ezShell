import { readFileSync } from "node:fs";
import type pg from "pg";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { getWebSessionUser } from "@/lib/auth";
import { getAuth, resetAuthForTests } from "@/lib/better-auth";
import { closePool } from "@/lib/db";
import { resetDb, setupEnv } from "./helpers";

// On intercepte l'envoi d'e-mail pour récupérer le lien magique.
const mailer = vi.hoisted(() => ({
  sent: [] as Array<{ email: string; url: string }>,
  failSend: false,
}));
vi.mock("@/lib/mailer", () => ({
  sendLoginEmail: async (email: string, url: string) => {
    if (mailer.failSend) throw new Error("email_delivery_failed");
    mailer.sent.push({ email, url });
  },
}));

const BASE = "http://localhost:3000";
let db: pg.Pool;

function env() {
  setupEnv({
    BETTER_AUTH_SECRET: "test-secret-0123456789abcdef0123456789abcdef",
    PUBLIC_BASE_URL: BASE,
    ADMIN_EMAILS: "boss@example.com",
  });
}

/** Parcours complet : demande du lien → clic sur le lien → cookie de session. */
async function signInWithMagicLink(email: string): Promise<{ cookie: string | null; location: string | null }> {
  mailer.sent.length = 0;
  mailer.failSend = false;
  const ask = await getAuth().handler(new Request(`${BASE}/api/auth/sign-in/magic-link`, {
    method: "POST",
    headers: { "content-type": "application/json", origin: BASE },
    body: JSON.stringify({ email, callbackURL: "/dashboard" }),
  }));
  expect(ask.status).toBe(200);
  expect(mailer.sent).toHaveLength(1);

  const verify = await getAuth().handler(new Request(mailer.sent[0].url, { headers: { origin: BASE } }));
  const cookies = verify.headers.getSetCookie().map((c) => c.split(";")[0]);
  return { cookie: cookies.length ? cookies.join("; ") : null, location: verify.headers.get("location") };
}

beforeAll(async () => { env(); db = await resetDb(); });
afterAll(async () => { await closePool(); await db.end(); });
beforeEach(async () => {
  env();
  resetAuthForTests();
  mailer.sent.length = 0;
  mailer.failSend = false;
  await db.query("TRUNCATE audit_logs, waitlist, users CASCADE");
  process.env.ADMIN_EMAILS = "boss@example.com";
});

describe("connexion par lien magique", () => {
  it("crée l'utilisateur, ouvre une session et getWebSessionUser la reconnaît", async () => {
    const { cookie, location } = await signInWithMagicLink("Alice@Example.com");
    expect(cookie).toContain("ezsh.session_token=");
    expect(location).toContain("/dashboard");

    const user = await getWebSessionUser(cookie);
    expect(user).toMatchObject({ email: "alice@example.com", role: "user", plan: "free", status: "active" });
    expect(user?.id).toBeTruthy();
    expect(user?.created_at).toBeInstanceOf(Date);

    const audit = await db.query("SELECT action FROM audit_logs ORDER BY id");
    expect(audit.rows.map((r) => r.action)).toEqual(["user_registered", "login"]);
  });

  it("promeut en admin un e-mail listé dans ADMIN_EMAILS", async () => {
    const { cookie } = await signInWithMagicLink("boss@example.com");
    expect((await getWebSessionUser(cookie))?.role).toBe("admin");
  });

  it("garde l'id et les appareils d'un compte existant", async () => {
    await db.query(
      `INSERT INTO users (id, email, email_verified) VALUES ('legacy-user-1', 'bob@example.com', true)`,
    );
    const { cookie } = await signInWithMagicLink("bob@example.com");
    const user = await getWebSessionUser(cookie);
    expect(user).toMatchObject({ id: "legacy-user-1", plan: "free" });
    expect((await db.query("SELECT count(*)::int AS n FROM users")).rows[0].n).toBe(1);
  });

  it("n'ouvre pas de session pour un compte suspendu", async () => {
    await db.query(`INSERT INTO users (id, email, status, email_verified) VALUES ('u-banned', 'eve@example.com', 'banned', true)`);
    mailer.sent.length = 0;
    await getAuth().handler(new Request(`${BASE}/api/auth/sign-in/magic-link`, {
      method: "POST",
      headers: { "content-type": "application/json", origin: BASE },
      body: JSON.stringify({ email: "eve@example.com" }),
    }));
    const verify = await getAuth().handler(new Request(mailer.sent[0].url, { headers: { origin: BASE } }));
    const cookies = verify.headers.getSetCookie().map((c) => c.split(";")[0]).join("; ");
    expect(await getWebSessionUser(cookies || null)).toBeNull();
    expect((await db.query("SELECT count(*)::int AS n FROM session")).rows[0].n).toBe(0);
  });

  it("le lien est à usage unique", async () => {
    mailer.sent.length = 0;
    await getAuth().handler(new Request(`${BASE}/api/auth/sign-in/magic-link`, {
      method: "POST",
      headers: { "content-type": "application/json", origin: BASE },
      body: JSON.stringify({ email: "once@example.com" }),
    }));
    const url = mailer.sent[0].url;
    const first = await getAuth().handler(new Request(url, { headers: { origin: BASE } }));
    const second = await getAuth().handler(new Request(url, { headers: { origin: BASE } }));
    expect(first.headers.getSetCookie().length).toBeGreaterThan(0);
    expect(second.headers.getSetCookie().length).toBe(0);
  });

  it("crée un lien qui expire après 15 minutes", async () => {
    const startedAt = Date.now();
    await getAuth().handler(new Request(`${BASE}/api/auth/sign-in/magic-link`, {
      method: "POST",
      headers: { "content-type": "application/json", origin: BASE },
      body: JSON.stringify({ email: "expiration@example.com" }),
    }));
    const expiresAt = new Date((await db.query(
      "SELECT expires_at FROM verification ORDER BY created_at DESC LIMIT 1",
    )).rows[0].expires_at).getTime();
    const remaining = expiresAt - Date.now();
    expect(remaining).toBeGreaterThan(14 * 60 * 1000);
    expect(expiresAt).toBeLessThanOrEqual(startedAt + 15 * 60 * 1000 + 5000);
  });

  it("refuse un lien expiré sans ouvrir de session", async () => {
    mailer.sent.length = 0;
    await getAuth().handler(new Request(`${BASE}/api/auth/sign-in/magic-link`, {
      method: "POST",
      headers: { "content-type": "application/json", origin: BASE },
      body: JSON.stringify({ email: "expired@example.com" }),
    }));
    expect(mailer.sent).toHaveLength(1);
    await db.query(`UPDATE verification SET expires_at = now() - interval '1 minute'`);
    const verify = await getAuth().handler(new Request(mailer.sent[0].url, { headers: { origin: BASE } }));
    expect(verify.headers.getSetCookie()).toHaveLength(0);
    expect((await db.query("SELECT count(*)::int AS n FROM session")).rows[0].n).toBe(0);
  });

  it("renvoie une erreur si l'envoi du lien échoue", async () => {
    mailer.failSend = true;
    const response = await getAuth().handler(new Request(`${BASE}/api/auth/sign-in/magic-link`, {
      method: "POST",
      headers: { "content-type": "application/json", origin: BASE },
      body: JSON.stringify({ email: "delivery-failure@example.com" }),
    }));
    expect(response.status).toBeGreaterThanOrEqual(400);
    expect(mailer.sent).toHaveLength(0);
  });
});

describe("configuration de production", () => {
  it("refuse de démarrer sans PUBLIC_BASE_URL (sinon lien magique piégeable via l'en-tête Host)", () => {
    const previous = process.env.NODE_ENV;
    const base = process.env.PUBLIC_BASE_URL;
    try {
      (process.env as Record<string, string>).NODE_ENV = "production";
      delete process.env.PUBLIC_BASE_URL;
      resetAuthForTests();
      expect(() => getAuth()).toThrow(/PUBLIC_BASE_URL/);
    } finally {
      (process.env as Record<string, string>).NODE_ENV = previous ?? "test";
      if (base) process.env.PUBLIC_BASE_URL = base;
      resetAuthForTests();
    }
  });
});

describe("connexion GitHub", () => {
  it("redirige vers GitHub avec le nouveau callback /api/auth/callback/github", async () => {
    setupEnv({ GITHUB_CLIENT_ID: "gh-id", GITHUB_CLIENT_SECRET: "gh-secret" });
    resetAuthForTests();
    const res = await getAuth().handler(new Request(`${BASE}/api/auth/sign-in/social`, {
      method: "POST",
      headers: { "content-type": "application/json", origin: BASE },
      body: JSON.stringify({ provider: "github", callbackURL: "/dashboard" }),
    }));
    expect(res.status).toBe(200);
    const { url } = (await res.json()) as { url: string };
    const target = new URL(url);
    expect(target.origin + target.pathname).toBe("https://github.com/login/oauth/authorize");
    expect(target.searchParams.get("client_id")).toBe("gh-id");
    expect(target.searchParams.get("redirect_uri")).toBe(`${BASE}/api/auth/callback/github`);
    delete process.env.GITHUB_CLIENT_ID;
    delete process.env.GITHUB_CLIENT_SECRET;
  });

  describe("connexion Google", () => {
    it("redirige vers Google avec le callback OAuth correct", async () => {
      setupEnv({ GOOGLE_CLIENT_ID: "google-id", GOOGLE_CLIENT_SECRET: "google-secret" });
      resetAuthForTests();
      const res = await getAuth().handler(new Request(`${BASE}/api/auth/sign-in/social`, {
        method: "POST",
        headers: { "content-type": "application/json", origin: BASE },
        body: JSON.stringify({ provider: "google", callbackURL: "/dashboard" }),
      }));
      expect(res.status).toBe(200);
      const { url } = (await res.json()) as { url: string };
      const target = new URL(url);
      expect(target.origin + target.pathname).toBe("https://accounts.google.com/o/oauth2/v2/auth");
      expect(target.searchParams.get("client_id")).toBe("google-id");
      expect(target.searchParams.get("redirect_uri")).toBe(`${BASE}/api/auth/callback/google`);
      delete process.env.GOOGLE_CLIENT_ID;
      delete process.env.GOOGLE_CLIENT_SECRET;
    });
  });
});

describe("getWebSessionUser", () => {
  it("renvoie null sans cookie, avec un cookie inconnu ou falsifié", async () => {
    expect(await getWebSessionUser(null)).toBeNull();
    expect(await getWebSessionUser("foo=bar")).toBeNull();
    expect(await getWebSessionUser("ezsh.session_token=forge.signature")).toBeNull();
  });

  it("ignore l'ancien cookie de session maison (supprimé)", async () => {
    await db.query(`INSERT INTO users (id, email, email_verified) VALUES ('old-1', 'old@example.com', true)`);
    expect(await getWebSessionUser("ezsh_session=ezs_nimportequoi")).toBeNull();
  });
});

describe("rôle admin (ADMIN_EMAILS)", () => {
  it("promeut un compte déjà existant dont l'e-mail est ajouté plus tard à ADMIN_EMAILS", async () => {
    const { cookie } = await signInWithMagicLink("later@example.com");
    expect((await getWebSessionUser(cookie))?.role).toBe("user");

    process.env.ADMIN_EMAILS = "boss@example.com, later@example.com";
    expect((await getWebSessionUser(cookie))?.role).toBe("admin");
    expect((await db.query("SELECT role FROM users WHERE email = 'later@example.com'")).rows[0].role).toBe("admin");
  });

  it("ne promeut pas les autres comptes", async () => {
    const { cookie } = await signInWithMagicLink("simple@example.com");
    expect((await getWebSessionUser(cookie))?.role).toBe("user");
  });

  it("lie un compte créé par `npm run admin -- user create` (e-mail non vérifié) à la première connexion", async () => {
    await db.query(`INSERT INTO users (id, email) VALUES ('pre-1', 'pre@example.com')`);
    const { cookie } = await signInWithMagicLink("pre@example.com");
    expect(await getWebSessionUser(cookie)).toMatchObject({ id: "pre-1", plan: "free" });
    expect((await db.query("SELECT email_verified FROM users WHERE id = 'pre-1'")).rows[0].email_verified).toBe(true);
  });
});

describe("migration du schéma existant", () => {
  it("rattrape les comptes déjà présents (e-mail vérifié, nom, e-mail GitHub, account)", async () => {
    // On remet la base dans l'état d'avant Better Auth, avec des comptes réels.
    await db.query("DROP TABLE IF EXISTS session, account, verification CASCADE");
    await db.query("ALTER TABLE users DROP COLUMN name, DROP COLUMN email_verified, DROP COLUMN image, DROP COLUMN updated_at");
    await db.query("ALTER TABLE users DROP CONSTRAINT users_plan_check");
    await db.query(`ALTER TABLE users
      ADD COLUMN plan_started_at timestamptz,
      ADD COLUMN plan_expires_at timestamptz,
      ADD COLUMN daily_used integer NOT NULL DEFAULT 0,
      ADD COLUMN daily_reset_at timestamptz,
      ADD COLUMN daily_limit_override integer,
      ADD COLUMN override_expires_at timestamptz`);
    await db.query("ALTER TABLE devices ADD COLUMN daily_used integer NOT NULL DEFAULT 0, ADD COLUMN daily_reset_at timestamptz");
    await db.query("CREATE TABLE web_sessions (id text PRIMARY KEY)");
    await db.query("CREATE TABLE login_tokens (token_hash text PRIMARY KEY)");
    await db.query("ALTER TABLE ask_metrics DROP CONSTRAINT ask_metrics_tier_check");
    await db.query(`INSERT INTO ask_metrics (tier, mode, outcome) VALUES ('gold', 'translate', 'ok')`);
    await db.query(`INSERT INTO settings (key, value) VALUES
      ('limit.free', '150'), ('limit.anonymous', '35'),
      ('free_limit', '150'), ('anonymous_limit', '35')`);
    await db.query(`INSERT INTO users (id, email, github_id, github_login) VALUES ('a', 'a@example.com', '111', 'alice-gh')`);
    await db.query(`INSERT INTO users (id, email) VALUES ('b', 'b@example.com')`);
    await db.query(`INSERT INTO users (id, github_id, github_login) VALUES ('c', '333', 'no-mail')`);
    await db.query(`INSERT INTO users (id, email, plan) VALUES ('paid-legacy', 'paid@example.com', 'student')`);

    const schema = readFileSync(new URL("../db/schema.sql", import.meta.url), "utf8");
    await db.query(schema);
    await db.query(schema); // idempotent : une 2e exécution ne change rien

    const users = (await db.query("SELECT id, email, email_verified, name FROM users ORDER BY id")).rows;
    expect(users).toEqual([
      { id: "a", email: "a@example.com", email_verified: true, name: "alice-gh" },
      { id: "b", email: "b@example.com", email_verified: true, name: "b" },
      { id: "c", email: "333+no-mail@users.noreply.github.com", email_verified: false, name: "no-mail" },
      { id: "paid-legacy", email: "paid@example.com", email_verified: true, name: "paid" },
    ]);

    const legacy = await db.query(
      "SELECT table_name FROM information_schema.tables WHERE table_schema = current_schema() AND table_name IN ('web_sessions', 'login_tokens')",
    );
    expect(legacy.rowCount).toBe(0);

    const accounts = (await db.query("SELECT provider_id, account_id, user_id FROM account ORDER BY user_id")).rows;
    expect(accounts).toEqual([
      { provider_id: "github", account_id: "111", user_id: "a" },
      { provider_id: "github", account_id: "333", user_id: "c" },
    ]);
    expect((await db.query("SELECT plan FROM users WHERE id = 'paid-legacy'")).rows[0].plan).toBe("free");
    expect((await db.query("SELECT tier FROM ask_metrics")).rows[0].tier).toBe("free");
    expect((await db.query(
      "SELECT count(*)::int AS n FROM settings WHERE key IN ('limit.free', 'limit.anonymous', 'free_limit', 'anonymous_limit')",
    )).rows[0].n).toBe(0);
    const retiredColumns = await db.query(
      `SELECT table_name, column_name FROM information_schema.columns
       WHERE table_schema = current_schema()
         AND column_name IN ('plan_started_at', 'plan_expires_at', 'daily_used', 'daily_reset_at', 'daily_limit_override', 'override_expires_at')`,
    );
    expect(retiredColumns.rowCount).toBe(0);
  });
});
