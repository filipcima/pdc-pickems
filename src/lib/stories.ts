export const CZECHS = ["karel-sedlacek", "adam-gawlas", "david-fidler"] as const;

/** Tip je počet setů poraženého finalisty, vítěz má vždy 7. */
export const LOSER_SETS = [0, 1, 2, 3, 4, 5, 6] as const;

export function setScore(loserSets: number) {
  return `7:${loserSets}`;
}
