import { getWebSessionUser, recordAuditLog } from "@/lib/auth";
import { getPool } from "@/lib/db";
import { loadSettings } from "@/lib/settings";
import { send } from "@/lib/http";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  try {
    const admin = await getWebSessionUser(req.headers.get("cookie"));
    if (!admin || admin.role !== "admin") {
      return send({ status: 403, body: { error: "forbidden", message: "Accès réservé aux administrateurs." } });
    }

    const settings = await loadSettings(getPool());
    return send({ status: 200, body: { settings } });
  } catch (err) {
    console.error("[admin/settings:GET] Erreur :", err);
    return send({ status: 500, body: { error: "internal_error" } });
  }
}

export async function PATCH(req: Request) {
  try {
    const admin = await getWebSessionUser(req.headers.get("cookie"));
    if (!admin || admin.role !== "admin") {
      return send({ status: 403, body: { error: "forbidden", message: "Accès réservé aux administrateurs." } });
    }

    const body = await req.json().catch(() => ({}));
    if (body.anonymous_limit !== undefined || body.free_limit !== undefined) {
      return send({
        status: 400,
        body: { error: "unsupported_setting", message: "Les quotas journaliers sont fixes." },
      });
    }

    const pool = getPool();

    if (body.kill_switch !== undefined) {
      const val = body.kill_switch ? "1" : "0";
      await pool.query(
        `INSERT INTO settings (key, value) VALUES ('kill_switch', $1)
         ON CONFLICT (key) DO UPDATE SET value = $1`,
        [val],
      );
      await recordAuditLog(admin.id, "toggle_kill_switch", null, { kill_switch: body.kill_switch }, admin.email);
    }

    return send({ status: 200, body: { success: true, message: "Réglages mis à jour avec succès." } });
  } catch (err) {
    console.error("[admin/settings:PATCH] Erreur :", err);
    return send({ status: 500, body: { error: "internal_error" } });
  }
}
