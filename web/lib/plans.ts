export type PlanId = "free";
export type Tier = "anonymous" | PlanId;

export interface PlanConfig {
  id: PlanId;
  name: string;
  dailyQuota: number;
}

export const PLANS: Readonly<Record<PlanId, PlanConfig>> = {
  free: { id: "free", name: "Utilisateur connecté", dailyQuota: 25 },
};

export const ANONYMOUS_PLAN: Readonly<PlanConfig> = {
  id: "free",
  name: "Sans compte",
  dailyQuota: 5,
};

export interface AuthedDevice {
  id: string;
  user_id: string | null;
  status: string | null;
  ip_hash?: string | null;
}

export interface Entitlement {
  tier: Tier;
  subjectType: "device" | "user";
  subjectId: string;
  /** Limite journalière effective. */
  limit: number;
  banned: boolean;
}

export function entitlement(d: AuthedDevice): Entitlement {
  if (d.user_id === null) {
    return { tier: "anonymous", subjectType: "device", subjectId: d.ip_hash ? `ip:${d.ip_hash}` : d.id, limit: ANONYMOUS_PLAN.dailyQuota, banned: false };
  }
  return { tier: "free", subjectType: "user", subjectId: d.user_id, limit: PLANS.free.dailyQuota, banned: d.status === "banned" };
}
