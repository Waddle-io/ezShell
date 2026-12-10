import type pg from "pg";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { getWebSessionUser } from "@/lib/auth";
import { closePool } from "@/lib/db";
import { hexclaveCookie } from "./hexclave-fake";
import { resetDb, setupEnv } from "./helpers";

vi.mock("@/lib/hexclave", async () => {
  const { fakeHexclaveServer } = await import("./hexclave-fake");
  return { getHexclaveServer: () => fakeHexclaveServer };
});

let db: pg.Pool;

beforeAll(async () => { db = await resetDb(); });
afterAll(async () => { await closePool(); await db.end(); });
beforeEach(async () => {
  setupEnv({ ADMIN_EMAILS: "boss@example.com" });
  await db.query("TRUNCATE audit_logs, devices, waitlist, users CASCADE");
});

describe("getWebSessionUser", () => {
  it("renvoie null sans cookie ou avec un cookie qui ne porte pas de session", async () => {
    expect(await getWebSessionUser(null)).toBeNull();
    expect(await getWebSessionUser("theme=dark")).toBeNull();
  });

  it("crée le compte à la première visite, puis le retrouve (une seule ligne)", async () => {
    const cookie = hexclaveCookie({ email: "New@Example.com" });
    const first = await getWebSessionUser(cookie);
    expect(first).toMatchObject({ email: "new@example.com", role: "user", plan: "free", status: "active" });

    const second = await getWebSessionUser(cookie);
    expect(second?.id).toBe(first?.id);
    expect((await db.query("SELECT count(*)::int AS n FROM users")).rows[0].n).toBe(1);
    expect((await db.query("SELECT count(*)::int AS n FROM audit_logs WHERE action = 'user_registered'")).rows[0].n).toBe(1);
  });

  it("deux premières requêtes simultanées ne créent qu'un compte", async () => {
    const cookie = hexclaveCookie({ email: "race@example.com" });
    const results = await Promise.all([1, 2, 3].map(() => getWebSessionUser(cookie)));
    expect(new Set(results.map((u) => u?.id)).size).toBe(1);
    expect((await db.query("SELECT count(*)::int AS n FROM users")).rows[0].n).toBe(1);
  });

  it("garde l'id et les appareils d'un compte existant rattaché par e-mail vérifié", async () => {
    await db.query("INSERT INTO users (id, email) VALUES ('legacy-1', 'old@example.com')");
    await db.query("INSERT INTO devices (token_hash, ip_hash, user_id) VALUES ('h1', 'ip', 'legacy-1')");

    const user = await getWebSessionUser(hexclaveCookie({ email: "old@example.com" }));
    expect(user?.id).toBe("legacy-1");
    expect((await db.query("SELECT auth_user_id FROM users WHERE id = 'legacy-1'")).rows[0].auth_user_id).toBe("hx_old@example.com");
    expect((await db.query("SELECT count(*)::int AS n FROM devices WHERE user_id = 'legacy-1'")).rows[0].n).toBe(1);
  });

  it("rattache un ancien compte GitHub par identifiant GitHub, même si l'e-mail a changé", async () => {
    await db.query("INSERT INTO users (id, email, github_id, github_login) VALUES ('gh-1', '42+octo@users.noreply.github.com', '42', 'octo')");

    const user = await getWebSessionUser(hexclaveCookie({ email: "octo@example.com", github: "42" }));
    expect(user).toMatchObject({ id: "gh-1", github_login: "octo" });
  });

  it("ne rattache jamais un compte par e-mail non vérifié", async () => {
    await db.query("INSERT INTO users (id, email) VALUES ('victim', 'victim@example.com')");

    const user = await getWebSessionUser(hexclaveCookie({ email: "victim@example.com", verified: false }));
    expect(user).toBeNull();
    expect((await db.query("SELECT auth_user_id FROM users WHERE id = 'victim'")).rows[0].auth_user_id).toBeNull();
  });

  it("n'ouvre pas de session pour un compte suspendu", async () => {
    const cookie = hexclaveCookie({ email: "banned@example.com" });
    const user = await getWebSessionUser(cookie);
    await db.query("UPDATE users SET status = 'banned' WHERE id = $1", [user?.id]);
    expect(await getWebSessionUser(cookie)).toBeNull();
  });

  it("enregistre l'inscription newsletter si l'e-mail est sur la liste d'attente", async () => {
    await db.query("INSERT INTO waitlist (email) VALUES ('wait@example.com')");
    const user = await getWebSessionUser(hexclaveCookie({ email: "wait@example.com" }));
    const row = await db.query("SELECT newsletter_opt_in FROM users WHERE id = $1", [user?.id]);
    expect(row.rows[0].newsletter_opt_in).toBe(true);
  });
});

describe("rôle admin (ADMIN_EMAILS)", () => {
  it("promeut à la création un e-mail listé", async () => {
    expect((await getWebSessionUser(hexclaveCookie({ email: "boss@example.com" })))?.role).toBe("admin");
  });

  it("promeut un compte existant dont l'e-mail est ajouté plus tard, et pas les autres", async () => {
    const cookie = hexclaveCookie({ email: "later@example.com" });
    expect((await getWebSessionUser(cookie))?.role).toBe("user");
    setupEnv({ ADMIN_EMAILS: "boss@example.com,later@example.com" });
    expect((await getWebSessionUser(cookie))?.role).toBe("admin");
    expect((await getWebSessionUser(hexclaveCookie({ email: "other@example.com" })))?.role).toBe("user");
  });
});
