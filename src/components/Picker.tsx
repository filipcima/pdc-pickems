import { useMemo, useState } from "react";
import type { Player } from "../types";
import { COUNTRY, comparePlayers, isCzech, players, playerName, rankLabel, rivalOf, byId } from "../lib/field";
import { eligibleUnderdog, underdogPoints } from "../lib/scoring";
import { fold } from "../lib/text";
import { PlayerFace } from "./bits";

type Filter = "all" | "seeds" | "live" | "middle" | "fairy" | "cze";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "Všichni" },
  { id: "seeds", label: "Nasazení" },
  { id: "live", label: "17–32" },
  { id: "middle", label: "33–64" },
  { id: "fairy", label: "Pohádka" },
  { id: "cze", label: "Češi" },
];

function passes(player: Player, filter: Filter) {
  if (filter === "seeds") return player.seed != null;
  if (filter === "live") return player.rank != null && player.rank >= 17 && player.rank <= 32;
  if (filter === "middle") return player.rank != null && player.rank >= 33 && player.rank <= 64;
  if (filter === "fairy") return player.rank == null || player.rank >= 65;
  if (filter === "cze") return player.country === "CZE";
  return true;
}

export function Picker({
  selected,
  max,
  onChange,
  dogsOnly = false,
  hideIds = [],
  showUpside = false,
  initialFilter = "all",
  price,
}: {
  selected: string[];
  max: number;
  onChange: (ids: string[]) => void;
  dogsOnly?: boolean;
  hideIds?: string[];
  showUpside?: boolean;
  initialFilter?: Filter;
  price?: (player: Player) => number;
}) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>(initialFilter);
  const [upside, setUpside] = useState(showUpside);
  const hidden = useMemo(() => new Set(hideIds), [hideIds]);
  const needle = fold(query.trim());

  const visible = players
    .filter((player) => !hidden.has(player.id))
    .filter((player) => (dogsOnly ? eligibleUnderdog(player) : true))
    .filter((player) => passes(player, filter))
    .filter((player) => {
      if (!needle) return true;
      if (/^\d+$/.test(needle)) return String(player.seed ?? "") === needle || String(player.rank ?? "") === needle;
      const rival = byId.get(rivalOf.get(player.id)?.id ?? "");
      const hay = fold(
        `${player.name} ${player.nickname ?? ""} ${COUNTRY[player.country] ?? ""} ${rival?.name ?? ""}`,
      );
      return hay.includes(needle);
    })
    .sort((a, b) => comparePlayers(a, b, upside));

  function toggle(id: string) {
    if (selected.includes(id)) {
      onChange(selected.filter((item) => item !== id));
      return;
    }
    if (max === 1) {
      onChange([id]);
      return;
    }
    if (selected.length >= max) return;
    onChange([...selected, id]);
  }

  return (
    <div className="picker">
      <div className="picker-tools">
        <input
          className="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Hledej jméno, přezdívku, soupeře"
          aria-label="Hledat hráče"
        />
        {showUpside && (
          <button type="button" className={upside ? "chip on" : "chip"} onClick={() => setUpside((value) => !value)}>
            {upside ? "Největší výhra" : "Podle žebříčku"}
          </button>
        )}
      </div>
      <div className="chips" role="tablist" aria-label="Filtr hráčů">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={filter === item.id ? "chip on" : "chip"}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {selected.length > 0 && (
        <div className="chosen">
          {selected.map((id) => (
            <button key={id} type="button" className="chip on" onClick={() => toggle(id)}>
              {playerName(id)}
            </button>
          ))}
        </div>
      )}
      {max > 1 && (
        <p className="help">
          Vybraní {selected.length}/{max}
          {selected.length >= max ? ". Klepnutím na jméno ho odebereš." : "."}
        </p>
      )}
      <div className="player-list">
        {visible.length === 0 && <p className="help">Nikdo takový na paláci není.</p>}
        {visible.map((player) => {
          const rival = rivalOf.get(player.id);
          const rivalPlayer = rival ? byId.get(rival.id) : undefined;
          const on = selected.includes(player.id);
          return (
            <button
              key={player.id}
              type="button"
              className={on ? "player on" : isCzech(player) ? "player cze" : "player"}
              onClick={() => toggle(player.id)}
              aria-pressed={on}
            >
              <PlayerFace player={player} />
              <span className="player-copy">
                <strong>
                  {player.name}
                  {player.seed ? <em className="seed"> {player.seed}</em> : null}
                </strong>
                <small>
                  {player.nickname ? `${player.nickname} · ` : ""}
                  {rankLabel(player)}
                  {rivalPlayer ? ` · vs ${rivalPlayer.name}` : ""}
                </small>
                {showUpside && (
                  <small className="upside">čtvrtfinále +{underdogPoints(player, 4)}</small>
                )}
                {price && <small className="upside">{price(player)} kreditů</small>}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
