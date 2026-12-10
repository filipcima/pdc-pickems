import { useEffect, useMemo, useState } from "react";
import type { FantasyTeam, MatchStat, Results } from "../types";
import { DESK_CODE } from "../lib/config";
import { ROUND_LABEL, roundsOpen } from "../lib/fantasy";
import { byId, comparePlayers, players, playerName, rankLabel } from "../lib/field";
import { REACHED_LABEL } from "../lib/scoring";
import { LOSER_SETS, setScore } from "../lib/stories";
import { fold, humanError } from "../lib/text";

export function Desk({
  ready,
  results,
  teams,
  publish,
}: {
  ready: boolean;
  results: Results;
  teams: FantasyTeam[];
  publish: (next: Results, baseline: Results) => Promise<Results>;
}) {
  const [open, setOpen] = useState(sessionStorage.getItem("oche-desk") === "open");
  const [code, setCode] = useState("");
  const [draft, setDraft] = useState<Results>(results);
  const [baseline, setBaseline] = useState<Results>(results);
  const [booted, setBooted] = useState(false);
  const [query, setQuery] = useState("");
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [nineQuery, setNineQuery] = useState("");

  useEffect(() => {
    if (!ready || booted) return;
    setDraft(results);
    setBaseline(results);
    setBooted(true);
  }, [ready, booted, results]);

  const dirty = JSON.stringify(draft) !== JSON.stringify(baseline);
  const needle = fold(query.trim());
  const listed = useMemo(
    () =>
      players
        .filter((player) => (onlyOpen ? draft.reached[player.id] === undefined : true))
        .filter((player) => (needle ? fold(`${player.name} ${player.nickname ?? ""}`).includes(needle) : true))
        .sort((a, b) => comparePlayers(a, b, false)),
    [needle, onlyOpen, draft.reached],
  );
  const written = Object.keys(draft.reached).length;
  const drafted = useMemo(() => {
    const ids = new Set(teams.flatMap((team) => team.roster));
    return players
      .filter((player) => ids.has(player.id))
      .filter((player) => (needle ? fold(player.name).includes(needle) : true))
      .sort((a, b) => comparePlayers(a, b, false));
  }, [teams, needle]);

  function setStat(id: string, round: number, field: keyof MatchStat, value: string) {
    setDraft((current) => {
      const rounds = { ...(current.fantasy[id] ?? {}) };
      const key = String(round);
      const stat: MatchStat = rounds[key] ? { ...rounds[key] } : { sets: 0, lost: 0, t180: 0, checkout: 0 };
      stat[field] = Math.max(0, Math.min(field === "checkout" ? 170 : 99, Number(value) || 0));
      rounds[key] = stat;
      return { ...current, fantasy: { ...current.fantasy, [id]: rounds } };
    });
  }

  function clearStat(id: string, round: number) {
    setDraft((current) => {
      const rounds = { ...(current.fantasy[id] ?? {}) };
      delete rounds[String(round)];
      const fantasy = { ...current.fantasy };
      if (Object.keys(rounds).length) fantasy[id] = rounds;
      else delete fantasy[id];
      return { ...current, fantasy };
    });
  }

  function setReached(id: string, value: string) {
    setDraft((current) => {
      const reached = { ...current.reached };
      if (value === "") delete reached[id];
      else {
        const next = Number(value);
        if (next === 7) {
          for (const [other, stage] of Object.entries(reached)) {
            if (other !== id && stage === 7) reached[other] = 6;
          }
        }
        reached[id] = next;
      }
      return { ...current, reached };
    });
  }

  async function save() {
    setBusy(true);
    setMessage(null);
    try {
      const saved = await publish(draft, baseline);
      setDraft(saved);
      setBaseline(saved);
      setMessage("Tabule je přepsaná.");
    } catch (error) {
      setMessage(humanError(error));
    } finally {
      setBusy(false);
    }
  }

  if (!open) {
    return (
      <section className="panel">
        <p className="kicker">Stůl</p>
        <h2>Zápis výsledků</h2>
        <p className="lead">Sem se sahá, když někdo na paláci dohraje. Heslo je 180.</p>
        <form
          className="name-form"
          onSubmit={(event) => {
            event.preventDefault();
            if (code.trim() === DESK_CODE) {
              sessionStorage.setItem("oche-desk", "open");
              setOpen(true);
            } else {
              setMessage("Tohle není 180.");
            }
          }}
        >
          <label>
            Heslo
            <input value={code} onChange={(event) => setCode(event.target.value)} inputMode="numeric" />
          </label>
          <button type="submit" className="plaque">
            Odemknout
          </button>
        </form>
        {message && <p className="warn">{message}</p>}
      </section>
    );
  }

  const nineHits = players
    .filter((player) => fold(player.name).includes(fold(nineQuery.trim())))
    .slice(0, nineQuery.trim() ? 6 : 0);

  return (
    <section>
      <p className="kicker">Stůl</p>
      <h2>Křída</h2>
      <p className="lead">
        Zapsáno {written} z 128. Nech prázdné, dokud zápas neskončí. Šampion smí být jen jeden.
      </p>
      <div className="desk-specials">
        <PlayerField
          label="Nejvíc 180"
          value={draft.most180s}
          onChange={(id) => setDraft((current) => ({ ...current, most180s: id }))}
        />
        <PlayerField
          label="Nejvyšší checkout"
          value={draft.highCheckout}
          onChange={(id) => setDraft((current) => ({ ...current, highCheckout: id }))}
        />
        <fieldset>
          <legend>Skóre finále</legend>
          <div className="chips">
            <button type="button" className={draft.finalSets == null ? "chip on" : "chip"} onClick={() => setDraft((current) => ({ ...current, finalSets: null }))}>
              Ještě nebylo
            </button>
            {LOSER_SETS.map((sets) => (
              <button key={sets} type="button" className={draft.finalSets === sets ? "chip on" : "chip"} onClick={() => setDraft((current) => ({ ...current, finalSets: sets }))}>
                {setScore(sets)}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Devítka</legend>
          <div className="chips">
            <button type="button" className={draft.nineDarters == null ? "chip on" : "chip"} onClick={() => setDraft((current) => ({ ...current, nineDarters: null }))}>
              Ještě nevíme
            </button>
            <button type="button" className={draft.nineDarters?.length === 0 ? "chip on" : "chip"} onClick={() => setDraft((current) => ({ ...current, nineDarters: [] }))}>
              Nepadla
            </button>
          </div>
          <input
            className="search"
            value={nineQuery}
            onChange={(event) => setNineQuery(event.target.value)}
            placeholder="Přidej hráče, který ji trefil"
            aria-label="Hledat autora devítky"
          />
          <div className="chosen">
            {(draft.nineDarters ?? []).map((id) => (
              <button
                key={id}
                type="button"
                className="chip on"
                onClick={() =>
                  setDraft((current) => ({
                    ...current,
                    nineDarters: (current.nineDarters ?? []).filter((item) => item !== id),
                  }))
                }
              >
                {playerName(id)}
              </button>
            ))}
            {nineHits.map((player) => (
              <button
                key={player.id}
                type="button"
                className="chip"
                onClick={() => {
                  setDraft((current) => ({
                    ...current,
                    nineDarters: [...new Set([...(current.nineDarters ?? []), player.id])],
                  }));
                  setNineQuery("");
                }}
              >
                {player.name}
              </button>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="picker-tools">
        <input className="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Hledej hráče" aria-label="Hledat hráče ve výsledcích" />
        <button type="button" className={onlyOpen ? "chip on" : "chip"} onClick={() => setOnlyOpen((value) => !value)}>
          Jen nezapsaní
        </button>
      </div>
      <div className="desk-list">
        {listed.map((player) => (
          <label key={player.id} className="desk-row">
            <span>
              <strong>{player.name}</strong>
              <small>{rankLabel(player)}</small>
            </span>
            <select value={draft.reached[player.id] ?? ""} onChange={(event) => setReached(player.id, event.target.value)}>
              <option value="">nehráno</option>
              {REACHED_LABEL.map((label, index) => (
                <option key={label} value={index}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>

      <h3 className="desk-heading">Fantasy statistiky</h3>
      <p className="help">
        Jen hráči, které má někdo v týmu. Po zápase zapiš vyhrané a prohrané sety, počet 180 a nejvyšší checkout (pod
        100 nech 0). Výhry se berou z kola nahoře.
      </p>
      <div className="desk-list">
        {drafted.length === 0 && <p className="help">Zatím nikdo nemá tým.</p>}
        {drafted.map((player) => {
          const reached = draft.reached[player.id];
          const open = roundsOpen(reached);
          return (
            <div key={player.id} className="fantasy-desk">
              <p>
                <strong>{player.name}</strong>
                <small>{reached === undefined ? "nehráno" : REACHED_LABEL[reached]}</small>
              </p>
              {Array.from({ length: open }, (_, index) => index + 1).map((round) => {
                const stat = draft.fantasy[player.id]?.[String(round)];
                return (
                  <div key={round} className="stat-row">
                    <span>{ROUND_LABEL[round - 1]}</span>
                    <label>
                      sety +
                      <input
                        inputMode="numeric"
                        value={stat ? stat.sets : ""}
                        onChange={(event) => setStat(player.id, round, "sets", event.target.value)}
                      />
                    </label>
                    <label>
                      sety −
                      <input
                        inputMode="numeric"
                        value={stat ? stat.lost : ""}
                        onChange={(event) => setStat(player.id, round, "lost", event.target.value)}
                      />
                    </label>
                    <label>
                      180
                      <input
                        inputMode="numeric"
                        value={stat ? stat.t180 : ""}
                        onChange={(event) => setStat(player.id, round, "t180", event.target.value)}
                      />
                    </label>
                    <label>
                      checkout
                      <input
                        inputMode="numeric"
                        value={stat ? stat.checkout : ""}
                        onChange={(event) => setStat(player.id, round, "checkout", event.target.value)}
                      />
                    </label>
                    <button
                      type="button"
                      className="chip"
                      disabled={!stat}
                      aria-label={`Smazat ${ROUND_LABEL[round - 1]}`}
                      onClick={() => clearStat(player.id, round)}
                    >
                      ×
                    </button>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {message && <p className={message.startsWith("Tabule") ? "help" : "warn"}>{message}</p>}
      <div className="wizard-bar">
        <button type="button" className="plaque" disabled={!dirty || busy || !byId.size} onClick={() => void save()}>
          {busy ? "Píše se…" : "Uložit na tabuli"}
        </button>
      </div>
    </section>
  );
}

function PlayerField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string | null;
  onChange: (id: string | null) => void;
}) {
  const [query, setQuery] = useState("");
  const hits = players
    .filter((player) => (query.trim() ? fold(player.name).includes(fold(query.trim())) : false))
    .slice(0, 5);
  return (
    <fieldset>
      <legend>{label}</legend>
      <p className="help">{value ? playerName(value) : "Zatím nikdo."}</p>
      <input className="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Hledej" aria-label={label} />
      <div className="chosen">
        {value && (
          <button type="button" className="chip on" onClick={() => onChange(null)}>
            Vymazat
          </button>
        )}
        {hits.map((player) => (
          <button
            key={player.id}
            type="button"
            className="chip"
            onClick={() => {
              onChange(player.id);
              setQuery("");
            }}
          >
            {player.name}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
