import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { FantasyStats, FantasyTeam, Results, Slip } from "../types";
import { SUPABASE_KEY, SUPABASE_URL } from "./config";
import { isTeam } from "./fantasy";
import { isPicks } from "./scoring";
import { nameKey } from "./text";

export class NameTaken extends Error {
  existingToken: string;

  constructor(existingToken: string) {
    super("name");
    this.name = "NameTaken";
    this.existingToken = existingToken;
  }
}

type SlipRow = {
  token: string;
  name: string;
  nickname: string | null;
  picks: unknown;
  created_at: string;
  updated_at: string;
};

type ResultRow = {
  reached: Record<string, number> | null;
  most_180s: string | null;
  high_checkout: string | null;
  nine_darters: string[] | null;
  final_sets: number | null;
  fantasy?: FantasyStats | null;
  updated_at: string | null;
};

type TeamRow = {
  token: string;
  name: string;
  roster: unknown;
  roles: unknown;
  created_at: string;
  updated_at: string;
};

const TEAM_COLUMNS = "token,name,roster,roles,created_at,updated_at";

let client: SupabaseClient | null = null;

export function boardClient() {
  if (!client) {
    client = createClient(SUPABASE_URL, SUPABASE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }
  return client;
}

export function emptyResults(): Results {
  return {
    reached: {},
    most180s: null,
    highCheckout: null,
    nineDarters: null,
    finalSets: null,
    fantasy: {},
    updatedAt: null,
  };
}

function mapTeam(row: TeamRow): FantasyTeam | null {
  if (!isTeam(row.roster, row.roles)) return null;
  return {
    token: row.token,
    name: row.name,
    roster: row.roster,
    roles: row.roles as FantasyTeam["roles"],
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapSlip(row: SlipRow): Slip | null {
  if (!isPicks(row.picks)) return null;
  return {
    token: row.token,
    name: row.name,
    nickname: row.nickname ?? "",
    picks: row.picks,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapResults(row: ResultRow | null): Results {
  if (!row) return emptyResults();
  return {
    reached: row.reached ?? {},
    most180s: row.most_180s,
    highCheckout: row.high_checkout,
    nineDarters: row.nine_darters,
    finalSets: row.final_sets,
    fantasy: row.fantasy ?? {},
    updatedAt: row.updated_at,
  };
}

export async function fetchBoard() {
  const db = boardClient();
  const [slipsRes, resultsRes, teamsRes] = await Promise.all([
    db.from("slips").select("token,name,nickname,picks,created_at,updated_at").order("created_at"),
    db.from("results").select("*").eq("id", 1).maybeSingle(),
    db.from("fantasy_teams").select(TEAM_COLUMNS).order("created_at"),
  ]);
  if (slipsRes.error) throw new Error(slipsRes.error.message);
  if (resultsRes.error) throw new Error(resultsRes.error.message);
  const slips = ((slipsRes.data ?? []) as SlipRow[])
    .map(mapSlip)
    .filter((slip): slip is Slip => slip !== null);
  const teams = teamsRes.error
    ? []
    : ((teamsRes.data ?? []) as TeamRow[]).map(mapTeam).filter((team): team is FantasyTeam => team !== null);
  return {
    slips,
    teams,
    fantasyError: teamsRes.error?.message ?? null,
    results: mapResults(resultsRes.data as ResultRow | null),
  };
}

export async function saveTeam(team: FantasyTeam) {
  const db = boardClient();
  const key = nameKey(team.name);
  const clash = await db.from("fantasy_teams").select("token").eq("name_key", key).maybeSingle();
  if (clash.error) throw new Error(clash.error.message);
  const existingToken = (clash.data?.token as string | undefined) ?? "";
  if (existingToken && existingToken !== team.token) throw new NameTaken(existingToken);

  const saved = await db
    .from("fantasy_teams")
    .upsert({
      token: team.token,
      name: team.name.trim(),
      name_key: key,
      roster: team.roster,
      roles: team.roles,
      updated_at: new Date().toISOString(),
    })
    .select(TEAM_COLUMNS)
    .single();
  if (saved.error) {
    if (saved.error.code === "23505") throw new NameTaken(existingToken);
    throw new Error(saved.error.message);
  }
  const mapped = mapTeam(saved.data as TeamRow);
  if (!mapped) throw new Error("Tým se vrátil rozbitý.");
  return mapped;
}

export async function deleteTeam(token: string) {
  const db = boardClient();
  const { error } = await db.from("fantasy_teams").delete().eq("token", token);
  if (error) throw new Error(error.message);
}

export async function saveSlip(slip: Slip) {
  const db = boardClient();
  const key = nameKey(slip.name);
  const clash = await db.from("slips").select("token").eq("name_key", key).maybeSingle();
  if (clash.error) throw new Error(clash.error.message);
  const existingToken = (clash.data?.token as string | undefined) ?? "";
  if (existingToken && existingToken !== slip.token) throw new NameTaken(existingToken);

  const saved = await db
    .from("slips")
    .upsert({
      token: slip.token,
      name: slip.name.trim(),
      name_key: key,
      nickname: slip.nickname.trim(),
      picks: slip.picks,
      updated_at: new Date().toISOString(),
    })
    .select("token,name,nickname,picks,created_at,updated_at")
    .single();
  if (saved.error) {
    if (saved.error.code === "23505") throw new NameTaken(existingToken);
    throw new Error(saved.error.message);
  }
  const mapped = mapSlip(saved.data as SlipRow);
  if (!mapped) throw new Error("Lístek se vrátil rozbitý.");
  return mapped;
}

export async function deleteSlip(token: string) {
  const db = boardClient();
  const { error } = await db.from("slips").delete().eq("token", token);
  if (error) throw new Error(error.message);
}

export async function saveResults(next: Results, baseline: Results) {
  const db = boardClient();
  const remoteRes = await db.from("results").select("*").eq("id", 1).single();
  if (remoteRes.error) throw new Error(remoteRes.error.message);
  const remote = mapResults(remoteRes.data as ResultRow);
  const reached = { ...remote.reached };
  for (const [id, value] of Object.entries(next.reached)) {
    if (baseline.reached[id] !== value) reached[id] = value;
  }
  for (const id of Object.keys(baseline.reached)) {
    if (!(id in next.reached)) delete reached[id];
  }
  const most180s = next.most180s !== baseline.most180s ? next.most180s : remote.most180s;
  const highCheckout = next.highCheckout !== baseline.highCheckout ? next.highCheckout : remote.highCheckout;
  const nineChanged = JSON.stringify(next.nineDarters) !== JSON.stringify(baseline.nineDarters);
  const finalSets = next.finalSets !== baseline.finalSets ? next.finalSets : remote.finalSets;
  const fantasy = { ...remote.fantasy };
  let fantasyChanged = false;
  for (const id of new Set([...Object.keys(next.fantasy), ...Object.keys(baseline.fantasy)])) {
    if (JSON.stringify(next.fantasy[id]) === JSON.stringify(baseline.fantasy[id])) continue;
    fantasyChanged = true;
    if (next.fantasy[id]) fantasy[id] = next.fantasy[id];
    else delete fantasy[id];
  }
  const updated = await db
    .from("results")
    .update({
      reached,
      most_180s: most180s,
      high_checkout: highCheckout,
      nine_darters: nineChanged ? next.nineDarters : remote.nineDarters,
      final_sets: finalSets,
      ...(fantasyChanged ? { fantasy } : {}),
      updated_at: new Date().toISOString(),
    })
    .eq("id", 1)
    .select("*")
    .single();
  if (updated.error) throw new Error(updated.error.message);
  return mapResults(updated.data as ResultRow);
}

export function subscribeBoard(onChange: () => void) {
  const db = boardClient();
  const channel = db
    .channel("oche-board")
    .on("postgres_changes", { event: "*", schema: "public", table: "slips" }, onChange)
    .on("postgres_changes", { event: "*", schema: "public", table: "results" }, onChange)
    .subscribe();
  const fantasy = db
    .channel("oche-fantasy")
    .on("postgres_changes", { event: "*", schema: "public", table: "fantasy_teams" }, onChange)
    .subscribe();
  return () => {
    void db.removeChannel(channel);
    void db.removeChannel(fantasy);
  };
}

export function myToken() {
  const existing = localStorage.getItem("oche-token");
  if (existing) return existing;
  const created = crypto.randomUUID();
  localStorage.setItem("oche-token", created);
  return created;
}

export function rememberToken(token: string) {
  localStorage.setItem("oche-token", token);
}
