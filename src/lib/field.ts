import { matches, players } from "../data/tournament";
import type { Player } from "../types";
import { underdogPoints } from "./scoring";

export { matches, players };

export const byId = new Map(players.map((player) => [player.id, player]));

export const rivalOf = new Map<string, { id: string; when: string }>();

for (const match of matches) {
  const when = `${match.day} · ${match.time}`;
  rivalOf.set(match.a, { id: match.b, when });
  rivalOf.set(match.b, { id: match.a, when });
}

export function playerName(id: string) {
  if (id === "none") return "Nikdo";
  return byId.get(id)?.name ?? "neznámý";
}

export function rankLabel(player: Player) {
  if (player.seed) return `nasazen ${player.seed}`;
  if (player.rank) return `žebříček ${player.rank}`;
  return "bez žebříčku";
}

export const COUNTRY: Record<string, string> = {
  ENG: "Anglie",
  SCO: "Skotsko",
  WAL: "Wales",
  NIR: "Severní Irsko",
  NED: "Nizozemsko",
  GER: "Německo",
  POL: "Polsko",
  AUS: "Austrálie",
  IRL: "Irsko",
  BEL: "Belgie",
  SWE: "Švédsko",
  NOR: "Norsko",
  LVA: "Lotyšsko",
  PHI: "Filipíny",
  USA: "USA",
  TUR: "Turecko",
  MAC: "Macao",
  HKG: "Hongkong",
  JPN: "Japonsko",
  AUT: "Rakousko",
  CAN: "Kanada",
  CZE: "Česko",
  KEN: "Keňa",
  HUN: "Maďarsko",
  LTU: "Litva",
  POR: "Portugalsko",
  CHN: "Čína",
  IND: "Indie",
  NZL: "Nový Zéland",
  RSA: "Jihoafrická republika",
  ESP: "Španělsko",
  ARG: "Argentina",
};

export const STRIPES: Record<string, [string, string, string?]> = {
  ENG: ["#f4f4f4", "#cf2e2e"],
  SCO: ["#0b4da2", "#f4f4f4"],
  WAL: ["#c8102e", "#f4f4f4", "#00a651"],
  NIR: ["#f4f4f4", "#c8102e"],
  NED: ["#ae1c28", "#f4f4f4", "#21468b"],
  GER: ["#111111", "#dd0000", "#ffce00"],
  POL: ["#f4f4f4", "#dc143c"],
  AUS: ["#012169", "#e4002b"],
  IRL: ["#169b62", "#f4f4f4", "#ff883e"],
  BEL: ["#111111", "#fdda24", "#ef3340"],
  SWE: ["#006aa7", "#fecc00"],
  NOR: ["#ba0c2f", "#00205b"],
  LVA: ["#9e3039", "#f4f4f4"],
  PHI: ["#0038a8", "#ce1126", "#fcd116"],
  USA: ["#3c3b6e", "#b22234", "#f4f4f4"],
  TUR: ["#e30a17", "#f4f4f4"],
  MAC: ["#067662", "#f4f4f4"],
  HKG: ["#de2910", "#f4f4f4"],
  JPN: ["#f4f4f4", "#bc002d"],
  AUT: ["#ed2939", "#f4f4f4"],
  CAN: ["#ff0000", "#f4f4f4"],
  CZE: ["#11457e", "#f4f4f4", "#d7141a"],
  KEN: ["#111111", "#bb0000", "#006600"],
  HUN: ["#ce2939", "#f4f4f4", "#477050"],
  LTU: ["#fdb913", "#006a44", "#c1272d"],
  POR: ["#006600", "#ff0000"],
  CHN: ["#de2910", "#ffde00"],
  IND: ["#ff9933", "#f4f4f4", "#138808"],
  NZL: ["#00247d", "#cc142b"],
  RSA: ["#007a4d", "#ffb612", "#de3831"],
  ESP: ["#aa151b", "#f1bf00"],
  ARG: ["#74acdf", "#f4f4f4", "#f6b40e"],
};

export function comparePlayers(a: Player, b: Player, upside: boolean) {
  if (upside) {
    const delta = underdogPoints(b, 4) - underdogPoints(a, 4);
    if (delta !== 0) return delta;
  } else {
    const delta = (a.rank ?? 999) - (b.rank ?? 999);
    if (delta !== 0) return delta;
  }
  return a.name.localeCompare(b.name, "cs");
}

export function isCzech(player: Player) {
  return player.country === "CZE";
}
