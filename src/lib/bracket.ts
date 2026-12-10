export type BracketState = {
  slots: [string | null, string | null, string | null, string | null];
  winners: [string | null, string | null];
  champion: string | null;
};

export function emptyBracket(): BracketState {
  return { slots: [null, null, null, null], winners: [null, null], champion: null };
}

export function setBracketSlot(state: BracketState, index: number, id: string | null): BracketState {
  const slots = [...state.slots] as BracketState["slots"];
  if (id) {
    for (let place = 0; place < slots.length; place += 1) {
      if (slots[place] === id) slots[place] = null;
    }
  }
  slots[index] = id;
  return tidy({ ...state, slots });
}

export function setSemiWinner(state: BracketState, pair: 0 | 1, id: string): BracketState {
  const left = state.slots[pair * 2];
  const right = state.slots[pair * 2 + 1];
  if (id !== left && id !== right) return state;
  const winners = [...state.winners] as BracketState["winners"];
  winners[pair] = id;
  return tidy({ ...state, winners });
}

export function setChampion(state: BracketState, id: string): BracketState {
  if (id !== state.winners[0] && id !== state.winners[1]) return state;
  return { ...state, champion: id };
}

export function bracketReady(state: BracketState) {
  return state.slots.every(Boolean) && state.winners.every(Boolean) && Boolean(state.champion);
}

function tidy(state: BracketState): BracketState {
  const winners = [0, 1].map((pair) => {
    const current = state.winners[pair];
    const left = state.slots[pair * 2];
    const right = state.slots[pair * 2 + 1];
    return current && (current === left || current === right) ? current : null;
  }) as BracketState["winners"];
  const champion = state.champion && (state.champion === winners[0] || state.champion === winners[1]) ? state.champion : null;
  return { slots: state.slots, winners, champion };
}
