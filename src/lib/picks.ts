import type { Picks, Player } from "../types";
import { eligibleUnderdog } from "./scoring";
import { CZECHS } from "./stories";

function weighted(pool: Player[], exclude: Set<string>, weight: (player: Player) => number) {
  const open = pool.filter((player) => !exclude.has(player.id));
  const weights = open.map((player) => weight(player));
  const sum = weights.reduce((total, item) => total + item, 0);
  let roll = Math.random() * sum;
  for (let index = 0; index < open.length; index += 1) {
    roll -= weights[index] ?? 0;
    if (roll <= 0) return open[index];
  }
  return open[open.length - 1];
}

function take(player: Player | undefined) {
  if (!player) throw new Error("Los se nepovedl.");
  return player;
}

export function randomPicks(list: Player[]): Picks {
  const favourite = (player: Player) => 1 / Math.sqrt(player.rank ?? 90);
  const chosen: Player[] = [];
  const exclude = new Set<string>();
  for (let index = 0; index < 4; index += 1) {
    const next = take(weighted(list, exclude, favourite));
    chosen.push(next);
    exclude.add(next.id);
  }
  const [a, b, c, d] = chosen;
  const first = Math.random() < 0.5 ? a : b;
  const second = Math.random() < 0.5 ? c : d;
  const champion = take(weighted([first, second], new Set(), favourite));
  const dogs = list.filter(eligibleUnderdog);
  const underdog = take(weighted(dogs, new Set(), (player) => player.rank ?? 140));
  return {
    bracket: [a.id, b.id, c.id, d.id],
    finalists: [first.id, second.id],
    champion: champion.id,
    underdog: underdog.id,
    czech: CZECHS[Math.floor(Math.random() * CZECHS.length)] ?? CZECHS[0],
    czechDepth: Math.floor(Math.random() * 4),
    czechWins: Math.floor(Math.random() * 3),
    finalSets: Math.floor(Math.random() * 7),
    most180s: take(weighted(list, new Set(), favourite)).id,
    highCheckout: take(weighted(list, new Set(), favourite)).id,
    nineDarter: Math.random() < 0.4 ? "none" : take(weighted(list, new Set(), () => 1)).id,
  };
}
