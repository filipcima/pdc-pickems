import type { FantasyTeam, MatchStat, Player, Results, RoleId, ScoreLine } from "../types";
import { byId } from "./field";

export const BUDGET = 100;
export const ROSTER_SIZE = 5;

export const ROUND_LABEL = ["1. kolo", "2. kolo", "3. kolo", "osmifinále", "čtvrtfinále", "semifinále", "finále"] as const;

/** Vítězné sety v jednotlivých kolech MS. */
export const SETS_TO_WIN = [3, 3, 4, 4, 5, 6, 7] as const;

export const PRICE_TIERS: { from: number; to: number; price: number; label: string }[] = [
  { from: 1, to: 1, price: 40, label: "1" },
  { from: 2, to: 4, price: 30, label: "2–4" },
  { from: 5, to: 8, price: 25, label: "5–8" },
  { from: 9, to: 16, price: 20, label: "9–16" },
  { from: 17, to: 32, price: 15, label: "17–32" },
  { from: 33, to: 64, price: 10, label: "33–64" },
];

export const CHEAP_PRICE = 5;

export const POINTS = {
  win: 10,
  title: 25,
  set: 2,
  t180: 1,
  nine: 50,
} as const;

export const CLOSER_OVER = 110;

type MatchContext = { stat: MatchStat; round: number; won: boolean };

export type Role = {
  id: RoleId;
  name: string;
  rule: string;
  verb: string;
  bonus: (match: MatchContext) => number;
};

export const ROLES: Role[] = [
  {
    id: "closer",
    name: "Zavírač",
    rule: `+15 za každý zápas, kde zavře víc než ${CLOSER_OVER}. Za 170 rovnou +30.`,
    verb: "zavřel",
    bonus: ({ stat }) => (stat.checkout === 170 ? 30 : stat.checkout > CLOSER_OVER ? 15 : 0),
  },
  {
    id: "sweeper",
    name: "Smeták",
    rule: "+15 za každou výhru bez ztraceného setu (3:0, 4:0…).",
    verb: "smetl",
    bonus: ({ stat, won }) => (won && stat.lost === 0 ? 15 : 0),
  },
  {
    id: "nerves",
    name: "Nervy z oceli",
    rule: "+15 za každou výhru v rozhodujícím setu (3:2, 4:3…).",
    verb: "ustál",
    bonus: ({ stat, round, won }) => (won && stat.lost === SETS_TO_WIN[round - 1] - 1 ? 15 : 0),
  },
  {
    id: "cannon",
    name: "Kanonýr",
    rule: "Každá 180 platí dvakrát.",
    verb: "pálil",
    bonus: ({ stat }) => stat.t180 * POINTS.t180,
  },
];

export const roleById = new Map(ROLES.map((role) => [role.id, role]));

export function priceOf(player: Player) {
  const rank = player.rank;
  if (rank == null) return CHEAP_PRICE;
  return PRICE_TIERS.find((tier) => rank >= tier.from && rank <= tier.to)?.price ?? CHEAP_PRICE;
}

export function rosterCost(ids: readonly string[]) {
  return ids.reduce((sum, id) => {
    const player = byId.get(id);
    return sum + (player ? priceOf(player) : 0);
  }, 0);
}

export function checkoutPoints(checkout: number) {
  if (checkout >= 160) return 10;
  if (checkout >= 130) return 6;
  if (checkout >= 100) return 3;
  return 0;
}

/** Kola, do kterých jde na stole zapsat statistiku. Hráč s `reached` = k mohl odehrát nanejvýš k + 1 zápasů. */
export function roundsOpen(reached: number | undefined) {
  if (reached === undefined) return 1;
  return Math.min(reached + 1, ROUND_LABEL.length);
}

export function roleOf(roles: Partial<Record<RoleId, string>>, id: string) {
  return ROLES.find((role) => roles[role.id] === id);
}

export function rolesComplete(roles: Partial<Record<RoleId, string>>, roster: readonly string[]) {
  const holders = ROLES.map((role) => roles[role.id]);
  if (holders.some((id) => !id || !roster.includes(id))) return false;
  return new Set(holders).size === ROLES.length;
}

export function isTeam(roster: unknown, roles: unknown): roster is string[] {
  if (!Array.isArray(roster) || roster.length !== ROSTER_SIZE) return false;
  if (roster.some((id) => typeof id !== "string" || !byId.has(id))) return false;
  if (new Set(roster).size !== ROSTER_SIZE) return false;
  if (!roles || typeof roles !== "object") return false;
  if (!rolesComplete(roles as Partial<Record<RoleId, string>>, roster)) return false;
  return rosterCost(roster) <= BUDGET;
}

export type FantasyReport = {
  points: number;
  lines: (ScoreLine & { role: Role | undefined })[];
  pendingAll: boolean;
};

export function scorePlayer(id: string, results: Results, role: Role | undefined) {
  const reached = results.reached[id];
  const matches = Object.entries(results.fantasy[id] ?? {}).map(([key, stat]) => {
    const round = Number(key);
    return { stat, round, won: reached !== undefined && reached >= round };
  });
  const stats = matches.map((match) => match.stat);
  const wins = reached ?? 0;
  const sets = stats.reduce((sum, stat) => sum + stat.sets, 0);
  const t180 = stats.reduce((sum, stat) => sum + stat.t180, 0);
  const coPoints = stats.reduce((sum, stat) => sum + checkoutPoints(stat.checkout), 0);
  const bonuses = role ? matches.map(role.bonus) : [];
  const roleBonus = bonuses.reduce((sum, value) => sum + value, 0);
  const nine = results.nineDarters?.includes(id) ?? false;

  const points =
    wins * POINTS.win +
    (reached === 7 ? POINTS.title : 0) +
    sets * POINTS.set +
    t180 * POINTS.t180 +
    coPoints +
    roleBonus +
    (nine ? POINTS.nine : 0);

  const bits: string[] = [];
  if (reached !== undefined) bits.push(reached === 7 ? "šampion" : `${wins}× výhra`);
  if (stats.length) bits.push(`${sets} setů`, `${t180}× 180`);
  const best = Math.max(0, ...stats.map((stat) => stat.checkout));
  if (best >= 100) bits.push(`checkout ${best}`);
  if (role && roleBonus > 0) {
    const hits = bonuses.filter((value) => value > 0).length;
    bits.push(role.id === "cannon" ? `${role.name} +${roleBonus}` : `${role.verb} ${hits}× (+${roleBonus})`);
  }
  if (nine) bits.push("devítka");

  return {
    points,
    detail: bits.length ? bits.join(" · ") : "ještě nehrál",
    pending: reached === undefined && stats.length === 0,
  };
}

export function scoreTeam(team: FantasyTeam, results: Results): FantasyReport {
  const lines = team.roster.map((id) => {
    const role = roleOf(team.roles, id);
    const score = scorePlayer(id, results, role);
    return {
      id,
      label: byId.get(id)?.name ?? "neznámý",
      detail: score.detail,
      points: score.points,
      pending: score.pending,
      role,
    };
  });
  return {
    points: lines.reduce((sum, item) => sum + item.points, 0),
    lines,
    pendingAll: lines.every((item) => item.pending),
  };
}
