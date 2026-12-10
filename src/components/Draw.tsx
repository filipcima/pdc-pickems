import type { Match } from "../types";
import { byId, isCzech, matches, rankLabel } from "../lib/field";
import { PlayerFace } from "./bits";

export function Draw() {
  const groups: { key: string; items: Match[] }[] = [];
  for (const match of matches) {
    const key = `${match.day} · ${match.slot} · ${match.time}`;
    const last = groups[groups.length - 1];
    if (!last || last.key !== key) groups.push({ key, items: [match] });
    else last.items.push(match);
  }

  return (
    <section>
      <p className="kicker">Pavouk</p>
      <h2>První kolo</h2>
      <p className="lead">
        128 hráčů, všichni od první šipky. Časy jsou pražské. Velká jména nemají volno do druhého kola.
      </p>
      {groups.map((group) => (
        <section key={group.key} className="session">
          <h3>{group.key}</h3>
          <div className="ties">
            {group.items.map((match) => {
              const home = byId.get(match.a);
              const away = byId.get(match.b);
              if (!home || !away) return null;
              return (
                <article key={match.id} className="tie">
                  <Side playerId={home.id} />
                  <span className="vs">vs</span>
                  <Side playerId={away.id} />
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </section>
  );
}

function Side({ playerId }: { playerId: string }) {
  const player = byId.get(playerId);
  if (!player) return null;
  return (
    <div className={isCzech(player) ? "side cze" : "side"}>
      <PlayerFace player={player} size={46} />
      <span>
        <strong>
          {player.name}
          {player.seed ? <em className="seed"> {player.seed}</em> : null}
        </strong>
        <small>{rankLabel(player)}</small>
      </span>
    </div>
  );
}
