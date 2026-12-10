import type { BracketState } from "../lib/bracket";
import { byId, playerName } from "../lib/field";
import { PlayerFace } from "./bits";

export function Bracket({
  state,
  active,
  onActive,
  onWinner,
  onChampion,
}: {
  state: BracketState;
  active: number | null;
  onActive: (index: number) => void;
  onWinner: (pair: 0 | 1, id: string) => void;
  onChampion: (id: string) => void;
}) {
  return (
    <div className="bracket">
      <Semi
        title="Semifinále"
        slots={[state.slots[0], state.slots[1]]}
        winner={state.winners[0]}
        active={active}
        offset={0}
        onActive={onActive}
        onWinner={(id) => onWinner(0, id)}
      />
      <Semi
        title="Semifinále"
        slots={[state.slots[2], state.slots[3]]}
        winner={state.winners[1]}
        active={active}
        offset={2}
        onActive={onActive}
        onWinner={(id) => onWinner(1, id)}
      />
      <section className="semi final">
        <h3>Finále</h3>
        <div className="pair">
          <Finalist id={state.winners[0]} champion={state.champion} onChampion={onChampion} />
          <span className="vs">vs</span>
          <Finalist id={state.winners[1]} champion={state.champion} onChampion={onChampion} />
        </div>
        <p className="help">
          {state.champion ? `Šampion: ${playerName(state.champion)}` : "Až budou oba vítězové, klepni na šampiona."}
        </p>
      </section>
    </div>
  );
}

function Semi({
  title,
  slots,
  winner,
  active,
  offset,
  onActive,
  onWinner,
}: {
  title: string;
  slots: [string | null, string | null];
  winner: string | null;
  active: number | null;
  offset: number;
  onActive: (index: number) => void;
  onWinner: (id: string) => void;
}) {
  const ready = Boolean(slots[0] && slots[1]);
  return (
    <section className="semi">
      <h3>{title}</h3>
      <div className="pair">
        <Slot id={slots[0]} active={active === offset} winner={winner === slots[0] && Boolean(slots[0])} onClick={() => onActive(offset)} />
        <span className="vs">vs</span>
        <Slot id={slots[1]} active={active === offset + 1} winner={winner === slots[1] && Boolean(slots[1])} onClick={() => onActive(offset + 1)} />
      </div>
      {ready && (
        <div className="chips">
          {slots.map((id) =>
            id ? (
              <button key={id} type="button" className={winner === id ? "chip on" : "chip"} onClick={() => onWinner(id)}>
                {playerName(id)} do finále
              </button>
            ) : null,
          )}
        </div>
      )}
    </section>
  );
}

function Slot({
  id,
  active,
  winner,
  onClick,
}: {
  id: string | null;
  active: boolean;
  winner: boolean;
  onClick: () => void;
}) {
  const player = id ? byId.get(id) : undefined;
  return (
    <button type="button" className={active || winner ? "slot on" : "slot"} onClick={onClick}>
      {player ? <PlayerFace player={player} size={42} /> : null}
      <span>
        <strong>{player ? player.name : "Vyber"}</strong>
        <small>{winner ? "jde do finále" : active ? "teď vybíráš" : "místo v pavouku"}</small>
      </span>
    </button>
  );
}

function Finalist({
  id,
  champion,
  onChampion,
}: {
  id: string | null;
  champion: string | null;
  onChampion: (id: string) => void;
}) {
  const player = id ? byId.get(id) : undefined;
  if (!player || !id) {
    return (
      <div className="slot quiet">
        <span>
          <strong>Vítěz semifinále</strong>
          <small>ještě není</small>
        </span>
      </div>
    );
  }
  return (
    <button type="button" className={champion === id ? "slot on" : "slot"} onClick={() => onChampion(id)}>
      <PlayerFace player={player} size={42} />
      <span>
        <strong>{player.name}</strong>
        <small>{champion === id ? "šampion" : "klepni, když vyhraje"}</small>
      </span>
    </button>
  );
}
