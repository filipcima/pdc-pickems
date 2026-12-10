import { useEffect, useRef, useState } from "react";
import type { FantasyTeam, Results, RoleId, Slip } from "../types";
import { NameTaken, rememberToken } from "../lib/db";
import { byId, rankLabel } from "../lib/field";
import {
  BUDGET,
  CHEAP_PRICE,
  ROLES,
  ROSTER_SIZE,
  priceOf,
  roleOf,
  rolesComplete,
  rosterCost,
  scoreTeam,
} from "../lib/fantasy";
import { humanError, nameKey, whenLabel } from "../lib/text";
import { PlayerFace } from "./bits";
import { Picker } from "./Picker";

type Tab = "tym" | "poradi";

export function Fantasy({
  teams,
  slips,
  results,
  ready,
  locked,
  token,
  unavailable,
  onToken,
  submit,
  remove,
  onRules,
}: {
  teams: FantasyTeam[];
  slips: Slip[];
  results: Results;
  ready: boolean;
  locked: boolean;
  token: string;
  unavailable: boolean;
  onToken: (token: string) => void;
  submit: (team: FantasyTeam) => Promise<FantasyTeam>;
  remove: (token: string) => Promise<void>;
  onRules: () => void;
}) {
  const mine = teams.find((team) => team.token === token);
  const [tab, setTab] = useState<Tab>(locked ? "poradi" : "tym");

  if (!ready) return <p className="help">Křída se chystá…</p>;

  if (unavailable) {
    return (
      <section className="panel">
        <p className="kicker">Fantasy</p>
        <h2>Fantasy ještě nemá stůl</h2>
        <p>V databázi chybí tabulka pro fantasy týmy. Stačí jednou pustit aktualizovaný `supabase/schema.sql`.</p>
      </section>
    );
  }

  return (
    <section>
      <p className="kicker">Fantasy</p>
      <h2>Pět šipkařů za {BUDGET}</h2>
      <p className="lead">
        Body za výhry, sety, 180 a checkouty. Čtyři z pětice dostanou roli, která sype bonus navíc.{" "}
        <button type="button" className="textlink" onClick={onRules}>
          Celá pravidla
        </button>
      </p>
      <div className="chips fantasy-tabs">
        <button type="button" className={tab === "tym" ? "chip on" : "chip"} onClick={() => setTab("tym")}>
          {mine ? "Můj tým" : "Složit tým"}
        </button>
        <button type="button" className={tab === "poradi" ? "chip on" : "chip"} onClick={() => setTab("poradi")}>
          Pořadí ({teams.length})
        </button>
      </div>
      {tab === "tym" ? (
        <TeamDesk
          key={mine?.token ?? "new"}
          teams={teams}
          mine={mine}
          slips={slips}
          results={results}
          locked={locked}
          token={token}
          onToken={onToken}
          submit={submit}
          remove={remove}
          onDone={() => setTab("poradi")}
        />
      ) : (
        <Standings teams={teams} results={results} token={token} />
      )}
    </section>
  );
}

function TeamDesk({
  teams,
  mine,
  slips,
  results,
  locked,
  token,
  onToken,
  submit,
  remove,
  onDone,
}: {
  teams: FantasyTeam[];
  mine: FantasyTeam | undefined;
  slips: Slip[];
  results: Results;
  locked: boolean;
  token: string;
  onToken: (token: string) => void;
  submit: (team: FantasyTeam) => Promise<FantasyTeam>;
  remove: (token: string) => Promise<void>;
  onDone: () => void;
}) {
  const [editing, setEditing] = useState(!mine);
  const [name, setName] = useState(mine?.name ?? slips.find((slip) => slip.token === token)?.name ?? "");
  const [roster, setRoster] = useState<string[]>(mine?.roster ?? []);
  const [roles, setRoles] = useState<Partial<Record<RoleId, string>>>(mine?.roles ?? {});
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [clash, setClash] = useState<string | null>(null);
  const synced = useRef(Boolean(mine));

  useEffect(() => {
    if (!mine || synced.current) return;
    synced.current = true;
    setName(mine.name);
    setRoster(mine.roster);
    setRoles(mine.roles);
    setEditing(false);
  }, [mine]);

  const sameName =
    !mine && name.trim().length >= 2 ? teams.find((team) => team.token !== token && nameKey(team.name) === nameKey(name)) : undefined;
  const spent = rosterCost(roster);
  const rolesDone = rolesComplete(roles, roster);
  const complete = roster.length === ROSTER_SIZE && spent <= BUDGET && rolesDone && name.trim().length >= 2;

  function assign(role: RoleId, id: string) {
    setRoles((current) => {
      const next = { ...current };
      for (const other of ROLES) {
        if (next[other.id] === id) delete next[other.id];
      }
      if (current[role] !== id) next[role] = id;
      return next;
    });
  }

  function pick(next: string[]) {
    setMessage(null);
    if (next.length > roster.length) {
      const cost = rosterCost(next);
      const reserve = (ROSTER_SIZE - next.length) * CHEAP_PRICE;
      if (cost > BUDGET) {
        setMessage(`Na tohle už nemáš. Zbývá ${BUDGET - spent} kreditů.`);
        return;
      }
      if (cost + reserve > BUDGET) {
        setMessage(`Pak by na zbytek týmu nezbylo ani na hráče za ${CHEAP_PRICE}.`);
        return;
      }
    }
    setRoster(next);
    setRoles((current) => {
      const kept = { ...current };
      for (const role of ROLES) {
        const holder = kept[role.id];
        if (holder && !next.includes(holder)) delete kept[role.id];
      }
      return kept;
    });
  }

  async function save(nextToken = token) {
    if (!complete) return;
    setBusy(true);
    setMessage(null);
    try {
      await submit({
        token: nextToken,
        name: name.trim(),
        roster,
        roles: roles as Record<RoleId, string>,
        createdAt: mine?.createdAt ?? new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      if (nextToken !== token) {
        rememberToken(nextToken);
        onToken(nextToken);
      }
      setClash(null);
      setEditing(false);
      onDone();
    } catch (error) {
      if (error instanceof NameTaken) {
        setClash(error.existingToken);
        setMessage("Tým s tímhle jménem už existuje.");
      } else {
        setMessage(humanError(error));
      }
    } finally {
      setBusy(false);
    }
  }

  async function wipe() {
    setBusy(true);
    try {
      await remove(token);
      setRoster([]);
      setRoles({});
      setEditing(true);
    } catch (error) {
      setMessage(humanError(error));
    } finally {
      setBusy(false);
    }
  }

  if (locked && !mine) {
    return (
      <section className="panel">
        <h2>Fantasy je zavřené</h2>
        <p>Týmy se skládaly do první šipky. Mrkni na pořadí.</p>
      </section>
    );
  }

  if (mine && (!editing || locked)) {
    const score = scoreTeam(mine, results);
    return (
      <section>
        <article className="receipt">
          <p className="kicker">Tým na tabuli</p>
          <h2>{mine.name}</h2>
          {mine.roster.map((id) => {
            const player = byId.get(id);
            const line = score.lines.find((item) => item.id === id);
            return (
              <p key={id} className="receipt-row">
                <span>
                  {player?.name ?? id}
                  {line?.role && <em className="closer-tag"> {line.role.name}</em>}
                  <small className="receipt-small">{line?.detail}</small>
                </span>
                <strong>{line?.pending ? `${player ? priceOf(player) : 0} kr` : line?.points}</strong>
              </p>
            );
          })}
          <p className="receipt-row">
            <span>{score.pendingAll ? `Utraceno ${rosterCost(mine.roster)} z ${BUDGET}` : "Celkem"}</span>
            <strong>{score.pendingAll ? "" : score.points}</strong>
          </p>
        </article>
        {!locked && (
          <div className="wizard-bar">
            <button type="button" className="ghost" onClick={() => setEditing(true)}>
              Upravit
            </button>
            <button type="button" className="ghost danger" disabled={busy} onClick={() => void wipe()}>
              Smazat
            </button>
          </div>
        )}
        {message && <p className="warn">{message}</p>}
      </section>
    );
  }

  return (
    <section>
      <label className="fantasy-name">
        Jméno týmu
        <input
          value={name}
          maxLength={28}
          onChange={(event) => {
            setName(event.target.value);
            setClash(null);
          }}
          placeholder="třeba Filip"
        />
      </label>
      {sameName && (
        <div className="panel claim">
          <p>Tým „{sameName.name}“ už na tabuli je. Skládal jsi ho na jiném zařízení?</p>
          <button
            type="button"
            className="plaque"
            onClick={() => {
              rememberToken(sameName.token);
              onToken(sameName.token);
            }}
          >
            To jsem já, načíst můj tým
          </button>
        </div>
      )}

      <div className={spent > BUDGET ? "budget over" : "budget"}>
        <span>
          Hráči {roster.length}/{ROSTER_SIZE}
        </span>
        <strong>
          {spent} / {BUDGET} kreditů
        </strong>
        <span>zbývá {BUDGET - spent}</span>
      </div>

      {roster.length > 0 && (
        <div className="roster">
          {roster.map((id) => {
            const player = byId.get(id);
            if (!player) return null;
            const role = roleOf(roles, id);
            return (
              <div key={id} className={role ? "roster-card on" : "roster-card"}>
                <PlayerFace player={player} size={42} />
                <span className="player-copy">
                  <strong>{player.name}</strong>
                  <small>
                    {rankLabel(player)} · {priceOf(player)} kr
                  </small>
                </span>
                <button
                  type="button"
                  className="chip"
                  aria-label={`Odebrat ${player.name}`}
                  onClick={() => pick(roster.filter((item) => item !== id))}
                >
                  ×
                </button>
                <div className="role-chips">
                  {ROLES.map((item) => {
                    const holder = roles[item.id];
                    const on = holder === id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={on ? "chip on" : holder ? "chip taken" : "chip"}
                        aria-pressed={on}
                        title={item.rule}
                        onClick={() => assign(item.id, id)}
                      >
                        {item.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
      {roster.length >= ROLES.length && !rolesDone && (
        <div className="role-help">
          <p className="help">Rozdej čtyři role, každou jinému hráči. Jeden z pětice zůstane bez role.</p>
          <ul className="rule-list">
            {ROLES.map((role) => (
              <li key={role.id}>
                <strong>{role.name}</strong> {roles[role.id] ? `· ${byId.get(roles[role.id] ?? "")?.name}` : "· nikdo"}
                <small> {role.rule}</small>
              </li>
            ))}
          </ul>
        </div>
      )}

      {roster.length < ROSTER_SIZE && (
        <Picker selected={roster} max={ROSTER_SIZE} initialFilter="all" price={priceOf} onChange={pick} />
      )}

      {message && <p className="warn">{message}</p>}
      {clash && (
        <button type="button" className="ghost" disabled={busy} onClick={() => void save(clash)}>
          Je to můj tým, přepsat
        </button>
      )}
      <div className="wizard-bar">
        {mine && (
          <button type="button" className="ghost" onClick={() => setEditing(false)}>
            Zpět
          </button>
        )}
        <button type="button" className="plaque" disabled={busy || !complete || locked} onClick={() => void save()}>
          {busy ? "Hází se…" : mine ? "Přepsat tým" : "Poslat tým na tabuli"}
        </button>
      </div>
    </section>
  );
}

function Standings({ teams, results, token }: { teams: FantasyTeam[]; results: Results; token: string }) {
  const [open, setOpen] = useState<string | null>(token);
  const rows = teams
    .map((team) => ({ team, score: scoreTeam(team, results) }))
    .sort((a, b) => {
      if (b.score.points !== a.score.points) return b.score.points - a.score.points;
      return a.team.createdAt.localeCompare(b.team.createdAt);
    });

  return (
    <div className="chalk">
      {rows.length === 0 && <p className="chalk-empty">Zatím nikdo nesložil tým.</p>}
      {rows.map((row, index) => {
        const mine = row.team.token === token;
        const shown = open === row.team.token;
        return (
          <article key={row.team.token} className={mine ? "slip-row mine" : "slip-row"}>
            <button type="button" onClick={() => setOpen(shown ? null : row.team.token)}>
              <span className={index === 0 ? "place gold" : "place"}>{index + 1}</span>
              <span className="who">
                <strong>{row.team.name}</strong>
                {mine && <small>tvůj tým</small>}
              </span>
              <b>{row.score.pendingAll ? "—" : row.score.points}</b>
            </button>
            {shown && (
              <ul>
                {row.score.lines.map((item) => (
                  <li key={item.id}>
                    <span>
                      {item.label}
                      {item.role && <em className="closer-tag"> {item.role.name}</em>}
                      <small>{item.detail}</small>
                    </span>
                    <b>{item.pending ? "čeká" : item.points}</b>
                  </li>
                ))}
                <li className="when">
                  <span>Na tabuli od {whenLabel(row.team.createdAt)}</span>
                </li>
              </ul>
            )}
          </article>
        );
      })}
    </div>
  );
}
