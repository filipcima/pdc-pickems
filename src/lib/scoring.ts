import type { Picks, Player, Results, ScoreLine, ScoreReport } from "../types";
import { CZECHS, setScore } from "./stories";

export const STAGE_BASE = [0, 8, 18, 36, 64, 100, 145, 200] as const;

export const REACHED_LABEL = [
  "konec v 1. kole",
  "vyhrál 1. kolo",
  "posledních 32",
  "posledních 16",
  "čtvrtfinále",
  "semifinále",
  "finále",
  "šampion",
] as const;

export function rankUsed(player: Player) {
  if (player.rank == null) return 112;
  return Math.min(Math.max(player.rank, 1), 112);
}

export function underdogPoints(player: Player, reached: number) {
  if (reached <= 0) return 0;
  const base = STAGE_BASE[Math.min(reached, 7)] ?? 0;
  return Math.round(base * (rankUsed(player) / 16));
}

export function eligibleUnderdog(player: Player) {
  return player.rank == null || player.rank >= 17;
}

export function isPicks(value: unknown): value is Picks {
  if (!value || typeof value !== "object") return false;
  const picks = value as Partial<Picks>;
  if (!Array.isArray(picks.bracket) || picks.bracket.length !== 4) return false;
  if (!Array.isArray(picks.finalists) || picks.finalists.length !== 2) return false;
  if (picks.bracket.some((id) => typeof id !== "string")) return false;
  if (new Set(picks.bracket).size !== 4) return false;
  const [left, right] = [picks.bracket.slice(0, 2), picks.bracket.slice(2)];
  if (!left.includes(picks.finalists[0]) || !right.includes(picks.finalists[1])) return false;
  if (picks.champion !== picks.finalists[0] && picks.champion !== picks.finalists[1]) return false;
  return (
    typeof picks.underdog === "string" &&
    typeof picks.czech === "string" &&
    typeof picks.czechDepth === "number" &&
    typeof picks.czechWins === "number" &&
    typeof picks.finalSets === "number" &&
    typeof picks.most180s === "string" &&
    typeof picks.highCheckout === "string" &&
    typeof picks.nineDarter === "string"
  );
}

function line(id: string, label: string, detail: string, points: number, pending: boolean): ScoreLine {
  return { id, label, detail, points, pending };
}

function depths(ids: readonly string[], reached: Record<string, number>) {
  const values = ids.map((id) => reached[id]);
  if (values.some((value) => value === undefined)) return null;
  return values as number[];
}

export function scoreSlip(
  picks: Picks,
  results: Results,
  find: (id: string) => Player | undefined,
): ScoreReport {
  const name = (id: string) => (id === "none" ? "Nikdo" : (find(id)?.name ?? "neznámý"));
  const lines: ScoreLine[] = [];

  let semiPoints = 0;
  let semiHits = 0;
  let semiWait = 0;
  for (const id of picks.bracket) {
    const reached = results.reached[id];
    if (reached === undefined) semiWait += 1;
    else if (reached >= 5) {
      semiHits += 1;
      semiPoints += 15;
    }
  }
  lines.push(
    line(
      "sf",
      "Semifinále",
      semiWait === 4 ? "čtyři místa se teprve obsazují" : `${semiHits} ze čtyř v semifinále${semiWait ? `, ${semiWait} čeká` : ""}`,
      semiPoints,
      semiWait === 4,
    ),
  );

  let finalPoints = 0;
  let finalHits = 0;
  let finalWait = 0;
  for (const id of picks.finalists) {
    const reached = results.reached[id];
    if (reached === undefined) finalWait += 1;
    else if (reached >= 6) {
      finalHits += 1;
      finalPoints += 25;
    }
  }
  lines.push(
    line(
      "final",
      "Finále",
      finalWait === 2 ? "finalisté ještě nejsou" : `${finalHits} ze dvou ve finále${finalWait ? `, ${finalWait} čeká` : ""}`,
      finalPoints,
      finalWait === 2,
    ),
  );

  const championReached = results.reached[picks.champion];
  if (championReached === undefined) {
    lines.push(line("champion", "Šampion", `${name(picks.champion)} ještě není na tabuli`, 0, true));
  } else if (championReached === 7) {
    lines.push(line("champion", "Šampion", `${name(picks.champion)} bere titul`, 80, false));
  } else if (championReached === 6) {
    lines.push(line("champion", "Šampion", `${name(picks.champion)} spadl ve finále`, 30, false));
  } else {
    lines.push(line("champion", "Šampion", `${name(picks.champion)}: ${REACHED_LABEL[championReached]}`, 0, false));
  }

  const dog = find(picks.underdog);
  const dogReached = results.reached[picks.underdog];
  if (!dog || dogReached === undefined) {
    lines.push(line("dog", "Underdog", `${name(picks.underdog)} ještě není na tabuli`, 0, true));
  } else {
    lines.push(line("dog", "Underdog", `${dog.name}: ${REACHED_LABEL[dogReached]}`, underdogPoints(dog, dogReached), false));
  }

  const czechRun = depths(CZECHS, results.reached);
  if (!czechRun) {
    lines.push(line("czech", "Čech nejdál", `${name(picks.czech)} — Češi ještě nejsou dopsaní`, 0, true));
    lines.push(line("czech-depth", "Kam až Češi", REACHED_LABEL[picks.czechDepth] ?? "—", 0, true));
    lines.push(line("czech-wins", "České výhry", `${picks.czechWins} z 3`, 0, true));
  } else {
    const best = Math.max(...czechRun);
    const mine = results.reached[picks.czech] ?? -1;
    lines.push(
      line(
        "czech",
        "Čech nejdál",
        mine === best ? `${name(picks.czech)} je na špici` : `nejdál došel někdo jiný než ${name(picks.czech)}`,
        mine === best ? 30 : 0,
        false,
      ),
    );
    const gap = Math.abs(picks.czechDepth - best);
    lines.push(
      line(
        "czech-depth",
        "Kam až Češi",
        `tip ${REACHED_LABEL[picks.czechDepth]}, realita ${REACHED_LABEL[best]}`,
        gap === 0 ? 40 : gap === 1 ? 15 : 0,
        false,
      ),
    );
    const wins = czechRun.filter((reached) => reached >= 1).length;
    lines.push(
      line(
        "czech-wins",
        "České výhry",
        `tip ${picks.czechWins}, realita ${wins}`,
        wins === picks.czechWins ? 20 : 0,
        false,
      ),
    );
  }

  if (results.finalSets == null) {
    lines.push(line("sets", "Skóre finále", `tip ${setScore(picks.finalSets)}, finále ještě nebylo`, 0, true));
  } else {
    const gap = Math.abs(results.finalSets - picks.finalSets);
    lines.push(
      line(
        "sets",
        "Skóre finále",
        `tip ${setScore(picks.finalSets)}, realita ${setScore(results.finalSets)}`,
        gap === 0 ? 30 : gap === 1 ? 10 : 0,
        false,
      ),
    );
  }

  if (!results.most180s) {
    lines.push(line("180", "Nejvíc 180", `${name(picks.most180s)} — král ještě není`, 0, true));
  } else if (results.most180s === picks.most180s) {
    lines.push(line("180", "Nejvíc 180", name(picks.most180s), 25, false));
  } else {
    lines.push(line("180", "Nejvíc 180", `křída píše ${name(results.most180s)}`, 0, false));
  }

  if (!results.highCheckout) {
    lines.push(line("checkout", "Nejvyšší checkout", `${name(picks.highCheckout)} — ještě není`, 0, true));
  } else if (results.highCheckout === picks.highCheckout) {
    lines.push(line("checkout", "Nejvyšší checkout", name(picks.highCheckout), 25, false));
  } else {
    lines.push(line("checkout", "Nejvyšší checkout", `křída píše ${name(results.highCheckout)}`, 0, false));
  }

  if (results.nineDarters == null) {
    lines.push(line("nine", "Devítka", `${name(picks.nineDarter)} — ještě se neví`, 0, true));
  } else if (picks.nineDarter === "none") {
    lines.push(
      line(
        "nine",
        "Devítka",
        results.nineDarters.length === 0 ? "fakt nepadla" : "padla, a tys čekal klid",
        results.nineDarters.length === 0 ? 15 : 0,
        false,
      ),
    );
  } else if (results.nineDarters.includes(picks.nineDarter)) {
    lines.push(line("nine", "Devítka", `${name(picks.nineDarter)} ji trefil`, 30, false));
  } else {
    lines.push(line("nine", "Devítka", `${name(picks.nineDarter)} ji netrefil`, 0, false));
  }

  return {
    points: lines.reduce((sum, item) => sum + item.points, 0),
    lines,
    pendingAll: lines.every((item) => item.pending),
  };
}
