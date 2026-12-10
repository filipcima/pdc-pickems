import { useState } from "react";
import type { Results, Slip } from "../types";
import { byId } from "../lib/field";
import { scoreSlip } from "../lib/scoring";
import { whenLabel } from "../lib/text";

export function Board({ slips, results, token }: { slips: Slip[]; results: Results; token: string }) {
  const [open, setOpen] = useState<string | null>(token);
  const rows = slips
    .map((slip) => ({ slip, score: scoreSlip(slip.picks, results, (id) => byId.get(id)) }))
    .sort((a, b) => {
      if (b.score.points !== a.score.points) return b.score.points - a.score.points;
      if (a.score.pendingAll !== b.score.pendingAll) return a.score.pendingAll ? 1 : -1;
      return a.slip.createdAt.localeCompare(b.slip.createdAt);
    });
  const anyScored = rows.some((row) => !row.score.pendingAll);

  return (
    <section>
      <p className="kicker">Tabule</p>
      <h2>Kdo už hodil</h2>
      <p className="lead">
        {rows.length === 0
          ? "Tabule je čistá. Buď první, kdo si stoupne na oche."
          : anyScored
            ? "Body za to, co už je křídou zapsané. Zbytek se dopočítá."
            : "Pořadí je zatím jen pořadí příchodu. První výsledek to otočí na body."}
      </p>
      <div className="chalk">
        {rows.length === 0 && <p className="chalk-empty">Nikdo.</p>}
        {rows.map((row, index) => {
          const mine = row.slip.token === token;
          const shown = open === row.slip.token;
          return (
            <article key={row.slip.token} className={mine ? "slip-row mine" : "slip-row"}>
              <button type="button" onClick={() => setOpen(shown ? null : row.slip.token)}>
                <span className={index === 0 ? "place gold" : "place"}>{index + 1}</span>
                <span className="who">
                  <strong>{row.slip.name}</strong>
                  {row.slip.nickname && <em>{row.slip.nickname}</em>}
                  {mine && <small>tvůj lístek</small>}
                </span>
                <b>{row.score.pendingAll ? "—" : row.score.points}</b>
              </button>
              {shown && (
                <ul>
                  {row.score.lines.map((item) => (
                    <li key={item.id}>
                      <span>
                        {item.label}
                        <small>{item.detail}</small>
                      </span>
                      <b>{item.pending ? "čeká" : item.points}</b>
                    </li>
                  ))}
                  <li className="when">
                    <span>Na tabuli od {whenLabel(row.slip.createdAt)}</span>
                  </li>
                </ul>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
