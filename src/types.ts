export type Player = {
  id: string;
  name: string;
  country: string;
  rank: number | null;
  seed: number | null;
  nickname?: string;
  photo?: string;
};

export type Match = {
  id: number;
  a: string;
  b: string;
  day: string;
  slot: string;
  time: string;
};

export type Picks = {
  bracket: [string, string, string, string];
  finalists: [string, string];
  champion: string;
  underdog: string;
  czech: string;
  czechDepth: number;
  czechWins: number;
  finalSets: number;
  most180s: string;
  highCheckout: string;
  nineDarter: string;
};

export type Slip = {
  token: string;
  name: string;
  nickname: string;
  picks: Picks;
  createdAt: string;
  updatedAt: string;
};

/** Jeden odehraný zápas hráče. Checkout 0 = nic přes 99. */
export type MatchStat = {
  sets: number;
  lost: number;
  t180: number;
  checkout: number;
};

export type RoleId = "closer" | "sweeper" | "nerves" | "cannon";

/** hráč → kolo ("1"–"7") → statistika zápasu */
export type FantasyStats = Record<string, Record<string, MatchStat>>;

export type Results = {
  reached: Record<string, number>;
  most180s: string | null;
  highCheckout: string | null;
  nineDarters: string[] | null;
  finalSets: number | null;
  fantasy: FantasyStats;
  updatedAt: string | null;
};

export type FantasyTeam = {
  token: string;
  name: string;
  roster: string[];
  roles: Record<RoleId, string>;
  createdAt: string;
  updatedAt: string;
};

export type ScoreLine = {
  id: string;
  label: string;
  detail: string;
  points: number;
  pending: boolean;
};

export type ScoreReport = {
  points: number;
  lines: ScoreLine[];
  pendingAll: boolean;
};
